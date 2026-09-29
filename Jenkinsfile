// =================================================================
// HELPER FUNCTION: ส่ง Notification ไปยัง n8n Webhook
// =================================================================

def sendNotificationToN8n(String status, String stageName, String imageTag, String containerName, String appUrl) {
    withCredentials([string(credentialsId: 'n8n-webhook-portfolio', variable: 'N8N_WEBHOOK_URL')]) {
        def payload = [
            project  : env.JOB_NAME,
            stage    : stageName,
            status   : status,
            build    : env.BUILD_NUMBER,
            image    : "${env.DOCKER_REPO}:${imageTag}",
            container: containerName,
            url      : appUrl,
            timestamp: new Date().format("yyyy-MM-dd'T'HH:mm:ssXXX")
        ]
        def body = groovy.json.JsonOutput.toJson(payload)
        try {
            httpRequest acceptType: 'APPLICATION_JSON',
                        contentType: 'APPLICATION_JSON',
                        httpMode: 'POST',
                        requestBody: body,
                        url: N8N_WEBHOOK_URL,
                        validResponseCodes: '200:299'
            echo "n8n webhook (${status}) sent successfully."
        } catch (err) {
            echo "Failed to send n8n webhook (${status}): ${err}"
        }
    }
}

// =================================================================
// PIPELINE
// =================================================================

pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        buildDiscarder(logRotator(numToKeepStr: '10'))
        disableConcurrentBuilds()
        timestamps()
    }

    environment {
        DOCKER_HUB_CREDENTIALS_ID = 'dockerhub-cred'
        DOCKER_REPO               = 'poorijak556/portfolio-web'

        APP_NAME                  = 'portfolio-app'
        APP_URL                   = 'https://portfolio.bbxst-hub.dev/'
        HOST_PORT                 = '3000'

        SSH_CREDENTIALS_ID        = 'remote-deploy-portfolio-web'
        REMOTE_USER               = 'deploy'
        REMOTE_HOST_IP            = '192.168.1.36'
    }

    parameters {
        choice(name: 'ACTION', choices: ['Build & Deploy', 'Rollback'], description: 'เลือก Action ที่ต้องการ')
        string(name: 'ROLLBACK_TAG', defaultValue: '', description: 'สำหรับ Rollback: ใส่ Image Tag ที่ต้องการ (เช่น Git Hash หรือ Build Number)')
    }

    stages {

        // ---------------------------------------------------------------
        // 1. Checkout
        // ---------------------------------------------------------------
        stage('Checkout') {
            when { expression { params.ACTION == 'Build & Deploy' } }
            steps {
                echo 'Checking out code...'
                checkout scm
            }
        }

        // ---------------------------------------------------------------
        // 2. Build & Push ผ่าน docker.registry plugin
        // ---------------------------------------------------------------
        stage('Build & Push Docker Image') {
            options {
                retry(3)
            }
            when { expression { params.ACTION == 'Build & Deploy' } }
            steps {
                script {
                    def imageTag = sh(script: 'git rev-parse --short HEAD', returnStdout: true).trim()
                    env.IMAGE_TAG = imageTag

                    docker.withRegistry('https://index.docker.io/v1/', env.DOCKER_HUB_CREDENTIALS_ID) {
                        echo "Building image: ${env.DOCKER_REPO}:${env.IMAGE_TAG}"
                        def customImage = docker.build("${env.DOCKER_REPO}:${env.IMAGE_TAG}", '.')

                        echo 'Pushing images to Docker Hub...'
                        customImage.push()
                        customImage.push('latest')
                    }
                }
            }
        }

        // ---------------------------------------------------------------
        // 3. Deploy to Remote Server
        // ---------------------------------------------------------------
        stage('Deploy to Server') {
            when { expression { params.ACTION == 'Build & Deploy' } }
            steps {
                script {
                    def deployCmd = """
                        echo 'Deploying container ${env.APP_NAME} on remote server...'
                        docker pull ${env.DOCKER_REPO}:${env.IMAGE_TAG}
                        docker stop ${env.APP_NAME} || true
                        docker rm ${env.APP_NAME} || true
                        docker run -d \\
                            --name ${env.APP_NAME} \\
                            -p ${env.HOST_PORT}:3000 \\
                            -e TZ=Asia/Bangkok \\
                            --restart unless-stopped \\
                            ${env.DOCKER_REPO}:${env.IMAGE_TAG}
                        docker image prune -af || true
                        docker ps --filter name=${env.APP_NAME} --format 'table {{.Names}}\\t{{.Image}}\\t{{.Status}}'
                    """

                    sshagent(credentials: [env.SSH_CREDENTIALS_ID]) {
                        sh "ssh -o StrictHostKeyChecking=no ${env.REMOTE_USER}@${env.REMOTE_HOST_IP} \"${deployCmd}\""
                    }
                }
            }
            post {
                success {
                    sendNotificationToN8n('success', 'Deploy to Server', env.IMAGE_TAG, env.APP_NAME, env.APP_URL)
                }
            }
        }

        // ---------------------------------------------------------------
        // 4. Health Check
        // ---------------------------------------------------------------
        stage('Health Check') {
            when { expression { params.ACTION == 'Build & Deploy' } }
            steps {
                script {
                    echo "Verifying application is responding at ${env.APP_URL}"
                    sleep 5
                    sh """
                        curl --retry 5 --retry-delay 3 --retry-connrefused -f ${env.APP_URL} || exit 1
                    """
                }
            }
        }

        // ---------------------------------------------------------------
        // 5. Rollback
        // ---------------------------------------------------------------
        stage('Execute Rollback') {
            when { expression { params.ACTION == 'Rollback' } }
            steps {
                script {
                    if (params.ROLLBACK_TAG.trim().isEmpty()) {
                        error "กรุณาระบุ 'ROLLBACK_TAG' เมื่อเลือก Rollback"
                    }

                    def imageToDeploy = "${env.DOCKER_REPO}:${params.ROLLBACK_TAG.trim()}"
                    echo "ROLLING BACK on remote server to image: ${imageToDeploy}"

                    def rollbackCmd = """
                        docker pull ${imageToDeploy}
                        docker stop ${env.APP_NAME} || true
                        docker rm ${env.APP_NAME} || true
                        docker run -d \\
                            --name ${env.APP_NAME} \\
                            -p ${env.HOST_PORT}:3000 \\
                            -e TZ=Asia/Bangkok \\
                            --restart unless-stopped \\
                            ${imageToDeploy}
                        docker image prune -af || true
                        docker ps --filter name=${env.APP_NAME} --format 'table {{.Names}}\\t{{.Image}}\\t{{.Status}}'
                    """

                    sshagent(credentials: [env.SSH_CREDENTIALS_ID]) {
                        sh "ssh -o StrictHostKeyChecking=no ${env.REMOTE_USER}@${env.REMOTE_HOST_IP} \"${rollbackCmd}\""
                    }
                }
            }
            post {
                success {
                    sendNotificationToN8n('success', 'Rollback', params.ROLLBACK_TAG.trim(), env.APP_NAME, env.APP_URL)
                }
            }
        }
    }

    post {
        always {
            script {
                if (params.ACTION == 'Build & Deploy' && env.IMAGE_TAG) {
                    echo 'Cleaning up Docker images and build cache on Jenkins agent...'
                    try {
                        sh """
                            docker image rm -f ${env.DOCKER_REPO}:${env.IMAGE_TAG} || true
                            docker image rm -f ${env.DOCKER_REPO}:latest || true
                            docker system prune -f || true
                            docker builder prune -f || true
                        """
                    } catch (err) {
                        echo "Could not clean up images: ${err}"
                    }
                }
                echo 'Cleaning up workspace...'
                cleanWs()
            }
        }
        failure {
            sendNotificationToN8n('failed', 'Pipeline Failed', env.IMAGE_TAG ?: params.ROLLBACK_TAG ?: 'N/A', env.APP_NAME, env.APP_URL)
        }
    }
}
