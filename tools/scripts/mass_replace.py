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
            paths.append(path)
        else:
            dirPaths.append(path)
    def visit(arg, dirname, names):
        for name in names:
            path = os.path.join(dirname, name)
            if os.path.isfile(path):
                paths.append(path)
    for path in dirPaths:
        os.path.walk(path, visit, None)
    return paths

def changeFile(path, makeChanges, beforeText, afterText, storePath):
    regex = re.compile(r'^(.*?)%s(.*)$' % re.escape(beforeText))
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
                match = regex.match(line)
                if match:
                    sys.stdout.write('Got match for: Group 1: %s Group 2: %s\n' % (match.group(1), match.group(2)))
                    store.write(match.group(1))
                    store.write(afterText)
                    line = match.group(2)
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
    beforeText = None
    afterText = None
    if len(args) > 1:
        beforeText = args[0]
        afterText = args[1]
        args = args[2:]
    else:
        sys.stderr.write('Missing before/after text arguments\n')
        sys.exit(1)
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
            changeFile(path, makeChanges, beforeText, afterText, os.path.join(storePath, path))
        else:
            changeFile(path, makeChanges, beforeText, afterText, None)

if __name__ == '__main__':
    main()