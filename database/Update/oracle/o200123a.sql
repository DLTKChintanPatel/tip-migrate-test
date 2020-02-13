/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Dhaivat
       date: 01/21/2020
    versions: 10.0.0.10
      issue: 37828
       desc: Add new columns in GT_TYPE and GT_STATUS tables.
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;

BEGIN
  filename := 'o200123a';
  res := update_begin_step(filename, '10.0.0.10');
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
		'ALTER TABLE GT_TYPE ADD MANAGE_CALIB_BY_STATUS VARCHAR2(1 CHAR) DEFAULT ''N''';
		Execute Immediate
		'ALTER TABLE GT_TYPE_HIST ADD MANAGE_CALIB_BY_STATUS VARCHAR2(1 CHAR) DEFAULT ''N''';
		Execute Immediate
		'ALTER TABLE GT_STATUS ADD PREVENT_CALIB VARCHAR2(1 CHAR) DEFAULT ''F''';
		Execute Immediate
		'UPDATE GT_TYPE SET MANAGE_CALIB_BY_STATUS = ''N'' WHERE MANAGE_CALIB_BY_STATUS IS NULL';
		Execute Immediate
		'UPDATE GT_TYPE_HIST SET MANAGE_CALIB_BY_STATUS = ''N'' WHERE MANAGE_CALIB_BY_STATUS IS NULL';
		Execute Immediate
		'UPDATE GT_STATUS SET PREVENT_CALIB = ''F'' WHERE PREVENT_CALIB IS NULL';

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/