import argparse
import datetime
import os
from string import ascii_letters

def validate_date(date_str):
    try:
        return datetime.datetime.strptime(date_str, "%m/%d/%Y")
    except ValueError:
        raise argparse.ArgumentTypeError("Invalid date format. Use MM/DD/YYYY")

def generate_filename(db_prefix, date_obj, letter):
    return "%s%s%s.sql" % (
        db_prefix,
        date_obj.strftime('%y%m%d'),
        letter.lower()
    )

def main():
    parser = argparse.ArgumentParser(description="Generate database migration scripts for both Oracle and SQLServer")
    
    # Required arguments
    parser.add_argument("-l", "--letter", required=True,
                      help="Suffix letter (a-z)", metavar="LETTER")
    
    # Optional arguments
    parser.add_argument("--date", type=validate_date, default=datetime.datetime.now(),
                      help="Modification date (MM/DD/YYYY)")
    parser.add_argument("--version", required=True, help="Script version")
    parser.add_argument("--mods-by", default="Enosis", help="Modifier name")
    parser.add_argument("--issue", required=True, help="Issue number(s)")
    parser.add_argument("--desc", required=True, help="Change description")

    args = parser.parse_args()

    # Validate inputs
    if len(args.letter) != 1 or args.letter.lower() not in ascii_letters:
        raise ValueError("Letter must be a single alphabetic character")

    # Create output directories
    oracle_dir = os.path.join("Update", "oracle")
    sqlserver_dir = os.path.join("Update", "sqlserver")
    try:
        os.makedirs(oracle_dir)
    except OSError:
        pass
    try:
        os.makedirs(sqlserver_dir)
    except OSError:
        pass

    # Generate both filenames
    filenames = {
        "oracle": generate_filename("o", args.date, args.letter),
        "sqlserver": generate_filename("m", args.date, args.letter)
    }

    # Common template parts
    header_template = """/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-{year}
    mods by: {mods_by}
       date: {date}
   versions: {version}
      issue: {issue}
       desc: {desc}
*/

""".format(
        year=args.date.year,
        mods_by=args.mods_by,
        date=args.date.strftime("%m/%d/%Y"),
        version=args.version,
        issue=args.issue,
        desc=args.desc
    )

    # Generate scripts for both databases
    for db_type in ["oracle", "sqlserver"]:
        if db_type == "sqlserver":
            script = header_template + """DECLARE @filename varchar(10)
DECLARE @res int
SELECT @filename = '{filename}'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '{version}';
IF @res = 1
    BEGIN
        PRINT 'skipped ' + @filename 
        RETURN
    END
ELSE
BEGIN
    PRINT 'execute ' + @filename
    -- ----------------------------------------------------------------------
    --            SQL STATEMENTS HERE
    -- ----------------------------------------------------------------------
    
    
    
    -- ----------------------------------------------------------------------
    EXECUTE update_end_step @p_update_filename = @filename;
END;
GO""".format(
                filename=filenames[db_type][:-4],
                version=args.version
            )
        else:  # Oracle
            script = header_template + """DECLARE 
    filename varchar(10);
    res NUMBER;
BEGIN
    filename := '{filename}';
    res := update_begin_step(filename, '{version}');
    IF res = 1 THEN
        dbms_output.put_line(concat('skipped ', filename));
        RETURN;
    ELSE
        dbms_output.put_line(concat('execute ', filename));
        -- ----------------------------------------------------------------------
        --            SQL STATEMENTS HERE
        -- ----------------------------------------------------------------------
        
        
        
        -- ----------------------------------------------------------------------
        update_end_step(filename);
        COMMIT;
    END IF;
END;
/
EXIT;""".format(
                filename=filenames[db_type][:-4],
                version=args.version
            )

        # Write to file
        output_path = os.path.join("Update", db_type, filenames[db_type])
        with open(output_path, "w") as f:
            f.write(script)

    print "Scripts generated successfully:"
    print "  Oracle: %s" % os.path.join(oracle_dir, filenames['oracle'])
    print "  SQL Server: %s" % os.path.join(sqlserver_dir, filenames['sqlserver'])

if __name__ == "__main__":
    main()