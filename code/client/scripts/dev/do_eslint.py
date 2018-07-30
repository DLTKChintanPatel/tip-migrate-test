# do_eslint.py 1.0.0
# 
# 1.0.0 Initial release version by Travis Bemann
#
# This is a script for running eslint against JavaScript files by directory or individually,
# which have been either mentioned individually, are modified in git, or for which
# -f/--force is specified. One note is that when -f/--force is used, eslint will be run
# against every single .fs file in the specified directory tree(s) and any that pass will be
# (re)tagged, so use it with care.
# 
# When a file passes eslint, a comment containing a tag with a random value is placed/updated
# in the file which will be recognized by a pre-commit hook that one can install to ensure
# that all of one's commits have been checked with eslint. The script will output on standard
# output a list of files that have passed and on standard error a list of files that have
# failed, and will also pass on the output of eslint for both standard output and standard
# error.
#
# It should be noted that this script has eslint check files individually; it does not have
# eslint check entire directory trees even when directories are specified as parameters to
# this script. Hence individual files pass or fail checking independent of one another,
# rather than all the files specified passing or failing together.
#
# The script is invoked from the base of the server repository with:
#
# python scripts\dev\do_eslint.py [-f|--force] FILES/DIRECTORIES
#
# Note that globs are not expanded, due to issues with Python 2.7.15's glob module on
# Windows systems.
#
# The script requires Python 2.7 to be installed and in one's PATH. There is an installer
# for Python 2.7.15 in the dependencies repository at:
#
# tools/web development/Python/python-2.7.15.amd64.msi
#
# The script requires git to be installed and in one's PATH. There is an installer at for
# git at:
#
# U:\RoadToWeb\Tools\git\Git-xxxx-64-bit.exe
#
# where XXXX is some given version. If there is more than one such file, use the one with
# the more recent version.
#
# The script requires ESLint, which is already present in the iframe repository and does
# note need to be installed by the user.
#
# The precommit hook script is the iframe repository at:
#
# scripts/dev/pre-commit
#
# It is to be installed in one's local clone of the iframe repository at:
#
# .git/hooks/pre-commit

import sys
import os
import os.path
import subprocess
import re
import random

ESLINT_PATH = '.\\node_modules\\.bin\\eslint.cmd'
ESLINTRC_PATH = '.\\.eslintrc.json'

changeRegex = re.compile(r'^(?:.M|A.|M.)\ (.*\.js)$')

def getChangedFiles():
    paths = []
    readPipe, writePipe = os.pipe()
    readFile = os.fdopen(readPipe, 'r')
    writeFile = os.fdopen(writePipe, 'w')
    process = subprocess.Popen(['git', 'status', '--porcelain'],
                               stdin=None, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    for line in process.stdout.readlines():
        match = changeRegex.match(line)
        if match != None:
            paths.append(os.path.normpath(match.group(1)))
    exitCode = process.wait()
    sys.stderr.write(process.stderr.read())
    if exitCode != 0:
        sys.stderr.write('git status failed!\n')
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
            if ext == '.js':
                paths.append(path)
        else:
            dirPaths.append(path)
    def visit(arg, dirname, names):
        for name in names:
            path = os.path.normpath(os.path.join(dirname, name))
            root, ext = os.path.splitext(path)
            if ext == '.js' and (force or path in changedPaths):
                paths.append(path)
    for path in dirPaths:
        os.path.walk(path, visit, None)
    return paths

def lintFiles(paths, fix):
    passPaths = []
    failPaths = []
    for path in paths:
        sys.stdout.write('Linting %s...\n' % path)
        if not fix:
            args = [ESLINT_PATH, '-c', ESLINTRC_PATH, path]
        else:
            args = [ESLINT_PATH, '--fix', '-c', ESLINTRC_PATH, path]
        exitCode = subprocess.call(args, stdin=None, stdout=sys.stdout,
                                   stderr=sys.stderr, shell=False)
        if exitCode == 0:
            passPaths.append(path)
        else:
            failPaths.append(path)
    return (passPaths, failPaths)

tagRegex = re.compile(r'^//.*LINT_TAG.*$')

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
    fix = False
    args = sys.argv[1:]
    while len(args) > 0:
        if len(args[0]) > 0:
            if args[0] == '-f' or args[0] == '--force':
                force = True
                args = args[1:]
            elif args[0] == '--fix':
                fix = True
                args = args[1:]
            else:
                break
        else:
            break
    if len(args) == 0:
        args = ['.']
    passPaths, failPaths = lintFiles(findFiles(args, force), fix)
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
