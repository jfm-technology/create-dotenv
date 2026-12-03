const core = require('@actions/core');
var { quote } = require('@mergesium/shell-quote/quote');
const fs = require("fs");

function gatherEnv(env, obj, prefix) {
    for (const key of Object.keys(obj)) {
        if (key.startsWith(prefix)) {
            const realKey = key.slice(prefix.length);
            env[realKey] = obj[key];
        }
    }
}

try {
    const prefix = core.getInput('prefix');
    const vars = JSON.parse(core.getInput('vars'));
    const secrets = JSON.parse(core.getInput('secrets'));
    const filename = core.getInput('filename');
    const empty_placeholder = core.getInput('empty_placeholder');

    let env = {};
    gatherEnv(env, vars, prefix);
    gatherEnv(env, secrets, prefix);

    let envContent = "";
    let keys = Object.keys(env);
    keys.sort();
    for (const key of keys) {
        let value = env[key];
        if (value === empty_placeholder) {
            value = '';
        }
        envContent += key + '=' + quote([value]) + "\n";
    }

    core.debug(envContent);
    core.setOutput('dotenv', envContent);

    const jsonObj = {};
    for (const key of keys) {
        jsonObj[key] = env[key] === empty_placeholder ? '' : env[key];
    }
    core.setOutput('json', JSON.stringify(jsonObj));

    if (filename !== '') {
        fs.writeFileSync(filename, envContent);
    }
} catch (error) {
    core.setFailed(error.message);
}
