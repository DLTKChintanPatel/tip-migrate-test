import sys
import os.path
import subprocess
import re
import random
import glob

ESLINT_PATH = '.\\node_modules\\.bin\\eslint.cmd'
ESLINTRC_PATH = '.\\.eslintrc.json'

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
            root, ext = os.path.splitext(path)
            if ext == '.js':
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
    paths = findFiles(sys.argv[1:])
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