const fs = require('fs');
const lodash = require('lodash')
const path = require('path')
const help = process.argv.find(r => r.trim() == 'help');
function getSrcArg() {
    let srcDir = "D:\\Projects\\TipTech\\Source\\TipGit\\Server\\server";
    process.argv.forEach(value => {
        if (value.startsWith("src=")) {
            srcDir = value.substring(4).trim();
        }
    })
    return srcDir;
}

function getPackageArg() {
    let package = "";
    process.argv.forEach(value => {
        if (value.startsWith("pkg=")) {
            package = value.substring(4).trim();
        }
    })
    if (!package && !help) {
        throw "argument pkg is required. E.g pkg=com.tiptech.tipqadatamodel.dto"
    }
    return package;
}

function getClassArg() {
    let className = "";
    process.argv.forEach(value => {
        if (value.startsWith("class=")) {
            className = value.substring(6).trim();
        }
    })
    return className;
}

function getClassesArg() {
    let classNames = "";
    process.argv.forEach(value => {
        if (value.startsWith("classes=")) {
            classNames = value.substring(8).trim();
        }
    })
    return Boolean(classNames) ? classNames.split(',').map(r => r.trim()) : null;
}

function isPreview() {
    return Boolean(process.argv.find(value => value.trim() == 'preview'));
}

function isClearPreview() {
    return Boolean(process.argv.find(value => value.trim() == 'clear-preview'));
}
const srcArg = getSrcArg();
const packageArg = getPackageArg();
const classArg = getClassArg();
const classesArg = getClassesArg();
const preview = isPreview();
const clearPreview = preview && isClearPreview();

if (!classArg && !help && !classesArg) {
    throw "argument class or classes is required. E.g class=FindFormLoginIdRequestDTO or classes=\"FindFormLoginIdRequestDTO, BaseDTO\""
}
function generateModuleName(package) {
    if (package.startsWith('com.tiptech.tipqadatamodel')) {
        return "TipQADataModel";
    }
    if (package.startsWith('com.tiptech.tipqaservices')) {
        return "TipQAServices";
    }
    if (package.startsWith('com.tiptech.tipqaweb')) {
        return "TipQAWeb";
    }
    throw `Module name not found for pkg=${package}`;
}

function generatePackageDirectory(package) {
    const module = generateModuleName(package);
    const packageRelativeDir = package.split('.').join('\\');
    return srcArg + `\\TipQABase\\${module}\\src\\main\\java\\${packageRelativeDir}`;
}

function getOutputRelativePath(package, className) {
    const a = package.split('.');
    return a[a.length - 1] + "\\" + lodash.lowerFirst(className) + ".model"
}

function getOutputDirectory() {
    return __dirname + "\\" + (preview ? '.\\preview' : "..\\..\\src\\sm_client\\app\\common\\dataservice");
}
const logs = [];
function log(message, level) {
    console.log("| ".repeat(level + 1) + message);
    info(message, level)
}

function info(message, level) {
    logs.push("| ".repeat(level + 1) + message);
}

async function convertClassesToTypescript(package, classes) {
    for(let className of classes) {
        try {
            await convertClassToTypescript(package, className);
        } catch (e) {
            console.log(e);
            log(`Error occurred while converting class ${className}`);
            throw e;    
        }
    }
}

function convertClassToTypescript(package, className, outputFilename, level) {
    const filename = generatePackageDirectory(package) + "\\" + className + ".java";
    if (!outputFilename) {
        outputFilename = getOutputRelativePath(package, className);
    }
    if (!level) {
        level = 0;
    }
    const filepath = getOutputDirectory() + "\\" + outputFilename;
    info(`Starting process for class ${className} under package ${package}.`, level);
    if (fs.existsSync(filepath + '.ts')) {
        info(`Class ${className} already exists. Skipping. Please check whether this is correct.`, level)
        return Promise.resolve();
    }
    return new Promise((res, rej) => {
        fs.readFile(filename, "utf-8", (err, data) => {
            if (err) {
                log("Error occurred while reading file: " + filename, level);
                rej(err);
                return;
            }
            const { imports, extendClasses, properties } = getImportsExtendsAndProperties(data, className, level);
            writeToTypeScript(imports, extendClasses, properties, package, className, outputFilename, level)
                .then(async finalImports => {
                    for (let finalImport of finalImports) {
                        await convertClassToTypescript(finalImport.package, finalImport.className, finalImport.outputFilename, level + 1);
                    }
                    res();
                })
        });
    });
}

