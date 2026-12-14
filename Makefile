.PHONY: all clean

all:
	bun run tsc

clean:
	rm -rf ./dist