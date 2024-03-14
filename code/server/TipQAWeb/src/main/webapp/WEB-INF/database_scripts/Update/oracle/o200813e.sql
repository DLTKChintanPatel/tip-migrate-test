/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 13/08/2020
   versions: 10.0.0.14
      issue: TWJ-912
       desc: update values of column IS_DEFAULT in table GT_TOOL_CRITICALITY
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200813e';
  res := update_begin_step(filename, '10.0.0.14');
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
	   'UPDATE GT_TOOL_CRITICALITY
      SET IS_DEFAULT = ''T''
      WHERE
        GT_TOOL_CRITICALITY_PK = (
          SELECT max(GT_TOOL_CRITICALITY_PK)
          FROM GT_TOOL_CRITICALITY GTSUB
          WHERE GTSUB.BUSINESS_UNIT = GT_TOOL_CRITICALITY.BUSINESS_UNIT
          GROUP BY GTSUB.BUSINESS_UNIT)
        AND NOT EXISTS (
          SELECT 1
          FROM GT_TOOL_CRITICALITY TR
          WHERE
            TR.BUSINESS_UNIT = GT_TOOL_CRITICALITY.BUSINESS_UNIT
            AND IS_DEFAULT = ''T'')';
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