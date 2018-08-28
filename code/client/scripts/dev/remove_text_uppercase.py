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

textUppercaseRegex = re.compile(r'^(.*)text-uppercase\s*(.*?)"(.*?)>(.*)$')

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
    endOfFile = False
    while not endOfFile:
        line = theFile.readline()
        if line != "":
            stillMatching = True
            while stillMatching:
                match = textUppercaseRegex.match(line)
                if match:
                    store.write(match.group(1))
                    if match.group(2) != '':
                        store.write(' ')
                    store.write(match.group(2))
                    store.write('"')
                    store.write(match.group(3))
                    store.write(' capitalize="true">')
                    line = match.group(4)
                    updateCount += 1
                else:
                    store.write(line.rstrip('\n'))
                    stillMatching = False
            store.write('\n')
        else:
            endOfFile = True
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