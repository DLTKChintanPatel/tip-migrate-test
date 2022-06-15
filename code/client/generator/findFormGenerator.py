import os
import shutil
import re
import sys



def getModuleName(name):
    return name[0].capitalize() + name[1:]

def getComponentSelector(name):
    return "tip-" + re.sub(r"(\w)([A-Z])", r"\1-\2", name).lower()

def getTitle(name):
    return re.sub(r"(\w)([A-Z])", r"\1 \2", getModuleName(name))



findFormName = sys.argv[1]
emptyFindForm = "tempEmptyFindForm"
basePath = "./src/sm_client/app/components/common/findFormAngular/"
files = [".component.ts", ".html", ".module.ts"]


if os.path.isdir(basePath + findFormName):
    print("Directory for " + findFormName + " already exists!!!")
else:
    os.mkdir(basePath + findFormName) 

    for file in files:
        frmPath = "./generator/" + emptyFindForm + "/" + emptyFindForm + file;
        toPath = basePath + findFormName + "/" + findFormName + file;

        shutil.copyfile(frmPath, toPath)

        fileIn = open(toPath, "rt")
        data = fileIn.read()
        data = data.replace(emptyFindForm, findFormName)
        data = data.replace(getModuleName(emptyFindForm), getModuleName(findFormName))
        data = data.replace(getComponentSelector(emptyFindForm), getComponentSelector(findFormName))
        data = data.replace(getTitle(emptyFindForm), getTitle(findFormName))
        fileIn.close()
        fileOut = open(toPath, "wt")
        fileOut.write(data)
        fileOut.close()

    print(findFormName + " Generation Complete!!!")


