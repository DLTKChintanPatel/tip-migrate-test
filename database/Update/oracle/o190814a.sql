/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 08/14/2019
    versions: WEB
      issue: 36849
       desc: Add primary key to CA_6M_POPUP_CODES_REL
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_sql LONG;
  already_exists exception;
  pragma exception_init(already_exists, -02260);
BEGIN
  filename := 'o190814a';
  res := update_begin_step(filename, '7.10.11');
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
	  begin
		  v_sql := 'ALTER TABLE CA_6M_POPUP_CODES_REL ADD CONSTRAINT CA_6M_POPUP_CODES_REL_PK PRIMARY KEY (CA_6M_POPUP_PK, G_DLL_CODES_PK)';
		  execute immediate v_sql;
	  exception
		  WHEN already_exists THEN
			NULL; 
		end;
	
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