/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 3/11/2022
   versions: 10.0.0.17
      issue: TWJ-7675
       desc: Update TCM_INVENTORY and TCM_INVENTORY_HIST Increase column size of INVENTORY_ITEM_NUMBER to 101 characters
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  allready_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(allready_null, -1451);
  
BEGIN
  filename := 'o220311f';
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
      Execute Immediate 'ALTER TABLE TCM_INVENTORY MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(101 char)';
    EXCEPTION
      WHEN allready_null THEN
          NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE TCM_INVENTORY_HIST MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(101 char)';
    EXCEPTION
      WHEN allready_null THEN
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