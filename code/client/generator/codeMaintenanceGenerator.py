import os
import shutil
import re
import sys

moduleName = sys.argv[1]
emptyCodeMaintenance = "tempEmptyCodeMaintenance"
basePath = "./src/sm_client/app/components/codeMaintenance/"
folders = ["List", "Query", "FormView"]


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
        toPath = toDir + "/" + file.replace(emptyCodeMaintenance, moduleName)

        shutil.copyfile(frmPath, toPath)
        fileIn = open(toPath, "rt")
        data = fileIn.read()
        data = data.replace(emptyCodeMaintenance.lower(), moduleName.lower())
        data = data.replace(emptyCodeMaintenance, moduleName)
        data = data.replace(getModuleName(emptyCodeMaintenance), getModuleName(moduleName))
        data = data.replace(getComponentSelector(emptyCodeMaintenance), getComponentSelector(moduleName))
        data = data.replace(getTitle(emptyCodeMaintenance), getTitle(moduleName))
        fileIn.close()
        fileOut = open(toPath, "wt")
        fileOut.write(data)
        fileOut.close()



frmPath = "./generator/" + emptyCodeMaintenance
toPath = basePath + moduleName


if os.path.isdir(basePath + moduleName):
    print("Directory for " + moduleName + " already exists!!!")
else:
    os.mkdir(toPath)

    makeAndUpdateFiles(frmPath, toPath)

    for folder in folders:
        os.mkdir(toPath + "/" + moduleName + folder)
        makeAndUpdateFiles(frmPath + "/" + emptyCodeMaintenance + folder, toPath + "/" + moduleName + folder)


    print(moduleName + " Generation Complete!!!")


