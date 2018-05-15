import sys
import os
import os.path
import subprocess
import re
import random
import glob

ESLINT_PATH = '.\\node_modules\\.bin\\eslint.cmd'
ESLINTRC_PATH = '.\\.eslintrc.json'

changeRegex = re.compile('^.M\\ (.*\\.js)$')

def getChangedFiles():
    paths = []
    readPipe, writePipe = os.pipe()
    readFile = os.fdopen(readPipe, 'r')
    writeFile = os.fdopen(writePipe, 'w')
    exitCode = subprocess.call(['git', 'status', '--porcelain'],
                               stdin=None, stdout=writeFile, stderr=sys.stderr)
    writeFile.close()
    if exitCode == 0:
        for line in readFile.readlines():
            match = changeRegex.match(line)
            if match != None:
                paths.append(os.path.normpath(match.group(1)))
    else:
        sys.stderr.write("git status failed!\n")
    readFile.close()
    return paths

def findFiles(initPaths):
    changedPaths = getChangedFiles()
    paths = []
    dirPaths = []
    for path in initPaths:
        if os.path.isfile(path):
            paths.append(path)
        else:
            dirPaths.append(path)
    def visit(arg, dirname, names):
        for name in names:
            path = os.path.normpath(os.path.join(dirname, name))
            root, ext = os.path.splitext(path)
            if ext == '.js' and path in changedPaths:
                paths.append(path)
    for path in dirPaths:
        os.path.walk(path, visit, None)
    return paths

def lintFiles(paths):
    passPaths = []
    failPaths = []
    for path in paths:
        sys.stdout.write('Linting %s...\n' % path)
        args = [ESLINT_PATH, '-c', ESLINTRC_PATH, path]
        exitCode = subprocess.call(args, stdin=None, stdout=sys.stdout,
                                   stderr=sys.stderr, shell=False)
        if exitCode == 0:
            passPaths.append(path)
        else:
            failPaths.append(path)
    return (passPaths, failPaths)

tagRegex = re.compile('^//.*LINT_TAG.*$')

def tagFile(path):
    lines = []
    tagFound = False
    theFile = open(path, 'r+')
    endOfFile = False
    while not endOfFile:
        line = theFile.readline()
        if line != "":
            if tagRegex.match(line) != None:
                line = '// LINT_TAG %X\n' % random.getrandbits(256)
                tagFound = True
            lines.append(line)
        else:
            endOfFile = True
    if not tagFound:
        lines.insert(0, '// LINT_TAG %X\n' % random.getrandbits(256))
    theFile.seek(0, os.SEEK_SET)
    for line in lines:
        theFile.write(line)
    theFile.truncate()
    theFile.close()

def main():
    if len(sys.argv) > 1:
        paths = findFiles(sys.argv[1:])
    else:
        paths = findFiles(['.'])
    passPaths, failPaths = lintFiles(paths)
    for path in passPaths:
        tagFile(path)
    if len(passPaths) > 0:
        sys.stdout.write('The following files passed linting:\n')
    for path in passPaths:
        sys.stdout.write('%s\n' % path)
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