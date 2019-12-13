/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 11/5/2019
    versions: 7.10.13
      issue: 38437
       desc: Add missing 1916 verification level letter
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191105a';
  res := update_begin_step(filename, '10.0.0.07');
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
	  'INSERT INTO G_SAMPLE_LETTERS (INSPECTION_LEVEL, CODE_LETTER, LOT_SIZE, R_STATUS, BUSINESS_UNIT, TIP_DEFAULT) SELECT ''1916-VII'', ''E'', 30721, ''A'', GBU . BUSINESS_UNIT, ''T'' FROM G_BUSINESS_UNIT GBU WHERE GBU . R_STATUS = ''A'' AND NOT EXISTS (SELECT 1 FROM G_SAMPLE_LETTERS GSL WHERE GSL . BUSINESS_UNIT = GBU . BUSINESS_UNIT AND GSL . INSPECTION_LEVEL = ''1916-VII'' AND GSL . CODE_LETTER = ''E'' AND GSL . LOT_SIZE = 30721)';
	  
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