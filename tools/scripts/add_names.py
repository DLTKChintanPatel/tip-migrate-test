import sys
import os
import os.path
import re
import cStringIO

def findFiles(initPaths):
    paths = []
    dirPaths = []
    for path in initPaths:
        if os.path.isfile(path):
            root, ext = os.path.splitext(path)
            if ext == '.html':
                paths.append(path)
        else:
            dirPaths.append(path)
    def visit(arg, dirname, names):
        for name in names:
            path = os.path.join(dirname, name)
            root, ext = os.path.splitext(path)
            if ext == '.html':
                paths.append(path)
    for path in dirPaths:
        os.path.walk(path, visit, None)
    return paths

tagRegex = re.compile(r'^(.*?)(</|<)(.*?)(>|/>)(.*)$', re.DOTALL)
nameRegex = re.compile(r'(\s*?)(\S*)(\s*.*)$', re.DOTALL)
attrRegex = re.compile(r'^(\s*?)(\S*?)(\s*=\s*)("(.*?)"|\'(.*?)\'|(\S*))(.*)$', re.DOTALL)

def getAttrValue(attrMatch):
    if attrMatch != None:
        # sys.stdout.write('attribute data: %s\n' % attrMatch.group(4))
        if attrMatch.group(5) != None:
            return attrMatch.group(5)
        elif attrMatch.group(6) != None:
            return attrMatch.group(6)
        elif attrMatch.group(7) != None:
            return attrMatch.group(7)
    else:
        return None

def lowerIfNotNone(x):
    if x != None:
        return x
    else:
        return None

def changeFile(path, makeChanges, storePath):
    if storePath != None:
        storePath = os.path.normpath(storePath)
    theFile = None
    try:
        if makeChanges:
            theFile = open(path, 'r+')
        else:
            theFile = open(path, 'r')
    except IOError as err:
        sys.stderr.write('%s: %s: unable to open\n' % (path, err))
        return
    store = cStringIO.StringIO()
    updateCount = 0
    data = theFile.read()
    tagMatch = tagRegex.match(data)
    while tagMatch:
        tagValue = None
        typeValue = None
        idValue = None
        nameValue = None
        autocompleteValue = None
        store.write(tagMatch.group(1))
        store.write(tagMatch.group(2))
        # sys.stdout.write('tag: %s\n' % tagMatch.group(3))
        nameMatch = nameRegex.match(tagMatch.group(3))
        if nameMatch:
            store.write(nameMatch.group(1))
            store.write(nameMatch.group(2))
            tagValue = lowerIfNotNone(nameMatch.group(2))
            # sys.stdout.write('tagValue: %s\n' % tagValue)
            attrData = nameMatch.group(3)
            attrMatch = attrRegex.match(attrData)
            while attrMatch:
                # sys.stdout.write('attrValue: %s\n' % attrMatch.group(2))
                if tagValue == 'input':
                    if lowerIfNotNone(attrMatch.group(2)) == 'type':
                        typeValue = lowerIfNotNone(getAttrValue(attrMatch))
                        # sys.stdout.write('typeValue: %s\n' % typeValue)
                    elif lowerIfNotNone(attrMatch.group(2)) == 'id':
                        idValue = lowerIfNotNone(getAttrValue(attrMatch))
                        # sys.stdout.write('idValue: %s\n' % idValue)
                    elif lowerIfNotNone(attrMatch.group(2)) == 'name':
                        nameValue = lowerIfNotNone(getAttrValue(attrMatch))
                        # sys.stdout.write('nameValue: %s\n' % nameValue)
                    elif lowerIfNotNone(attrMatch.group(2)) == 'autocomplete':
                        autocompleteValue = lowerIfNotNone(getAttrValue(attrMatch))
                        # sys.stdout.write('autocompleteValue: %s\n' % autocompleteValue)
                store.write(attrMatch.group(1))
                store.write(attrMatch.group(2))
                store.write(attrMatch.group(3))
                store.write(attrMatch.group(4))
                attrData = attrMatch.group(8)
                # sys.stdout.write('attrData: %s\n' % attrData)
                attrMatch = attrRegex.match(attrData)
            store.write(attrData)
        else:
            store.write(tagMatch.group(3))
        if tagValue == 'input' and typeValue == 'text' and nameValue == None:
            if idValue != None:
                store.write(' %s="%s"' % ('name', idValue))
            else:
                store.write(' %s="%s"' % ('name', 'none'))
            updateCount += 1
        if tagValue == 'input' and typeValue == 'text' and autocompleteValue == None:
            store.write(' %s="%s"' % ('autocomplete', 'off'))
            updateCount += 1
        store.write(tagMatch.group(4))
        data = tagMatch.group(5)
        tagMatch = tagRegex.match(data)
    store.write(data)
    if updateCount > 0:
        if makeChanges:
            theFile.seek(0, os.SEEK_SET)
            theFile.write(store.getvalue())
            theFile.truncate()
            sys.stdout.write('Updated %s\n' % path)
        elif storePath != None:
            try:
                dirPath = os.path.dirname(storePath)
                if not os.path.exists(dirPath):
                    os.makedirs(os.path.dirname(storePath))
                storeFile = open(storePath, 'w')
                storeFile.write(store.getvalue())
                sys.stdout.write('Updated a copy of %s as %s\n' % (path, storePath))
            except IOError as err:
                sys.stderr.write('%s: %s: unable to open\n' % (storePath, err))
                theFile.close()
                return
    store.close()
    theFile.close()

def main():
    args = sys.argv[1:]
    makeChanges = False
    if len(args) > 0:
        if args[0] == '--make-changes':
            makeChanges = True
            args = args[1:]
    storePath = None
    if not makeChanges:
        if len(args) > 0:
            storePath = args[0]
            args = args[1:]
        else:
            sys.stderr.write('Missing save path argument\n')
            sys.exit(1)
    paths = findFiles(args)
    for path in paths:
        if storePath != None:
            changeFile(path, makeChanges, os.path.join(storePath, path))
        else:
            changeFile(path, makeChanges, None)

if __name__ == '__main__':
    main()