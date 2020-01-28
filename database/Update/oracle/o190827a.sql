/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 08/27/2019
    versions: WEB
      issue: 36849
       desc: Change the allowed description length for CA6M popup to 255 and add PARENT_PK to the G_DLL_CODES unique index
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  index_not_exists exception;
  pragma exception_init(index_not_exists, -01418);
BEGIN
  filename := 'o190827a';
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
	  Execute Immediate
	  'alter table G_DLL_CODES modify CODE_DESC varchar2(255)';
	  
	  Execute Immediate
	  'Update G_DLL_CODETYPES set DESC_LENGTH = 255 where CODE_NAME = ''Causes''';
	  
	  begin
		  Execute Immediate
		  'DROP INDEX GDLLCODES001';
	  exception
		  WHEN index_not_exists THEN
			NULL;
	  end;
	  
	    
	  Execute Immediate
	  'CREATE UNIQUE INDEX GDLLCODES001 ON G_DLL_CODES (CODETYPE_SN, CODE_ID, BUSINESS_UNIT, PARENT_PK)';
	  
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