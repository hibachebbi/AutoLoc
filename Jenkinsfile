
pipeline {
    agent any
    environment {
        DB_URL = 'jdbc:mysql://127.0.0.1:3306/autoloc_atelier2'
        DB_USERNAME = 'autoloc'
        DB_PASSWORD = credentials('autoloc-db-password')
    }
    stages {

        stage('1 - Checkout') {
            steps {
                echo 'Recuperation du projet AutoLoc'
                checkout scm
            }
        }

        stage('2 - Verification environnement') {
            steps {
                sh 'java -version'
                sh 'chmod +x mvnw'
                sh './mvnw -version'
            }
        }

        stage('3 - Build Maven') {
            steps {
                echo 'Compilation du projet Spring Boot'
                sh './mvnw -B clean compile'
            }
        }

        stage('4 - Tests') {
            steps {
                echo 'Execution des tests'
                sh './mvnw -B test'
            }
        }

        stage('5 - Packaging') {
            steps {
                echo 'Generation du fichier JAR'
                sh './mvnw -B package -DskipTests'
            }
        }
    }

    post {
        success {
            echo 'Pipeline AutoLoc termine avec succes !'
        }

        failure {
            echo 'Erreur detectee dans le Pipeline'
        }
    }
}
