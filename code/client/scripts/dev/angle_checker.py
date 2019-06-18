# angle_checker.py 1.0.0
# 
# 1.0.0 Initial release version by Travis Bemann

import sys
import os
import os.path
import subprocess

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

def lintFiles(paths):
    passPaths = []
    failPaths = []
    for path in paths:
        theFile = open(path, 'r')
        lineNo =  0
        angleCount = 0
        doubleQuoted = False
        singleQuoted = False
        commented = 0
        hasError = False
        suppressError = False
        skipUntil = None
        lines = theFile.readlines()
        for line in lines:
            lineNo += 1
            for i in xrange(0, len(line)):
                if skipUntil == None or i >= skipUntil:
                    skipUntil = None
                    if i <= len(line) - 4:
                        if line[i:i + 4] == '<!--':
                            commented += 1
                            skipUntil = i + 4
                    if i <= len(line) - 3:
                        if line[i:i + 3] == '-->':
                            if commented > 0:
                                commented -= 1
                            else:
                                hasError = True
                            skipUntil = i + 3
                    if commented == 0:
                        if not singleQuoted:
                            if line[i] == '"':
                                doubleQuoted = not doubleQuoted
                        if not doubleQuoted:
                            if line[i] == "'":
                                singleQuoted = not singleQuoted
                        if not singleQuoted and not doubleQuoted:
                            if line[i] == '<':
                                angleCount += 1
                                if angleCount >= 2:
                                    hasError = True
                            elif line[i] == '>':
                                angleCount -= 1
                                if angleCount < 0:
                                    hasError = True
            if hasError and not suppressError:
                sys.stdout.write('%s: %d: %s\n' % (path, lineNo, line))
                suppressError = True
        if not hasError:
            passPaths.append(path)
        else:
            failPaths.append(path)
    return (passPaths, failPaths)

def main():
    args = sys.argv[1:]
    if len(args) == 0:
        args = ['.']
    passPaths, failPaths = lintFiles(findFiles(args))
    if len(passPaths) > 0:
        sys.stderr.write('The following files passed linting:\n')
    for path in passPaths:
        sys.stderr.write('%s\n' % path)
    sys.stdout.flush()
    if len(failPaths) == 0:
        sys.exit(0)
    else:
        if len(passPaths) > 0:
            sys.stderr.write('\n')
        sys.stderr.write('The following files failed linting:\n')
        for path in failPaths:
            sys.stderr.write('%s\n' % path)
        sys.exit(1)

if __name__ == '__main__':
    main()
