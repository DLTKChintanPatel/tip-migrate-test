const glob = require('glob')
const fs = require('fs')

glob('src/sm_client/app/components/**/*.ts', (err, matches) => {
    matches.forEach(file => {
        fs.readFile(file, "utf-8", (err, data) => {
            if(!data) {
                console.log("error " + file);
                return;
            }
            if(data.includes('GlobalEventService') && !data.includes('/common/globalEventService')) {
                console.log("Processing " + file);
                data = "import { GlobalEventService } from 'src/sm_client/app/common/globalEventService/global-event.service';\n" + data;
                fs.writeFile(file, data, {"encoding": "utf-8"}, (err) => {
                    err && console.log(err)
                })
            }
        })
    })
})