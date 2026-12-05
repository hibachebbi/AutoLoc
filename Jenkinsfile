
pipeline {
    agent any

    environment {
        DB_URL = 'jdbc:mysql://127.0.0.1:3306/autoloc_atelier2'
        DB_USERNAME = 'autoloc'
        DB_PASSWORD = credentials('autoloc-db-password')
        DOCKERHUB_CREDENTIALS = credentials('dockerhub-credentials')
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
                sh 'docker --version'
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

        stage('6 - Build Docker Images') {
            steps {
                echo 'Construction des images Docker'

                sh '''
                    docker build -t hibachebbi/autoloc-backend:1.0 .
                    docker build -t hibachebbi/autoloc-frontend:1.0 ./frontend
                '''
            }
        }

        stage('7 - Push Docker Hub') {
            steps {
                echo 'Connexion et envoi vers Docker Hub'

                sh '''
                    echo "$DOCKERHUB_CREDENTIALS_PSW" | docker login -u "$DOCKERHUB_CREDENTIALS_USR" --password-stdin

                    docker push hibachebbi/autoloc-backend:1.0
                    docker push hibachebbi/autoloc-frontend:1.0

                    docker logout
                '''
            }
        }
        

        stage('8 - Deploy AutoLoc') {
            steps {
                echo 'Deploiement de AutoLoc avec Docker Compose'

                withCredentials([
                    string(credentialsId: 'autoloc-mysql-root-password', variable: 'MYSQL_ROOT_PASSWORD')
                ]) {
                    sh '''
                        set +x

                        echo "$DOCKERHUB_CREDENTIALS_PSW" | docker login -u "$DOCKERHUB_CREDENTIALS_USR" --password-stdin

                        docker compose -p autoloc pull backend frontend

                        docker compose -p autoloc up -d --no-deps backend frontend

                        docker logout
                    '''
                }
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
