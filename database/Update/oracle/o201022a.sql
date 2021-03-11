/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/22/2020
   versions: 10.0.0.15
      issue: TWJ-1927
       desc: Add new column EDIT_OWNER_WO_REVERSE in tables NC_TYPE_EXT, NC_TYPE_EXT_HIST, CA_TYPE_EXT and CA_TYPE_EXT_HIST
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201022a';
  res := update_begin_step(filename, '10.0.0.15');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

      BEGIN
        Execute Immediate
        'ALTER TABLE NC_TYPE_EXT ADD EDIT_OWNER_WO_REVERSE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        Execute Immediate
        'ALTER TABLE NC_TYPE_EXT_HIST ADD EDIT_OWNER_WO_REVERSE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;  

      BEGIN
        Execute Immediate
        'ALTER TABLE CA_TYPE_EXT ADD EDIT_OWNER_WO_REVERSE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        Execute Immediate
        'ALTER TABLE CA_TYPE_EXT_HIST ADD EDIT_OWNER_WO_REVERSE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;

    end;
  End If;
END;
/
Exit;