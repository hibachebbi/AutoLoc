
# Utiliser Java 17 pour exécuter l'application
FROM eclipse-temurin:17-jre

# Définir le répertoire de travail
WORKDIR /app

# Copier le fichier JAR généré par Maven
COPY target/autoLoc-0.0.1-SNAPSHOT.jar app.jar

# Exposer le port du backend
EXPOSE 8081

# Lancer l'application Spring Boot
ENTRYPOINT ["java", "-jar", "app.jar"]
