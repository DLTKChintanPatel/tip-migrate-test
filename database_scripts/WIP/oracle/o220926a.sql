/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis Solutions
       date: 26/09/2022
      issue: TWJ-8401
       desc: Make old data of UL_LOT_CODE, UL_HEAT_CODE, UL_DATE_CODE, and UL_TRACE_CODE fields uppercase in SN_UPPER_LEVEL table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o220926a';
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

		Execute Immediate
		'UPDATE SN_UPPER_LEVEL
		SET UL_LOT_CODE = UPPER(UL_LOT_CODE), UL_DATE_CODE = UPPER(UL_DATE_CODE), UL_HEAT_CODE = UPPER(UL_HEAT_CODE), UL_TRACE_CODE = UPPER(UL_TRACE_CODE)';
		
		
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