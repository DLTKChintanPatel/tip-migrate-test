import os
import shutil
import re
import sys


def getModuleName(name):
    return name[0].capitalize() + name[1:]

def getComponentSelector(name):
    return re.sub(r"(\w)([A-Z])", r"\1-\2", name).lower()

def getTitle(name):
    return re.sub(r"(\w)([A-Z])", r"\1 \2", getModuleName(name))

def getClassArg():
    className = ""
    for value in sys.argv:
        if (value.startswith("relation-class=")):
            className = value[15:]

    return className

def getParentDomainArg():
    parentDomain = ""
    for value in sys.argv:
        if (value.startswith("parent-domain=")):
            parentDomain = value[14:]
    return parentDomain

def getParentServiceArg():
    parentService = ""
    for value in sys.argv:
        if (value.startswith("parent-service=")):
            parentService = value[15:]
    return parentService

def getDataClassArg():
    dataClass = ""
    for value in sys.argv:
        if (value.startswith("data-class=")):
            dataClass = value[11:]
    return dataClass

def getClearPreview():
    clearPreview = False
    for value in sys.argv:
        if (value.startswith("clear-preview")):
            clearPreview = True
    return clearPreview

relationTabName = getClassArg()
emptyRelationTab = "tempEmptyRelation"
parentDomainName = getParentDomainArg()
emptyParentDomain = "tempEmptyParentDomain"
parentServiceName = getParentServiceArg()
emptyParentService = "tempEmptyParentService"
dataClass = getDataClassArg()
clearPreview = getClearPreview()
emptyDataClass = "tempEmptyDataClass"
basePath = "./generator/relationTabGenerator/preview/"
files = [".component.ts", ".html", ".module.ts", ".service.ts", ".state.ts"]

if relationTabName == "" and clearPreview:
    if os.path.isdir(basePath):
        shutil.rmtree(basePath)
        print("The preview directory is removed!")
    os.mkdir(basePath)
    print("A clean preview directory is added!")
elif relationTabName == "":
    print("The relation-class parameter is empty!")
elif os.path.isdir(basePath + relationTabName):
    print("Directory for " + relationTabName + " already exists!!!")
else:
    if clearPreview and os.path.isdir(basePath):
        shutil.rmtree(basePath)
        print("The preview directory is removed!")

    if not os.path.isdir(basePath):
        os.mkdir(basePath)
        print("A clean preview directory is added!")
        
    os.mkdir(basePath + relationTabName) 

    for file in files:
        frmPath = "./generator/relationTabGenerator/" + emptyRelationTab + "/" + emptyRelationTab + file
        toPath = basePath + relationTabName + "/" + relationTabName + file

        shutil.copyfile(frmPath, toPath)

        fileIn = open(toPath, "rt")
        data = fileIn.read()
        data = data.replace(emptyRelationTab, relationTabName)
        data = data.replace(getModuleName(emptyRelationTab), getModuleName(relationTabName))
        data = data.replace(getComponentSelector(emptyRelationTab), getComponentSelector(relationTabName))
        data = data.replace(getTitle(emptyRelationTab), getTitle(relationTabName))
        
        if (parentDomainName != ""):
            data = data.replace(getModuleName(emptyParentDomain), getModuleName(parentDomainName))
            data = data.replace(getTitle(emptyParentDomain), getTitle(parentDomainName))

        if (parentServiceName != ""):
            data = data.replace(getModuleName(emptyParentService), getModuleName(parentServiceName))
            data = data.replace(getTitle(emptyParentService), getTitle(parentServiceName))
        
        if (dataClass != ""):
            data = data.replace(getModuleName(emptyDataClass), getModuleName(dataClass))
            data = data.replace(getTitle(emptyDataClass), getTitle(dataClass))
        
        fileIn.close()
        fileOut = open(toPath, "wt")
        fileOut.write(data)
        fileOut.close()

    print(relationTabName + " Generation Complete!!!")


