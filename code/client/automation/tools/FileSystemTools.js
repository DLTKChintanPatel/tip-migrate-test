var path = require('path');
var fs = require('fs');

var FileSystemTools = function() {

    //Code below by https://stackoverflow.com/users/340997/lucio-m-tato
    //from https://stackoverflow.com/questions/25460574/find-files-by-extension-html-under-a-folder-in-nodejs
    this.fromDir = function(startPath,filter){
        var fileList = [];
        console.log('Starting from dir '+startPath/* +'/' */);
    
        // if (!fs.existsSync(startPath)){
        //     console.log("no dir ",startPath);
        //     return [];
        // }
    
        var files=fs.readdirSync(startPath);
        for(var i=0;i<files.length;i++){
            var filename=path.join(startPath,files[i]);
            var stat = fs.lstatSync(filename);
            if (stat.isDirectory()){
                this.fromDir(filename,filter); //recurse
            }
            else if (filename.indexOf(filter)>=0) {
                console.log('-- found: ',filename);
                fileList.push(filename);
                console.log("Added " + filename + " to fileList");
            };
        };
        return fileList;
    };
};
module.exports = new FileSystemTools();