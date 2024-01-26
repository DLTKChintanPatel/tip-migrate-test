/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Chintan
   date: 05/19/2020
   versions: 10.0.0.12
   issue: 41128
   desc: Rename column RESTRICT_ACCESS_AUDIT_TRAIL to ALLOW_ACCESS_AUDIT_TRAIL and RESTRICT_ACCESS_LABEL_PRINT to ALLOW_ACCESS_LABEL_PRINT and set "T" by default
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  v_column_exists number := 0;
BEGIN
  filename := 'o200519c';
  res := update_begin_step(filename, '10.0.0.12');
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
		  Select count(*) into v_column_exists
			from user_tab_cols
			where upper(column_name) = 'ALLOW_ACCESS_AUDIT_TRAIL'
			  and upper(table_name) = 'AC_SECURITY_GROUP_EXT';
		  
		  if (v_column_exists = 0) then
			  execute immediate 'ALTER TABLE AC_SECURITY_GROUP_EXT RENAME COLUMN RESTRICT_ACCESS_AUDIT_TRAIL TO ALLOW_ACCESS_AUDIT_TRAIL';
		  end if;
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
       
        BEGIN
		  Select count(*) into v_column_exists
			from user_tab_cols
			where upper(column_name) = 'ALLOW_ACCESS_LABEL_PRINT'
			  and upper(table_name) = 'AC_SECURITY_GROUP_EXT';
		  
		  if (v_column_exists = 0) then
			  execute immediate 'ALTER TABLE AC_SECURITY_GROUP_EXT RENAME COLUMN RESTRICT_ACCESS_LABEL_PRINT TO ALLOW_ACCESS_LABEL_PRINT';
		  end if;
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_AUDIT_TRAIL = ''D'' WHERE ALLOW_ACCESS_AUDIT_TRAIL = ''T''';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_AUDIT_TRAIL = ''T'' WHERE ALLOW_ACCESS_AUDIT_TRAIL = ''F''';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_AUDIT_TRAIL = ''F'' WHERE ALLOW_ACCESS_AUDIT_TRAIL = ''D''';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'ALTER TABLE AC_SECURITY_GROUP_EXT MODIFY ALLOW_ACCESS_AUDIT_TRAIL DEFAULT ''T''';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_LABEL_PRINT = ''D'' WHERE ALLOW_ACCESS_LABEL_PRINT = ''T''';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_LABEL_PRINT = ''T'' WHERE ALLOW_ACCESS_LABEL_PRINT = ''F''';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'UPDATE AC_SECURITY_GROUP_EXT SET ALLOW_ACCESS_LABEL_PRINT = ''F'' WHERE ALLOW_ACCESS_LABEL_PRINT = ''D''';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'ALTER TABLE AC_SECURITY_GROUP_EXT MODIFY ALLOW_ACCESS_LABEL_PRINT DEFAULT ''T''';
        EXCEPTION
          WHEN column_not_exists THEN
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