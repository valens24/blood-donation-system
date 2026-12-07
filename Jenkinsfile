pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Application') {
            steps {
                sh 'curl -f http://host.docker.internal:5000/api/health'
            }
        }

        stage('Deployment Status') {
            steps {
                echo 'Blood Donation System version 1.2 deployed successfully!'
            }
        }
    }

    post {
        success {
            echo 'PIPELINE SUCCESSFUL'
        }
        failure {
            echo 'PIPELINE FAILED'
        }
    }
}
