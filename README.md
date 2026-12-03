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

### `json`

JSON object (as a string) of the variables with the prefix removed. Values equal
to `empty_placeholder` are replaced by the empty string.

## Example usage

```yaml
      - name: Create .env
        uses: jfm-technology/create-dotenv@v4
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
        uses: jfm-technology/create-dotenv@v4
        with:
          secrets: ${{ toJSON(secrets) }}
          prefix: "DOCKER_"
          filename: ''
          empty_placeholder: '#EMPTY'
```
In this example, a secret called `DOCKER_ACCESS_KEY` will be stored as `ACCESS_KEY`
in the string `${{ steps.dotenv.outputs.dotenv }}`. If its value is `#EMPTY`, it
will be replaced by an empty value.

```yaml
      - name: Get json data
        id: dotenv
        uses: jfm-technology/create-dotenv@v4
        with:
          vars: ${{ toJSON(vars) }}
          prefix: "APP_"
          filename: ''
      - name: Use a value
        run: echo "${{ fromJSON(steps.dotenv.outputs.json).API_URL }}"
```
In this example, a variable called `APP_API_URL` is available as
`fromJSON(steps.dotenv.outputs.json).API_URL`.
