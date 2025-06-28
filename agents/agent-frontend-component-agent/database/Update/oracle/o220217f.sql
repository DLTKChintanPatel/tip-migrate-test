/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/17/2022
   versions: 10.0.0.17
      issue: TWJ-6079
       desc: Adding RECEIVE_SFE_EMAIL to AC_IDS, AC_IDS_AUDIT and STG_PERSONNEL
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220217f';
  res := update_begin_step(filename, '10.0.0.17');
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
	      Execute Immediate 'alter table AC_IDS add RECEIVE_SFE_EMAIL varchar2(1 char) default ''F''';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
        
        BEGIN
	      Execute Immediate 'alter table AC_IDS_AUDIT add RECEIVE_SFE_EMAIL varchar2(1 char) default ''F''';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
        
        BEGIN
	      Execute Immediate 'alter table STG_PERSONNEL add RECEIVE_SFE_EMAIL varchar2(1 char) default ''F''';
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