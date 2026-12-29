# Docker Compose Installation

Using Docker Compose allows you to define and manage multi-container Docker applications. For Sealednotes, Docker Compose simplifies the process of setting up and maintaining the application, especially when you want to include additional services or need persistent storage.

## Prerequisites

Ensure that you have Docker and Docker Compose installed on your system. You can install Docker Compose by following the instructions on the [official Docker Compose website](https://docs.docker.com/compose/install/).

## Docker Compose Configuration

Below is a sample `docker-compose.yml` file that you can use to deploy Sealednotes. This configuration includes options for persistent storage and automatic restart.

<<< @/../../../docker-compose.yml

::: warning ARMv7 support discontinued
**v1.16.1 is the last release supporting ARMv7.** On ARMv7, set `image: shouvikdasprojects/sealednotes:1.16.1` in your Compose file (or use the `1.16.1-rootless` tag for rootless deployments) instead of using the latest tags. Newer releases only support AMD64 and ARM64. See [supported architectures](./docker#supported-architectures) for details.
:::

### Explanation of the Configuration

- **version**: Specifies the version of Docker Compose file format.
- **services**: Defines the services that will be run. In this case, only the `sealednotes` service is defined.
- **image**: Specifies the Docker image to use for the `sealednotes` service.
- **container_name**: Names the container "sealednotes" for easy identification.
- **ports**: Maps port 8787 on your host to port 8787 in the container, making the application accessible on your local machine.
- **volumes**:
  - `sealednotes-data:/app/.data`: Maps a local volume to the container's data directory for persistent storage.
- **environment**: Defines environment variables to configure the Sealednotes instance. You can adjust these values according to your needs.
- **restart**: Configures the container to always restart unless it is explicitly stopped.

### Persistent Storage

The `volumes` section in the `docker-compose.yml` file maps a named volume (`sealednotes-data`) to the container’s data directory. This ensures that your data is not lost when the container is stopped or removed.

### Customizing the Environment

You can modify the environment variables under the `environment` section to customize your instance. For example, you can change the `PORT`, set different CORS origins, or adjust the note size limit.

## Running Sealednotes with Docker Compose

Once you have your `docker-compose.yml` file configured, you can start the Sealednotes service with the following commands:

### Download the Docker Compose File

You can download the `docker-compose.yml` file directly from the repository:

```bash
curl -O https://raw.githubusercontent.com/Shouvikdasprojects/sealednotes/main/docker-compose.yml
```

### Start the Service

To start Sealednotes using Docker Compose, run:

```bash
docker-compose up -d
```

- `-d`: Runs the containers in detached mode (in the background).

This command will pull the Sealednotes image if it is not already available locally, create the container, and start the application.

### Managing the Service

#### View Logs

To view the logs for the Sealednotes service, run:

```bash
docker-compose logs -f sealednotes
```

#### Stop the Service

To stop the Sealednotes service, use:

```bash
docker-compose down
```

This will stop and remove the container, but your data will be preserved in the volume.

#### Restart the Service

If you make changes to the `docker-compose.yml` file or environment variables, you can restart the service with:

```bash
docker-compose down
docker-compose up -d
```

## Updating Sealednotes

To update your Sealednotes instance to the latest version, pull the latest image and restart the service:

```bash
docker-compose pull sealednotes
docker-compose up -d
```

## Advanced Configuration

If you want to include additional services (like a reverse proxy or database) or manage more complex deployments, you can expand the `docker-compose.yml` file accordingly. Docker Compose allows for flexibility in defining multi-container applications, making it a powerful tool for managing your Sealednotes instance.

## Next Steps

Once your Sealednotes instance is up and running with Docker Compose, you can explore further customization options, integrate with other services, or set up monitoring and backups to ensure the smooth operation of your deployment.
