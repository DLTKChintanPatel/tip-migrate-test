import sys
import os
import os.path
import subprocess
import re
import random

PMD_PATH = 'C:\\pmd-bin-6.3.0\\bin\\pmd.bat'
PMD_RULESET = 'rulesets/java/basic.xml,rulesets/java/imports.xml,rulesets/java/unusedcode.xml'

changeRegex = re.compile('^.M\\ (.*\\.java)$')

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

def findFiles(initPaths, force):
    changedPaths = []
    if not force:
        changedPaths = getChangedFiles()
    paths = []
    dirPaths = []
    for path in initPaths:
        if os.path.isfile(path):
            root, ext = os.path.splitext(path)
            if ext == '.java':
                paths.append(path)
        else:
            dirPaths.append(path)
    def visit(arg, dirname, names):
        for name in names:
            path = os.path.normpath(os.path.join(dirname, name))
            root, ext = os.path.splitext(path)
            if ext == '.java' and (force or path in changedPaths):
                paths.append(path)
    for path in dirPaths:
        os.path.walk(path, visit, None)
    return paths

def lintFiles(paths):
    passPaths = []
    failPaths = []
    for path in paths:
        sys.stdout.write('Linting %s...\n' % path)
        args = [PMD_PATH, '-d', path, '-f', 'text', '-R', PMD_RULESET]
        exitCode = subprocess.call(args, stdin=None, stdout=sys.stdout,
                                   stderr=sys.stderr, shell=False)
        if exitCode == 0:
            passPaths.append(path)
        elif exitCode == 4:
            failPaths.append(path)
        else:
            sys.stderr.write("pmd failed!")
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
    force = False
    args = sys.argv[1:]
    if len(args) > 0:
        if args[0] == '-f' or args[0] == '--force':
            force = True
            args = args[1:]
    if len(args) == 0:
        args = ['.']
    passPaths, failPaths = lintFiles(findFiles(args, force))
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