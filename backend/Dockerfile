# --- Build stage ---
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# On copie d'abord le pom.xml seul pour mettre en cache les dépendances
COPY pom.xml .
# REMPLACEMENT : On supprime 'dependency:go-offline' pour éviter le blocage
# On laisse Maven télécharger les dépendances pendant le 'package'

COPY src ./src
# On lance le build sans le -q (pour voir les erreurs si elles surviennent)
RUN mvn -B clean package -DskipTests

# --- Runtime stage ---
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Sécurité : ajout d'un utilisateur non-root
RUN addgroup -S app && adduser -S app -G app
COPY --from=build /app/target/*.jar app.jar

USER app
EXPOSE 8080
ENV JAVA_OPTS=""
ENV SPRING_PROFILES_ACTIVE=prod

ENTRYPOINT ["sh","-c","java $JAVA_OPTS -jar /app/app.jar"]