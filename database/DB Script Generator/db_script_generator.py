#!/usr/bin/env python3
"""
Database Script Generator for TIP Technologies
This utility generates database update script templates for Oracle and SQL Server databases.
"""

import os
import sys
import argparse
import datetime

# Template snippets for common database operations
ORACLE_TEMPLATES = {
    "create_table": """      BEGIN
        Execute Immediate 'CREATE TABLE YOUR_TABLE_NAME (
          ID NUMBER(10) PRIMARY KEY,
          COLUMN1 VARCHAR2(100 CHAR),
          COLUMN2 DATE,
          COLUMN3 NUMBER(10,2)
        )';
      EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;""",
    
    "add_column": """      BEGIN
        Execute Immediate 'ALTER TABLE YOUR_TABLE_NAME ADD COLUMN_NAME VARCHAR2(100 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;""",
    
    "alter_column": """      BEGIN
        Execute Immediate 'ALTER TABLE YOUR_TABLE_NAME MODIFY COLUMN_NAME VARCHAR2(200 CHAR)';
      EXCEPTION
        WHEN OTHERS THEN
          IF SQLCODE NOT IN (-01430, -00904) THEN
            RAISE;
          END IF;
      END;""",
    
    "add_index": """      BEGIN
        Execute Immediate 'CREATE INDEX IDX_YOUR_TABLE_NAME_COL ON YOUR_TABLE_NAME(COLUMN_NAME)';
      EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;""",
    
    "create_trigger": """      BEGIN
        Execute Immediate '
        CREATE OR REPLACE TRIGGER YOUR_TRIGGER_NAME
        BEFORE INSERT OR UPDATE ON YOUR_TABLE_NAME
        FOR EACH ROW
        BEGIN
          -- Trigger logic here
          :NEW.MODIFIED_DATE := SYSDATE;
        END;
        ';
      END;""",
    
    "create_sequence": """      BEGIN
        Execute Immediate 'CREATE SEQUENCE YOUR_SEQUENCE_NAME
          START WITH 1
          INCREMENT BY 1
          NOCACHE
          NOCYCLE';
      EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;""",
    
    "create_view": """      BEGIN
        Execute Immediate 'CREATE OR REPLACE VIEW YOUR_VIEW_NAME AS
          SELECT t1.column1, t1.column2, t2.column3
          FROM table1 t1
          JOIN table2 t2 ON t1.id = t2.table1_id
          WHERE t1.status = ''ACTIVE''';
      END;""",
    
    "add_constraint": """      BEGIN
        Execute Immediate 'ALTER TABLE YOUR_TABLE_NAME ADD CONSTRAINT FK_NAME
          FOREIGN KEY (COLUMN_NAME) REFERENCES PARENT_TABLE(PARENT_COLUMN)';
      EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;""",
    
    "update_data": """      -- Update existing data
      UPDATE YOUR_TABLE_NAME
      SET COLUMN_NAME = 'NEW_VALUE'
      WHERE CONDITION_COLUMN = 'CONDITION_VALUE';"""
}

