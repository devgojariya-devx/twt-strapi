# # Variables
# IMAGE_NAME = twt-strapi
# AWS_REGION ?= ap-south-1
# TAG = latest
# ENV ?= uat
# AWS_ACCOUNT_ID

# ifeq ($(ENV),uat)
# # AWS_ACCOUNT_ID = 945596537743
# # AWS_PROFILE = twt-uat
# else ifeq ($(ENV),prod)
# # AWS_ACCOUNT_ID = 875228160823
# # AWS_PROFILE = twt-prod
# else
# 	$(error Invalid ENV value '$(ENV)'. Use 'dev' or 'prod')
# endif

# REPOSITORY_URI = $(AWS_ACCOUNT_ID).dkr.ecr.$(AWS_REGION).amazonaws.com/$(IMAGE_NAME)

# .PHONY: build tag login push deploy

# # Build Docker image
# build:
# 	@echo "[INFO] ENV: $(ENV) | AWS_ACCOUNT_ID: $(AWS_ACCOUNT_ID) | AWS_PROFILE: $(AWS_PROFILE)"
# 	docker build --platform linux/amd64 -t $(IMAGE_NAME) .

# # Tag image for ECR
# tag:
# 	@echo "[INFO] Tagging image for ENV: $(ENV) | REPOSITORY_URI: $(REPOSITORY_URI)"
# 	docker tag $(IMAGE_NAME):$(TAG) $(REPOSITORY_URI):$(TAG)

# # Authenticate Docker to AWS ECR
# # login:
# # 	@echo "[INFO] Logging in to ECR for ENV: $(ENV) | AWS_PROFILE: $(AWS_PROFILE) | REPOSITORY_URI: $(REPOSITORY_URI)"
# # 	aws ecr get-login-password --region $(AWS_REGION) --profile $(AWS_PROFILE) | docker login --username AWS --password-stdin $(REPOSITORY_URI)

# login:
# 	@echo "[INFO] Logging in to ECR for ENV: $(ENV) | REPOSITORY_URI: $(REPOSITORY_URI)"
# 	aws ecr get-login-password --region $(AWS_REGION) | docker login --username AWS --password-stdin $(REPOSITORY_URI)

# # Push image to ECR
# push: build tag login
# 	@echo "[INFO] Pushing image to ECR for ENV: $(ENV) | REPOSITORY_URI: $(REPOSITORY_URI)"
# 	docker push $(REPOSITORY_URI):$(TAG)

# # Full pipeline: build -> tag -> login -> push
# deploy: push
# 	@echo "[INFO] Deploy complete for ENV: $(ENV)"



# Variables
IMAGE_NAME = twt-strapi
AWS_REGION ?= ap-south-1
TAG = latest
ENV ?= uat
AWS_ACCOUNT_ID ?= ""

REPOSITORY_URI = $(AWS_ACCOUNT_ID).dkr.ecr.$(AWS_REGION).amazonaws.com/$(IMAGE_NAME)

.PHONY: build tag login push deploy

# Build Docker image
build:
	@echo "[INFO] ENV: $(ENV) | AWS_ACCOUNT_ID: $(AWS_ACCOUNT_ID) | AWS_PROFILE: $(AWS_PROFILE)"
	docker build --platform linux/amd64 -t $(IMAGE_NAME) .

# Tag image for ECR
tag:
	@echo "[INFO] Tagging image for ENV: $(ENV) | REPOSITORY_URI: $(REPOSITORY_URI)"
	docker tag $(IMAGE_NAME):$(TAG) $(REPOSITORY_URI):$(TAG)

login:
	@echo "[INFO] Logging in to ECR for ENV: $(ENV) | REPOSITORY_URI: $(REPOSITORY_URI)"
	aws ecr get-login-password --region $(AWS_REGION) | docker login --username AWS --password-stdin $(REPOSITORY_URI)

# Push image to ECR
push: build tag login
	@echo "[INFO] Pushing image to ECR for ENV: $(ENV) | REPOSITORY_URI: $(REPOSITORY_URI)"
	docker push $(REPOSITORY_URI):$(TAG)

# Full pipeline: build -> tag -> login -> push
deploy: push
	@echo "[INFO] Deploy complete for ENV: $(ENV)"
