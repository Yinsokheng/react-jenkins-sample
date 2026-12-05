@Library('shared-lib@master') _

pipeline {
    agent any
    options { skipDefaultCheckout() }
    stages {
        stage('Code Checkout') {
            steps { checkout scm }
        }
        stage('Code Scan') {
            environment { scannerHome = tool 'sonar-scanner' }
            steps {
                sonarScan('ReactjsDevOps13template', 'reactjs-devops13-template', '1.0.0')
            }
        }
        stage('Build') {
            steps { sh 'docker build -t jenkins-react -f prod.Dockerfile .' }
        }
    }
}