SQLSERVER_TEMPLATES = {
    "create_table": """    IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[YOUR_TABLE_NAME]') AND type in (N'U'))
    BEGIN
        CREATE TABLE YOUR_TABLE_NAME (
            ID INT PRIMARY KEY,
            COLUMN1 NVARCHAR(100),
            COLUMN2 DATETIME,
            COLUMN3 DECIMAL(10,2)
        );
    END""",
    
    "add_column": """    set @ex = dbo.columnExists('YOUR_TABLE_NAME', 'COLUMN_NAME');
    if @ex = 0
    begin
        ALTER TABLE YOUR_TABLE_NAME ADD COLUMN_NAME NVARCHAR(100) NULL;
    end;""",
    
    "alter_column": """    set @ex = dbo.columnExists('YOUR_TABLE_NAME', 'COLUMN_NAME');
    if @ex > 0
    begin
        ALTER TABLE YOUR_TABLE_NAME ALTER COLUMN COLUMN_NAME NVARCHAR(200) NULL;
    end;""",
    
    "add_index": """    IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IDX_YOUR_TABLE_NAME_COL' AND object_id = OBJECT_ID('YOUR_TABLE_NAME'))
    BEGIN
        CREATE INDEX IDX_YOUR_TABLE_NAME_COL ON YOUR_TABLE_NAME(COLUMN_NAME);
    END""",
    
    "create_trigger": """    IF NOT EXISTS (SELECT * FROM sys.triggers WHERE name = 'TR_YOUR_TABLE_NAME_ACTION')
    BEGIN
        EXEC('CREATE TRIGGER TR_YOUR_TABLE_NAME_ACTION 
             ON YOUR_TABLE_NAME 
             AFTER INSERT, UPDATE 
             AS 
             BEGIN
                 -- Trigger logic here
                 UPDATE t
                 SET MODIFIED_DATE = GETDATE()
                 FROM YOUR_TABLE_NAME t
                 INNER JOIN inserted i ON t.ID = i.ID;
             END');
    END""",
    
    "create_sequence": """    IF NOT EXISTS (SELECT * FROM sys.sequences WHERE name = 'YOUR_SEQUENCE_NAME')
    BEGIN
        CREATE SEQUENCE YOUR_SEQUENCE_NAME
        START WITH 1
        INCREMENT BY 1
        NO CACHE;
    END""",
    
    "create_view": """    IF EXISTS (SELECT * FROM sys.views WHERE name = 'YOUR_VIEW_NAME')
        DROP VIEW YOUR_VIEW_NAME;
    
    EXEC('CREATE VIEW YOUR_VIEW_NAME AS
        SELECT t1.column1, t1.column2, t2.column3
        FROM table1 t1
        JOIN table2 t2 ON t1.id = t2.table1_id
        WHERE t1.status = ''ACTIVE''');""",
    
    "add_constraint": """    IF NOT EXISTS (SELECT * FROM sys.foreign_keys WHERE name = 'FK_NAME')
    BEGIN
        ALTER TABLE YOUR_TABLE_NAME ADD CONSTRAINT FK_NAME
        FOREIGN KEY (COLUMN_NAME) REFERENCES PARENT_TABLE(PARENT_COLUMN);
    END""",
    
    "update_data": """    -- Update existing data
    UPDATE YOUR_TABLE_NAME
    SET COLUMN_NAME = 'NEW_VALUE'
    WHERE CONDITION_COLUMN = 'CONDITION_VALUE';"""
}

def generate_oracle_script(file_path, issue_num, description, version, author_name, operation=None):
    """Generate an Oracle update script template."""
    
    # Get operation template if provided
    operation_template = ""
    if operation and operation in ORACLE_TEMPLATES:
        operation_template = ORACLE_TEMPLATES[operation]
    
    script_content = f"""/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-{datetime.datetime.now().year}
    mods by: {author_name}
       date: {datetime.datetime.now().strftime('%m/%d/%Y')}
   versions: {version}
      issue: {issue_num}
       desc: {description}
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := '{os.path.basename(file_path).split(".")[0]}';
  res := update_begin_step(filename, '{version}');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

{operation_template if operation_template else "      -- Add your Oracle SQL statements here"}

      -- ----------------------------------------------------------------------
      -- This EXECUTE MUST be here to prevent this batch from running again
      -- ----------------------------------------------------------------------
      update_end_step(filename);
      commit;
      
    end;
  End If;    
END;
/
Exit;"""
    
    with open(file_path, 'w') as f:
        f.write(script_content)
    print(f"Generated Oracle script: {file_path}")

