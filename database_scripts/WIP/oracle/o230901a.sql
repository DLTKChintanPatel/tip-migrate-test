/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 09/01/2023
   versions: 10.0.0.17
      issue: 1980122
       desc: Updating DEF_LOC_VALIDATE and FORCE_DEFECT_LOC to default value in NC_TYPE, NC_TYPE_HIST, NC_TYPE_EXT and NC_TYPE_EXT_HIST tables.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o230901a';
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
          Execute Immediate 'UPDATE NC_TYPE SET DEF_LOC_VALIDATE = ''O''';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'UPDATE NC_TYPE_HIST SET DEF_LOC_VALIDATE = ''O''';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	
	  BEGIN
	    Execute Immediate 'UPDATE NC_TYPE_EXT SET FORCE_DEFECT_LOC = ''F''';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	
  	  BEGIN
	    Execute Immediate 'UPDATE NC_TYPE_EXT_HIST SET FORCE_DEFECT_LOC = ''F''';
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