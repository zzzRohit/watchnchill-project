# WatchNChill - Project Description

WatchNChill is a real-time watch party web application built to make remote movie and video watching feel more shared and interactive. The app allows users to create a watch room, invite others, and enjoy synchronized viewing sessions together.

The main idea behind WatchNChill is simple: people should be able to watch content with friends even when they are not physically together. Instead of everyone manually starting, pausing, or seeking a video at the same time, the application coordinates the shared session so users can stay in sync inside a common room.

## What The Project Does

WatchNChill provides a room-based watch experience where users can join a shared session and interact in real time. The application is designed around synchronized playback and session coordination, making it suitable for virtual movie nights, group study videos, online events, or casual remote viewing.

Users can create or join rooms, share the room with others, and participate in a synchronized watching experience. Redis is used to support real-time state coordination, helping the app manage shared session data and keep interactions responsive.

## Tech Stack

- Next.js for the frontend and application structure
- Node.js with a custom server setup
- Redis for real-time/session coordination
- Docker for containerized deployment
- Render for cloud hosting
- GitHub for version control and deployment integration

## Deployment

The project was deployed on Render using a Docker-based workflow. A custom Dockerfile was created to build the Next.js application, prepare the production image, expose the correct runtime port, and start the custom server.

Redis was also configured as a separate cloud service and connected to the main web service using environment variables. This helped move the project from a local development setup to a production-style cloud environment.

## Key Features

- Real-time watch party rooms
- Shared session coordination
- Redis-backed runtime state
- Dockerized production deployment
- Cloud deployment on Render
- Environment-variable based configuration
- Custom server support for production runtime

## What I Learned

This project helped me understand the complete deployment flow of a full-stack web application. I worked through Docker configuration, cloud deployment, service logs, environment variables, Redis setup, and production debugging.

One of the most useful parts of the project was learning how local development assumptions change in production. For example, services like Redis cannot be accessed using localhost after deployment because the app and Redis run as separate cloud services. This required configuring a hosted Redis instance and connecting it through a proper Redis URL.

I also learned how important production logs are when debugging deployment issues. Render logs helped identify Redis connection problems, port configuration issues, and runtime behavior after deployment.

## LinkedIn Post Version

I built and deployed WatchNChill, a real-time watch party web app that allows users to create shared rooms and watch content together in sync.

The app is built with Next.js, a custom Node.js server, Redis for real-time/session coordination, and Docker for containerized deployment. I deployed the project on Render and configured Redis as a separate cloud service using environment variables.

This project helped me understand the full journey from local development to production deployment. I worked with Docker, Render, Redis, environment configuration, build logs, runtime logs, and production debugging.

Key highlights:

- Built a real-time room-based watch party experience
- Used Redis for session coordination
- Dockerized the application for deployment
- Deployed the project on Render
- Configured production environment variables
- Debugged deployment and Redis connection issues using cloud logs

This was a valuable hands-on project for understanding how full-stack applications are prepared, deployed, and maintained in a production environment.
