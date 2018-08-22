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

tagRegex = re.compile(r'^.*?(<input.*?type="text".*?>)(.*)$')
capitalizeRegex = re.compile(r'^.*capitalize="true".*$')

def searchFile(path):
    theFile = None
    try:
        theFile = open(path, 'r')
    except IOError as err:
        sys.stderr.write('%s: %s: unable to open\n' % (path, err))
        return
    lineNumber = 1
    endOfFile = False
    while not endOfFile:
        line = theFile.readline()
        if line != "":
            stillMatching = True
            current = line
            while stillMatching:
                match = tagRegex.match(current)
                if match:
                    if capitalizeRegex.match(match.group(1)) == None:
                        sys.stdout.write('%s: %d: %s' % (path, lineNumber, line))
                    current = match.group(2)
                else:
                    stillMatching = False
            lineNumber += 1
        else:
            endOfFile = True
    theFile.close()

def main():
    args = sys.argv[1:]
    paths = findFiles(args)
    for path in paths:
        searchFile(path)

if __name__ == '__main__':
    main()