# Database Script Generator

This utility helps you generate SQL scripts for database updates in both Oracle and SQL Server formats, following TIP Technologies' standard script structure.

## Features

- Automatically generates script files with proper naming conventions:
  - Oracle: `o[YYMMDD][letter].sql` (e.g., o240501a.sql)
  - SQL Server: `m[YYMMDD][letter].sql` (e.g., m240501a.sql)
- Includes standard header with copyright, author, version, issue tracking, and description
- Creates boilerplate code with proper error handling and script tracking
- Provides templates for common database operations
- Allows you to specify a custom letter suffix for filenames

## Usage

```bash
python db_script_generator.py
```

### Command Line Arguments

| Argument | Description | Required | Default |
|----------|-------------|----------|---------|
| `--type` | Type of script to generate (`oracle`, `sqlserver`, or `both`) | No | `both` |
| `--issue` | Issue or ticket number (e.g., TQ-1234) | No | Empty string |
| `--description` | Brief description of the database changes | No | Empty string |
| `--version` | Version number | No | 10.19.x |
| `--author` | Name of the script author | No | TIP Technologies |
| `--operation` | Type of database operation to include template for | No | N/A |
| `--letter` | Letter suffix for the filename | No | a |
| `--list-operations` | List all available operations | No | N/A |

### Supported Operations

To see a list of all supported operations:

```bash
python db_script_generator.py --list-operations
```

Available operations include:
- `create_table` - Create a new database table
- `add_column` - Add a column to an existing table
- `alter_column` - Modify an existing column's properties
- `add_index` - Create an index on table column(s)
- `create_trigger` - Create a database trigger
- `create_sequence` - Create a sequence for generating unique IDs
- `create_view` - Create a database view
- `add_constraint` - Add a constraint (PK, FK, CHECK, etc.)
- `update_data` - Update existing data in a table

### Examples

Generate scripts with default letter 'a' suffix:
```bash
python db_script_generator.py --issue "TQ-1234" --description "Add last login date to user table"
```

Generate scripts with custom letter suffix:
```bash
python db_script_generator.py --issue "TQ-1234" --description "Add last login date to user table" --letter "b"
```

Generate Oracle script with a template for creating an index and custom letter:
```bash
python db_script_generator.py --type oracle --issue "TQ-1234" --description "Optimize query performance" --operation add_index --letter "aa"
```

## Using the Batch File Helper

For Windows users, a batch file is provided for easier execution:

```
generate_db_script.bat [oracle|sqlserver|both] ["ISSUE-NUMBER"] ["DESCRIPTION"] ["VERSION"] ["AUTHOR"] ["OPERATION"] ["LETTER"]
```

To list available operations:
```
generate_db_script.bat --list-operations
```

Examples:
```
generate_db_script.bat both "TQ-1234" "Add new column to customer table"
generate_db_script.bat oracle "TQ-2345" "Fix index performance" "10.19.x" "John Doe" "" "c"
generate_db_script.bat both "TQ-3456" "Add audit column" "10.19.x" "Jane Smith" "add_column" "b"
```

## Script Structure

The generated scripts follow a standard structure:

1. Header comment with metadata (copyright, author, date, version, issue, description)
2. Script execution tracking using the SQL_UPDATE table
3. Error handling for common database operations
4. Template for your selected operation or placeholder for custom SQL statements
5. Script completion tracking

## After Generating a Script

1. Modify the placeholders in the template (e.g., replace "YOUR_TABLE_NAME" with your actual table name)
2. Add any additional SQL statements needed for your task
3. For Oracle scripts, add the script filename to the `driver_script.sql` file
4. Test thoroughly on a development environment before deploying to production