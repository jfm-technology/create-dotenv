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

**Optional** Name of output file (defaults to .env).

## Example usage

```yaml
      - name: Create .env
        uses: ./.github/actions/create-dotenv
        with:
          vars: ${{ toJSON(vars) }}
          secrets: ${{ toJSON(secrets) }}
          prefix: "TEST_"
```
In this example, a secret called `TEST_ACCESS_KEY` will be stored as `ACCESS_KEY`
in the .env file.
