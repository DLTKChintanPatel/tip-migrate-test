

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 09/04/2021
   versions: 10.0.0.16
   issue: TWJ-4332
   desc:  Create new table AM_PGRP_TO_CRIT_HIST if not exists
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'm210409a';
  res := update_begin_step(filename, '10.0.0.16');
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
	  'CREATE TABLE AM_PGRP_TO_CRIT_HIST (
			PART_GROUP VARCHAR2(20 CHAR) NOT NULL,
			CRIT_CODE VARCHAR2(20 CHAR) NOT NULL,
			CRIT_CODE_ORDER NUMBER(10,0),
			ORIG_BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR)  NOT NULL,
			R_STATUS VARCHAR2(1 CHAR),
			WHO_MODIFIED VARCHAR2(8 CHAR),
			DATE_MODIFIED DATE
		)';
	  
	
	EXCEPTION
		WHEN already_exists THEN
			NULL;
	END;

	BEGIN
	  Execute Immediate
	  'CREATE INDEX AM_PGRP_TO_CRIT_HIST001 ON AM_PGRP_TO_CRIT_HIST (BUSINESS_UNIT, PART_GROUP, CRIT_CODE)';
	EXCEPTION
	WHEN already_exists THEN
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