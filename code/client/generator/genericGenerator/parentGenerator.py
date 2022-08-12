import os
import shutil
import re
import sys

moduleName = sys.argv[1]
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
        toPath = toDir + "/" + file.replace(emptyParent, moduleName)

        shutil.copyfile(frmPath, toPath)
        fileIn = open(toPath, "rt")
        data = fileIn.read()
        data = data.replace(emptyParent.lower(), moduleName.lower())
        data = data.replace(emptyParent, moduleName)
        data = data.replace(getModuleName(emptyParent), getModuleName(moduleName))
        data = data.replace(getComponentSelector(emptyParent), getComponentSelector(moduleName))
        data = data.replace(getTitle(emptyParent), getTitle(moduleName))
        fileIn.close()
        fileOut = open(toPath, "wt")
        fileOut.write(data)
        fileOut.close()



frmPath = "./generator/genericGenerator/" + emptyParent
toPath = basePath + moduleName

if not os.path.isdir(basePath):
    os.mkdir(basePath)
    print("Generating path for modules...")

if os.path.isdir(basePath + moduleName):
    print("Directory for " + moduleName + " already exists...")
else:
    os.mkdir(toPath)
    makeAndUpdateFiles(frmPath, toPath)
    print(moduleName + " generation complete...")