function getImportsExtendsAndProperties(content, className, level) {
    const classIndex = content.indexOf("class " + className);
    const imports = getImports(content.substring(0, classIndex), level);
    const { extendClasses, nextBraceStart } = getExtends(content, classIndex);
    const properties = getProperties(content, nextBraceStart + 1, level);

    // console.log(imports);
    // console.log(extendClasses);
    // console.log(properties);
    return { imports, extendClasses, properties };
}

function getImports(content, level) {
    const lines = content.split('\n');
    return lines.map(r => {
        const line = r.trim();
        if (line.match('import.*com.tiptech.')) {
            if (line.includes('util.EnumTypes')) {
                info('Has import of EnumTypes', level);
                return null;
            }
            let packageAndClass = line.substring(6).replace(';', '').trim().split('.');
            const className = packageAndClass.splice(packageAndClass.length - 1, 1)[0];
            const package = packageAndClass.join('.')
            return { package, className, outputFilename: getOutputRelativePath(package, className) };
        }
        return null;
    }).filter(r => Boolean(r));
}

function getExtends(content, start) {
    const nextBraceStart = content.indexOf("{", start);
    const classDeclaration = content.substring(start, nextBraceStart);
    const extendIndex = classDeclaration.indexOf(' extends ');
    let extendClasses = [];
    if (extendIndex != -1) {
        let endIndex = classDeclaration.indexOf(' implements ');
        if (endIndex == -1) {
            endIndex = classDeclaration.length;
        }
        extendClasses = classDeclaration.substring(extendIndex + 9, endIndex).split(',').map(a => a.trim());
    }
    return {
        extendClasses,
        nextBraceStart
    }
}

function getProperties(content, start, level) {
    const nextBrace = content.indexOf('{', start)
    const propertyContentList = content.substring(start, nextBrace).split(";");
    propertyContentList.splice(propertyContentList.length - 1, 1);
    const jsonPropertyAfterBrace = content.indexOf("@JsonProperty", nextBrace);
    if (jsonPropertyAfterBrace != -1) {
        info("Warning: Found Json properties on methods which are not parsed. Please do those manually.", level)
    }
    return propertyContentList.map(r => parseProperty(r, level)).filter(r => Boolean(r));
}

function parseProperty(propertyContent, level) {
    const lines = propertyContent.split("\n").map(r => r.trim()).filter(r => Boolean(r));
    let propertyName = "";
    let jsonPropertyName = "";
    let type = "";
    let hasSerializer = false;
    let ignored = false;
    let allCommented = true;
    for (let line of lines) {
        if (line.startsWith('//')) {
            continue;
        }
        if(line.startsWith("@Getter")) {
            info("Ignore line because it starts with @Getter", level);
            continue;
        }
        if(line.startsWith("@Setter")) {
            info("Ignore line because it starts with @Setter", level);
            continue;
        }
        allCommented = false;
        if (line.startsWith('@JsonSerialize')) {
            hasSerializer = true;
        } else if (line.startsWith('@JsonDeserialize')) {
        } else if (line.startsWith('@JsonIgnore')) {
            ignored = true;
        } else if (line.startsWith('@JsonProperty')) {
            const property = line.match("\".*\"")[0];
            jsonPropertyName = property.substring(1, property.length - 1);
        } else {
            const words = line.split(" ").filter(r => Boolean(r))
            propertyName = processPropertyName(words[words.length - 1], level);
            for (let word of words) {
                if (!isModifier(word)) {
                    type = word;
                    break;
                }
            }
            break;
        }
    }
    if (allCommented) {
        info('Ignore one commented property. Please check whether it is correct.', level);
        return null;
    }
    if (hasSerializer) {
        info(`Making type to string instead of ${type} for property ${propertyName} because of serializer.`, level);
        type = "String";
    }
    if (ignored) {
        info(`Ignoring property ${propertyName} because of JsonIgnore.`, level)
        return null;
    }
    if (Boolean(jsonPropertyName)) {
        info(`Making property name ${jsonPropertyName} instead of ${propertyName} because of JsonProperty.`, level);
        propertyName = jsonPropertyName;
    }
    return {
        name: propertyName,
        type
    }
}

function isUpperCase(a) {
    return a == lodash.toUpper(a);
}

function processPropertyName(name, level) {
    if (name.length >= 2 && isUpperCase(name[0]) && isUpperCase(name[1])) {
        const processedName = lodash.toLower(name.substring(0, 2)) + name.substring(2);
        info(`Changing property name '${name}' to '${processedName}' because first two characters are uppercase`, level);
        return processedName;
    }
    return name;
}

