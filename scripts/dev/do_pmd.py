# do_pmd.py 1.0.0
# 
# 1.0.0 Initial release version by Travis Bemann
#
# This is a script for running pmd against Java files by directory or individually, which
# have been either mentioned individually, are modified in git or are unversioned, or for
# which -f/--force is specified. One note is that when -f/--force is used, pmd will be run
# against every single .java file in the specified directory tree(s) and any that pass will
# be (re)tagged, so use it with care.
# 
# When a file passes pmd, a comment containing a tag with a random value is placed/updated
# in the file which will be recognized by a pre-commit hook that one can install to ensure
# that all of one's commits have been checked with pmd. The script will output on standard
# output a list of files that have passed and on standard error a list of files that have
# failed, and will also pass on the output of pmd for both standard output and standard
# error.
#
# It should be noted that this script has pmd check files individually; it does not have
# pmd check entire directory trees even when directories are specified as parameters to
# this script. Hence individual files pass or fail checking independent of one another,
# rather than all the files specified passing or failing together.
#
# The script is invoked from the base of the server repository with:
#
# python scripts\dev\do_pmd.py [-f|--force] FILES/DIRECTORIES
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
# The script requires PMD 6.3.0 to be installed at the root of one's C:\ directory. There
# is a .zip file in the dependencies repository that should be unpacked into one's C:\
# directory at:
# 
# tools/web development/PMD/pmd-bin-6.3.0.zip 
#
# The precommit hook script is the server repository at:
#
# scripts/dev/pre-commit
#
# It is to be installed in one's local clone of the server repository at:
#
# .git/hooks/pre-commit
#
# Note that one can ignore a warning for a line by placing //NOPMD at the end of the line
# in question.

import sys
import os
import os.path
import subprocess
import re
import random

script = os.path.dirname(sys.argv[0])
fscript = os.path.abspath(script)

PMD_PATH = 'C:\\pmd-bin-6.3.0\\bin\\pmd.bat'
PMD_RULESET = fscript + '\\tiprules.xml'

changeRegex = re.compile(r'^(?:.M|A.|M.|\?\?)\ (.*\.java|.*/)$')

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

def checkChangedFiles(path, changedPaths):
    path = os.path.normpath(path)
    for changedPath in changedPaths:
        if path == changedPath:
            return True
        elif os.path.isdir(changedPath):
            changedPath = os.path.join(changedPath, '')
            if os.path.commonprefix([path, changedPath]) == changedPath:
                return True
    return False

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
            if ext == '.java' and (force or checkChangedFiles(path, changedPaths)):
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
