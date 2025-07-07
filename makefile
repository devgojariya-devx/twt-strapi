# Variables
IMAGE_NAME = dotnkey-strapi-dev
AWS_REGION = ap-south-1
ACCOUNT_ID = 222634406028
REPOSITORY_URI = $(ACCOUNT_ID).dkr.ecr.$(AWS_REGION).amazonaws.com/$(IMAGE_NAME)
TAG = latest

.PHONY: build tag login push all

# Build Docker image
build:
	docker build --platform linux/amd64 -t $(IMAGE_NAME) .

# Tag image for ECR
tag:
	docker tag $(IMAGE_NAME):$(TAG) $(REPOSITORY_URI):$(TAG)

# Authenticate Docker to AWS ECR
dev-login:
	aws ecr get-login-password --region $(AWS_REGION) --profile twt-dev | docker login --username AWS --password-stdin $(REPOSITORY_URI)

# Authenticate Docker to AWS ECR
prod-login:
	aws ecr get-login-password --region $(AWS_REGION) --profile twt-prod | docker login --username AWS --password-stdin $(REPOSITORY_URI)

# Push image to ECR
dev-push: build tag dev-login
	docker push $(REPOSITORY_URI):$(TAG)

# Push image to ECR
prod-push: build tag prod-login
	docker push $(REPOSITORY_URI):$(TAG)

# Full pipeline: build -> tag -> login -> push
dev-deploy: dev-push

# Full pipeline: build -> tag -> login -> push
prod-deploy: prod-push