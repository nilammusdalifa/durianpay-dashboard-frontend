.DEFAULT_GOAL := help

help:
	@echo "Available targets:"
	@echo "  make install  - Install dependencies"
	@echo "  make dev      - Start dev server (http://localhost:3000)"
	@echo "  make build    - Build for production"
	@echo "  make preview  - Preview production build"
	@echo "  make test     - Run component tests"
	@echo "  make lint     - Run linter"

install:
	npm install

dev:
	npm run dev

build:
	npm run build

preview:
	npm run preview

test:
	npm run test

lint:
	npm run lint
