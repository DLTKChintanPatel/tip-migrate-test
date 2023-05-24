/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 23/05/2023
   versions: 10.0.0.17
      issue: TWJ-7854
       desc: Updated values of DB_FIELD column for SUPPLIER_NAME field to support queries with different
            uppercase and lowercase values
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o230523a';
  res := update_BEGIN_step(filename, '10.0.0.17');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

    BEGIN
		Execute Immediate
	    'UPDATE Q_FIELD SET DB_FIELD = ''LOWER(G_VENDOR.V_NAME)'' WHERE ID IN (1400, 1401, 1402, 1403, 1405, 1406, 1407, 1409, 1410)';
		Execute Immediate
	    'UPDATE Q_FIELD SET DB_FIELD = ''LOWER(vendor.V_NAME)'' WHERE ID = 1412';
    END;
		  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;  