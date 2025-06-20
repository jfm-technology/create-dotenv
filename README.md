# create-dotenv action

Generate .env file based on prefixed vars and secrets (prefix removed).

## Inputs

### `vars`

**Optional** JSON encoded vars map.

### `secrets`

**Optional** JSON encoded secrets map.

### `prefix`

**Optional** Prefix to filter on and remove.

### `filename`

**Optional** Name of output file (defaults to .env). If empty string, do not write.

### `empty_placeholder`

**Optional** Placeholder for the empty value (replaced by the empty string)

## Outputs

### `dotenv`

Contents of environment file as string. Starting from version v2, all values
are quoted.

## Example usage

```yaml
      - name: Create .env
        uses: jfm-technology/create-dotenv@v1
        with:
          vars: ${{ toJSON(vars) }}
          secrets: ${{ toJSON(secrets) }}
          prefix: "TEST_"
```
In this example, a secret called `TEST_ACCESS_KEY` will be stored as `ACCESS_KEY`
in the .env file.

```yaml
      - name: Get dotenv data
        id: dotenv
        uses: jfm-technology/create-dotenv@v1
        with:
          secrets: ${{ toJSON(secrets) }}
          prefix: "DOCKER_"
          filename: ''
          empty_placeholder: '#EMPTY'
```
In this example, a secret called `DOCKER_ACCESS_KEY` will be stored as `ACCESS_KEY`
in the string `${{ steps.dotenv.outputs.dotenv }}`. If its value is `#EMPTY`, it
will be replaced by an empty value.
