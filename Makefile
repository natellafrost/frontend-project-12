install:
	npm ci

build:
	rm -rf dist
	npm run build

start:
	npx start-server -s ./dist

dev:
	npm run dev

develop:
	npx start-server -s ./dist & npm run dev

lint:
	npm run lint
