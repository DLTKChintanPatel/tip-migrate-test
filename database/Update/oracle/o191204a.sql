/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis Solutions
       date: 03/12/2019
      issue: 1563
       desc: Remove Duplicate data from DM_CATEGORY_EXT and Add Primary key constraint in DM_CATEGORY_EXT
Modified Field: DM_CATEGORY_PK	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -02260);
BEGIN
  filename := 'o191204a';
  res := update_begin_step(filename, '10.0.0.08');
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
        'DELETE FROM DM_CATEGORY_EXT WHERE rowid IN ( SELECT rid FROM ( SELECT rowid rid, ROW_NUMBER()OVER(PARTITION BY DM_CATEGORY_PK ORDER BY DATE_REVISED DESC) RN FROM DM_CATEGORY_EXT  ) where rn > 1)';
		
		begin
		 Execute Immediate
			'ALTER TABLE DM_CATEGORY_EXT ADD PRIMARY KEY (DM_CATEGORY_PK)';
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







