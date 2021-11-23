# This is meant to be run with Python 3.9.
#
# This should be invoked with:
#
# python fix_file_bus.py <CSV file path> <base filesystem path> <output CSV file path> [<encoding>]
#
# If <encoding> is not specified it will default to 'utf-8'.

import sys
import csv
import binascii
import os
import os.path

# The RI_CRIT_ATTACH directory name; change if a different directory is to be
# used.
CRIT_ATTACH_DIR = 'RI_CRIT_ATTACH'

# Copy a file with an old Business Unit and old filename to a new Business Unit
# and a new filename, outputting a row, to be written to the output CSV file
def copy_file(old_bu, new_bu, old_filename, new_filename, base_path):
    old_path = os.path.join(base_path, old_bu, CRIT_ATTACH_DIR, old_filename)
    new_path = os.path.join(base_path, new_bu, CRIT_ATTACH_DIR, new_filename)
    if os.path.exists(old_path):
        if not os.path.exists(new_path):
            dir_path = os.path.join(base_path, new_bu, CRIT_ATTACH_DIR)
            if not os.path.exists(dir_path):
                os.makedirs(dir_path)
            try:
                with open(old_path, 'rb') as old_file:
                    data = old_file.read()
                    try:
                        with open(new_path, 'wb') as new_file:
                            new_file.write(data)
                            new_file.close()
                    except:
                        print('%s: unable to write: %s' % \
                              (new_path, sys.exc_info()))
                    old_file.close()
                    crc = '%08x' % (binascii.crc32(data) & 0xFFFFFFFF)
                    return [old_bu, new_bu, old_filename, new_filename, crc]
            except:
                print('%s: unable to read: %s' % (old_path, sys.exc_info()))
                return None
        else:
            print('%s: file already exists' % new_path)
            with open(old_path, 'rb') as old_file:
                data = old_file.read()
                old_file.close()
                crc = '%08x' % (binascii.crc32(data) & 0xFFFFFFFF)
                return [old_bu, new_bu, old_filename, new_filename, crc]
    else:
        print('%s: file does not exist' % old_path)
        return None

# Test whether two files are identical
def test_identical(path0, path1):
    if os.path.exists(path0) and os.path.exists(path1):
        return os.path.samefile(path0, path1)
    else:
        return False

# The main body of the script
def main():
    argv = sys.argv[:]
    if len(argv) == 4:
        argv.append('utf-8')
    if len(argv) == 5:
        if not test_identical(argv[1], argv[3]):
            with open(argv[1], 'r', newline='', encoding=argv[4]) as csv_in_file:
                with open(argv[3], 'w', newline='', encoding=argv[4]) as csv_out_file:
                    first_row = True
                    csv_reader = csv.reader(csv_in_file)
                    csv_writer = csv.writer(csv_out_file)
                    csv_writer.writerow(['oldBu', 'newBu', 'OLD_FILENAME', \
                                         'NEW_FILENAME', 'CRC32'])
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
                            row = copy_file(row[0], row[1], row[2], row[3], \
                                            argv[2])
                            if row:
                                csv_writer.writerow(row)
                    csv_out_file.close()      
                    csv_in_file.close()
        else:
            sys.exit('Input CSV file cannot be the same as output CSV file')
    else:
        sys.exit('Usage: python %s <csv-file-path> <base-path> <output-csv-file-path> [<encoding>]' % argv[0])

# The script's entry point
if __name__ == '__main__':
    main()
