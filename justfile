set shell := ["bash", "-euo", "pipefail", "-c"]

default:
    @just --list

build:
    rm -rf dist
    uv build
    uvx twine check dist/*

publish-test: build
    : "${TWINE_PASSWORD_TEST:?Set TWINE_PASSWORD_TEST to a TestPyPI token.}"
    TWINE_USERNAME=__token__ TWINE_PASSWORD="$TWINE_PASSWORD_TEST" \
      uvx twine upload --repository-url https://test.pypi.org/legacy/ dist/*

publish: build
    : "${TWINE_PASSWORD:?Set TWINE_PASSWORD to a PyPI token.}"
    TWINE_USERNAME=__token__ TWINE_PASSWORD="$TWINE_PASSWORD" \
      uvx twine upload --repository-url https://upload.pypi.org/legacy/ dist/*