function isModifier(word) {
    return word == 'static'
        || word == 'private'
        || word == 'public'
        || word == 'protected'
}
function replaceAll(word, a, b) {
    return word.split(a).join(b);
}
function writeToTypeScript(imports, extendClasses, properties, package, className, outputFilename, level) {
    const importMap = new Map();
    const toImport = [];
    const toImportSet = new Set();
    imports.forEach(r => importMap.set(r.className, r));
    let extendString = extendClasses.join(', ');
    if (extendString) {
        extendString = " extends " + extendString;
    }
    toImport.push(...extendClasses);
    const propertyString = properties.map(r => parsePropertyToTypescript(r, toImport)).join('\n');
    const finalImports = [];
    toImport.forEach(name => {
        if (importMap.has(name)) {
            if (!toImportSet.has(name)) {
                finalImports.push(importMap.get(name));
                toImportSet.add(name);
            }
        } else if (fs.existsSync(generatePackageDirectory(package) + "\\" + name + ".java")) {
            const a = {
                package, className: name, outputFilename: getOutputRelativePath(package, name)
            };
            importMap.set(a.className, a);
            finalImports.push(a);
            toImportSet.add(a.className);
        } else {
            info(`Could not find ${name}. Please resolve it manually.`, level);
        }
    });
    const importString = finalImports.map(r => `import { ${r.className} } from '../${replaceAll(r.outputFilename, '\\', '/')}';`).join('\n');
    const fullString = `${importString}
export interface ${className}${extendString} {
${propertyString}
}`;
    return new Promise((res, rej) => {
        const filepath = getOutputDirectory() + "\\" + outputFilename;
        const directory = path.dirname(filepath);
        if (!fs.existsSync(directory)) {
            fs.mkdirSync(directory, { recursive: true });
        }
        fs.writeFile(filepath + '.ts', fullString, "utf-8", (err) => {
            if (err) {
                rej(err)
            } else {
                log(`Created file ${printFilepath(filepath)}.ts`, level);
                res(finalImports);
            }
        })
    })
}

function printFilepath(filepath) {
    filepath = path.resolve(filepath);
    if(preview) {
        return "generator\\javaClassToTsInterface\\" + filepath.substring(filepath.indexOf('preview\\'));
    }
    return filepath.substring(filepath.indexOf('src\\'));
}

const typeMap = {
    'String': 'string',
    'long': 'number',
    'Long': 'number',
    'float': 'number',
    'int': 'number',
    'double': 'number',
    'BigDecimal': 'number',
    'Date': 'Date',
    'Blob': 'any',
    'Clob': 'any',
    'Boolean': 'boolean',
    'boolean': 'boolean',
    'Object': 'any',
    'Integer': 'number'
}

function isListType(type) {
    return type.trim().startsWith('List<');
}

function parsePropertyToTypescript({ name, type }, toImport) {
    let list = false;
    if (isListType(type)) {
        list = true;
        type = type.match('<.*>')[0];
        type = type.substring(1, type.length - 1);
    }
    let tsType = typeMap[type];
    if (!tsType) {
        toImport.push(type);
        tsType = type;
    }
    return `    ${name}?: ${tsType}${list ? '[]' : ''};`;
}

if (help) {
    console.log(`
This is a tool to generate a typescript interface from a java class file for the project tiptech. It will expect the src class information. If that class depends on other tiptech classes, then the tool will try to recursively process those classes as well. After execution, all the additional logs will be overwritten in log.txt.

The parameters are-
        
        'src=' The root directory of the server side code base. Required.
        'class=' The java class (name) which needs to be converted. Required if classes is not provided.
        'classes=' Comma separated java classes (name) which need to be converted. Required if class is not provided.
        'pkg=' The package name of the java class. Required.
        'preview' Whether you want to preview the classes first. If provided then it will create those files under the preview folder. Otherwise, it will create the files under the dataservice folder.
        'clear-preview' If provided, then the tool will delete the preview folder first. Only effective if --preview exists.
        'help' If provided, then will ignore everything and will only show this help info.
    `)
} else {

    log("Src: " + srcArg, -1);
    log("Package: " + packageArg, -1);
    log("Class: " + classArg, -1);
    if (clearPreview) {
        fs.rmSync(__dirname + '/preview', { recursive: true, force: true });
    }
    let conversionPromise = Promise.resolve();
    if(Boolean(classesArg)) {
        conversionPromise = convertClassesToTypescript(packageArg, classesArg)
    } else {
        conversionPromise = convertClassToTypescript(packageArg, classArg)
    }
    conversionPromise
        .finally(() => {
            fs.writeFile(__dirname + '/log.txt', logs.join('\n'), "utf-8", (err) => {
                if (err) {
                    console.log(err);
                } else {
                    console.log("Logs are also overwritten in generator\\javaClassToTsInterface\\log.txt");
                }
            })
        });
}