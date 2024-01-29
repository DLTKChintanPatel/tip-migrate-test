import sys
import re
import binascii

def process(header, remainder, matches, output):
    crc = binascii.crc32(remainder)
    if not matches.has_key(crc):
        matches[crc] = crc
        output.write(header)
        output.write(remainder)

def filter(regex_start, regex_continue, regex_end, input, output):
    expr_start = re.compile('^(%s)(.*)$' % regex_start, re.DOTALL)
    expr_continue = re.compile('^(%s)(.*)$' % regex_continue, re.DOTALL)
    expr_end = re.compile('^(%s)(.*)$' % regex_end, re.DOTALL)
    matches = {}
    line = input.readline()
    header = ''
    remainder = ''
    continuing = False
    while line != '':
        match = expr_start.match(line)
        if match:
            if match.group(1) != '':
                process(header, remainder, matches, output)
                header = match.group(1)
                remainder = match.group(2)
                match = expr_continue.match(line)
                if match:
                    continuing = True
                else:
                    continuing = False
            else:
                remainder = remainder + line
        else:
            match = expr_continue.match(line)
            if match:
                remainder = remainder + line
                continuing = True
            elif continuing == True:
                match = expr_end.match(line)
                if not match:
                    process(header, remainder, matches, output)
                    match = expr_start.match(line)
                    if match:
                        header = match.group(1)
                        remainder = match.group(2)
                    else:
                        header = ''
                        remainder = line
                    continuing = False
            else:
                remainder = remainder + line
                continuing = False
        line = input.readline()
    process(header, remainder, matches, output)

def usage():
    sys.stderr.write("Usage: python %s [-r <start-regex> <continue-regex> <end-regex>] <original> [<output>]\n" % sys.argv[0])
    sys.exit(1)

def main():
    args = sys.argv[1:]
    regex_start = r'.*?\sERROR'
    regex_continue = r'\tat\s|\t...|Caused\sby'
    regex_end = r'\t'
    if args[0] == '-r':
        args = args[1:]
        regex_start = args[0]
        regex_continue = args[1]
        regex_end = args[2]
        args = args[3:]
    if len(args) == 0:
        filter(regex_start, regex_continue, regex_end, sys.stdin, sys.stdout)
    elif len(args) == 1:
        input = open(args[0], 'r')
        filter(regex_start, regex_continue, regex_end, input, sys.stdout)
    elif len(args) == 2:
        input = open(args[0], 'r')
        output = open(args[1], 'w')
        filter(regex_start, regex_continue, regex_end, input, output)
    else:
        usage()

if __name__ == '__main__':
    main()
