.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara133 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara133 demo

grafico:
	./bin/ara133 grafico > assets/grafico.svg

serve:
	./bin/ara133 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara133 grafico > /tmp/ara133-grafico-check.svg
	diff assets/grafico.svg /tmp/ara133-grafico-check.svg
	./bin/ara133 demo > /dev/null
	./bin/ara133 resumir exemplo/texto-exemplo.json > /dev/null

clean:
	rm -rf node_modules dist
