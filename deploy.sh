#!/usr/bin/env bash
# Usage: ./deploy.sh <dev|test|prod> <resource-group> [location]
set -euo pipefail
ENV="${1:?environment}"; RG="${2:?resource group}"; LOC="${3:-westeurope}"
az group create --name "$RG" --location "$LOC"
az deployment group create --resource-group "$RG" --template-file infra/main.bicep --parameters "infra/main.${ENV}.bicepparam"
APP=$(az deployment group show -g "$RG" -n main --query properties.outputs.functionAppName.value -o tsv)
npm ci --omit=dev
zip -r /tmp/app.zip . -x ".git/*" "infra/*" "test/*" ".github/*"
az functionapp deployment source config-zip -g "$RG" -n "$APP" --src /tmp/app.zip
