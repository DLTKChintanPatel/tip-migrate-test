import os
import shutil
import re
import sys

moduleName = sys.argv[1]
parentModuleName = sys.argv[2]
emptyGeneric = "tempEmptyGeneric"
emptyParent = "tempEmptyParent"
basePath = "./generator/genericGenerator/generated/"

# Capitalize first letter.
def getModuleName(name):
    return name[0].capitalize() + name[1:]

def getComponentSelector(name):
    return re.sub(r"(\w)([A-Z])", r"\1-\2", name).lower()

def getTitle(name):
    return re.sub(r"(\w)([A-Z])", r"\1_\2", getModuleName(name)).upper()

def makeAndUpdateFiles(frmDir, toDir):
    files = [f for f in os.listdir(frmDir) if os.path.isfile(os.path.join(frmDir, f))]
    for file in files:
        frmPath = frmDir + "/" + file;
        toPath = toDir + "/" + file.replace(emptyGeneric, moduleName)

        shutil.copyfile(frmPath, toPath)
        fileIn = open(toPath, "rt")
        data = fileIn.read()
        data = data.replace(emptyGeneric.lower(), moduleName.lower())
        data = data.replace(emptyGeneric, moduleName)
        data = data.replace(getModuleName(emptyGeneric), getModuleName(moduleName))
        data = data.replace(getComponentSelector(emptyGeneric), getComponentSelector(moduleName))
        data = data.replace(getTitle(emptyGeneric), getTitle(moduleName))
        data = data.replace(emptyParent.lower(), parentModuleName.lower())
        data = data.replace(emptyParent, parentModuleName)
        data = data.replace(getModuleName(emptyParent), getModuleName(parentModuleName))
        data = data.replace(getComponentSelector(emptyParent), getComponentSelector(parentModuleName))
        data = data.replace(getTitle(emptyParent), getTitle(parentModuleName))
        fileIn.close()
        fileOut = open(toPath, "wt")
        fileOut.write(data)
        fileOut.close()



frmPath = "./generator/genericGenerator/" + emptyGeneric

if not os.path.isdir(basePath):
    os.mkdir(basePath)
    print("Generating path for modules...")

basePath = basePath + parentModuleName + "/"
toPath = basePath + moduleName

if not os.path.isdir(basePath):
    print("Please generate parent module first...")
else:
    if os.path.isdir(basePath + moduleName):
        print("Directory for " + moduleName + " already exists...")
    else:
        os.mkdir(toPath)
        makeAndUpdateFiles(frmPath, toPath)
        print(moduleName + " generation complete...")