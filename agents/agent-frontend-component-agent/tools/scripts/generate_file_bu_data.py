# This is meant to be run with Python 3.9.
#
# This should be invoked with:
#
# python fix_file_bus.py <CSV file path> <base filesystem path> [<encoding>]
#
# If <encoding> is not specified it will default to 'utf-8'.

import sys
import csv
import binascii
import random
import os
import os.path

# The RI_CRIT_ATTACH directory name; change if a different directory is to be
# used.
CRIT_ATTACH_DIR = 'RI_CRIT_ATTACH'

# Create a new file at the specified path
def create_file(old_bu, old_filename, base_path):
    old_path = os.path.join(base_path, old_bu, CRIT_ATTACH_DIR, old_filename)
    if not os.path.exists(old_path):
        old_dir_path = os.path.join(base_path, old_bu, CRIT_ATTACH_DIR)
        if not os.path.exists(old_dir_path):
            os.makedirs(old_dir_path)
        with open(old_path, 'wb') as old_file:
            count = random.randint(8, 256)
            random_bytes = random.randbytes(count)
            old_file.write(random_bytes)
            old_file.close()
    else:
        print('%s: file already exists' % old_path)

# The main body of the script
def main():
    argv = sys.argv[:]
    if len(argv) == 3:
        argv.append('utf-8')
    if len(argv) == 4:
        with open(argv[1], newline='', encoding=argv[3]) as csv_in_file:
            first_row = True
            csv_reader = csv.reader(csv_in_file)
            for row in csv_reader:
                skip_row = False
                if first_row:
                    if len(row) == 4 or len(row) == 5:
                        skip_row = \
                            row[1] == 'newBu' and \
                            row[2] == 'OLD_FILENAME' and \
                            row[3] == 'NEW_FILENAME'
                    first_row = False
                if not skip_row:
                    create_file(row[0], row[2], argv[2])
    else:
        sys.exit('Usage: python %s <csv-file-path> <base-path> [<encoding>]' % argv[0])

# The script's entry point
if __name__ == '__main__':
    main()
