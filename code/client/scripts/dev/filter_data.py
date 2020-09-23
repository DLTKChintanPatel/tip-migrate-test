import sys
import re
import binascii

def process(header, remainder, matches, output):
    crc = binascii.crc32(remainder)
    if not matches.has_key(crc):
        matches[crc] = crc
        output.write(header)
        output.write(remainder)

def filter(regex, input, output):
    expr = re.compile('^(%s)(.*)$' % regex, re.DOTALL)
    matches = {}
    line = input.readline()
    header = ''
    remainder = ''
    while line != '':
        match = expr.match(line)
        if match:
            if match.group(1) != '':
                process(header, remainder, matches, output)
                header = match.group(1)
                remainder = match.group(2)
            else:
                remainder = remainder + match.group(2)
        else:
            remainder = remainder + line
        line = input.readline()
    process(header, remainder, matches, output)

def usage():
    sys.stderr.write("Usage: python %s <regex> <original> [<output>]\n" % sys.argv[0])
    sys.exit(1)

def main():
    args = sys.argv[1:]
    if len(args) == 1:
        filter(args[0], sys.stdin, sys.stdout)
    elif len(args) == 2:
        input = open(args[1], 'r')
        filter(args[0], input, sys.stdout)
    elif len(args) == 3:
        input = open(args[1], 'r')
        output = open(args[2], 'w')
        filter(args[0], input, output)
    else:
        usage()

if __name__ == '__main__':
    main()