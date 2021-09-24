# This is meant to be run with Python 3.9
#
# This should be invoked with:
#
# python fix_file_bus.py <CSV file path> <base filesystem path>

import sys
import csv
import os
import os.path

CRIT_ATTACH_DIR = 'RI_CRIT_ATTACH'

def move_file(old_bu, new_bu, old_filename, new_filename, base_path):
    old_path = os.path.join(base_path, old_bu, CRIT_ATTACH_DIR, old_filename)
    new_path = os.path.join(base_path, new_bu, CRIT_ATTACH_DIR, new_filename)
    if os.path.exists(old_path):
        if not os.path.exists(new_path):
            dir_path = os.path.join(base_path, new_bu, CRIT_ATTACH_DIR)
            if not os.path.exists(dir_path):
                os.makedirs(dir_path)
            with open(old_path, 'rb') as old_file:
                with open(new_path, 'wb') as new_file:
                    new_file.write(old_file.read())
                    new_file.close()
                old_file.close()

def main():
    if len(sys.argv) == 3:
        with open(sys.argv[1], newline='') as csv_file:
            first_row = True
            csv_reader = csv.reader(csv_file)
            for row in csv_reader:
                skip_row = False
                if first_row:
                    if len(row) == 4:
                        skipRow = \
                            row[0] == 'oldBu' and \
                            row[1] == 'newBu' and \
                            row[2] == 'OLD_FILENAME' and \
                            row[3] == 'NEW_FILENAME'
                    first_row = False
                if not skip_row:
                    move_file(row[0], row[1], row[2], row[3], sys.argv[2])
            csv_file.close()
    else:
        sys.exit('Usage: python %s <csv-file-path> <base-path>' % sys.argv[0])

if __name__ == '__main__':
    main()
