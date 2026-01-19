#!/bin/bash
docker build -t kubernetes-community-icon-pack -f tools/pack/Dockerfile tools/pack
docker run -it --rm --user ${UID}:${GID} --name kubernetes-icons-pack \
  -v "$PWD/svg/resources/unlabeled":/svg/resources \
  -v "$PWD/svg/infrastructure_components/unlabeled":/svg/infrastructure_components \
  -v "$PWD/json":/json \
  kubernetes-community-icon-pack
