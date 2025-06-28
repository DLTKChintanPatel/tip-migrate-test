import sys
import os
import os.path
import re
import cStringIO
import hashlib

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

regex = re.compile(r'(.*?)helpModalListener\((.*?),(.*?),.*?\)(.*)', re.DOTALL)

def changeFile(path, makeChanges, storePath):
    pathHash = hashlib.sha256(path).hexdigest()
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
    data = theFile.read()
    match = regex.match(data)
    updateCount = 0
    while match:
        before = match.group(1)
        first = match.group(2)
        second = match.group(3)
        store.write('%shelpModalListener(%s,%s, \'%s:%d\')' % (before, first, second, pathHash, updateCount))
        data = match.group(4)
        match = regex.match(data)
        updateCount += 1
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
