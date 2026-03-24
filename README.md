# Green App

## Docker Variant

What you will need:
* Docker 

Tested on: 
* Docker Engine v20.10.17
* Docker Desktop v4.10.1.

### Useful commands
Inside *`integration`* folder you can use the following commands:

> Run application (and build):
```sh
docker-compose up --build
```

> Stop application:
```sh
docker-compose down
```

## Verbose Variant

What you will need:
* NodeJS
* Angular
* MongoDB

Tested on: 
* NodeJS v20-alpine
* Angular v20.1.2
* MongoDB v7.0

---

## Commit Message Guidelines (Recommended)

Always use a clear tag at the start of your commit message to describe the purpose of the change.

### Allowed Tags:

- `[feat]` — New feature (frontend or backend)
- `[fix]` — Bug fix
- `[refactor]` — Code restructuring or cleanup
- `[ui]` — UI-only changes
- `[WIP]` — Work in progress (incomplete feature)
- `[docs]` — Documentation updates
- `[test]` — Adding or updating tests
- `[chore]` — Build scripts, dependency updates, config changes
- `[cleanup]` — Remove useless/unwanted code or doc

### Format:

```
[tag] Short, meaningful description
```

Note: Use past simple (e.g. "Added", "Fixed", "Refactored"). Avoid writing "Adding", "Fixing", or "I added".

---