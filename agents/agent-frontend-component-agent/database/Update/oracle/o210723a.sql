/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 07/23/2021
   versions: 10.0.0.16
   issue: TWJ-5585
   desc:  ADD ALLOW_CLOCK_OFF_OTHER_USER IN SFE_PWADMIN TABLE AND ALLOW_CLOCK_MULTIPLE_OP IN G_BUSINESS_UNIT
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210723a';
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
	      Execute Immediate 'alter table SFE_PWADMIN add ALLOW_CLOCK_OFF_OTHER_USER varchar2(1 char) default ''F''';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		BEGIN
	      Execute Immediate 'alter table G_BUSINESS_UNIT add ALLOW_CLOCK_MULTIPLE_OP varchar2(1 char) default ''F''';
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
EXIT;