def generate_sqlserver_script(file_path, issue_num, description, version, author_name, operation=None):
    """Generate a SQL Server update script template."""
    
    # Get operation template if provided
    operation_template = ""
    if operation and operation in SQLSERVER_TEMPLATES:
        operation_template = SQLSERVER_TEMPLATES[operation]
    
    script_content = f"""/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-{datetime.datetime.now().year}
    mods by: {author_name}
       date: {datetime.datetime.now().strftime('%m/%d/%Y')}
   versions: {version}
      issue: {issue_num}
       desc: {description}
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = '{os.path.basename(file_path).split(".")[0]}'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '{version}';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
    PRINT 'execute ' + @filename
    -- ----------------------------------------------------------------------
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------
    
{operation_template if operation_template else "    -- Add your SQL Server statements here"}
    
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go"""
    
    with open(file_path, 'w') as f:
        f.write(script_content)
    print(f"Generated SQL Server script: {file_path}")

def generate_filename(db_type, letter):
    """Generate a filename based on the current date and database type."""
    today = datetime.datetime.now()
    prefix = 'o' if db_type.lower() == 'oracle' else 'm'
    date_part = today.strftime('%y%m%d')
    
    # Use the provided letter suffix instead of generating one
    suffix = letter
    
    # Get directory path
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    
    if db_type.lower() == 'oracle':
        script_dir = os.path.join(base_dir,'Update', 'oracle')
    else:
        script_dir = os.path.join(base_dir,'Update', 'sqlserver')
    
    # Check if directory exists
    if not os.path.exists(script_dir):
        os.makedirs(script_dir, exist_ok=True)
    
    filename = f"{prefix}{date_part}{suffix}.sql"
    filepath = os.path.join(script_dir, filename)
    
    return filepath

def list_operations():
    """Print a list of available operations with descriptions."""
    operations = {
        "create_table": "Create a new database table",
        "add_column": "Add a column to an existing table",
        "alter_column": "Modify an existing column's properties",
        "add_index": "Create an index on table column(s)",
        "create_trigger": "Create a database trigger",
        "create_sequence": "Create a sequence for generating unique IDs",
        "create_view": "Create a database view",
        "add_constraint": "Add a constraint (PK, FK, CHECK, etc.)",
        "update_data": "Update existing data in a table"
    }
    
    print("\nAvailable Operations:")
    print("---------------------")
    for op, desc in operations.items():
        print(f"{op:20} - {desc}")
    print()

def main():
    parser = argparse.ArgumentParser(description='Generate database update script templates for Oracle and SQL Server.')
    
    parser.add_argument('--type', choices=['oracle', 'sqlserver', 'both'], default='both',
                        help='Type of database script to generate (oracle, sqlserver, or both)')
    
    parser.add_argument('--issue', default='',
                        help='Issue or ticket number (e.g., TQ-1234)')
    
    parser.add_argument('--description', default='',
                        help='Brief description of the database changes')
    
    parser.add_argument('--version', default='10.19.x',
                        help='Version number (default: 10.19.x)')
    
    parser.add_argument('--author', default='TIP Technologies',
                        help='Author name (default: TIP Technologies)')
    
    parser.add_argument('--operation', choices=list(ORACLE_TEMPLATES.keys()),
                        help='Type of database operation to include template for')
    
    parser.add_argument('--letter', default='a',
                        help='Letter suffix for the filename (default: a)')
    
    parser.add_argument('--list-operations', action='store_true',
                        help='List all available operations')
    
    args = parser.parse_args()
    
    if args.list_operations:
        list_operations()
        return
    
    if args.type in ['oracle', 'both']:
        oracle_file = generate_filename('oracle', args.letter)
        generate_oracle_script(oracle_file, args.issue, args.description, args.version, args.author, args.operation)
    
    if args.type in ['sqlserver', 'both']:
        sqlserver_file = generate_filename('sqlserver', args.letter)
        generate_sqlserver_script(sqlserver_file, args.issue, args.description, args.version, args.author, args.operation)
    
    print("\nScript generation complete.")
    print("\nUsage instructions:")
    print("1. Review the generated script(s) to ensure they meet your requirements.")
    print("2. Customize the SQL statements in the designated section.")
    print("3. For Oracle, add the script to the driver_script.sql file.")
    print("4. Test thoroughly before deploying to production.")

if __name__ == "__main__":
    main()