/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/09/2020
   versions: 10.0.0.11
      issue: TQ-1630
       desc: Set default value for several columns of STG_GT_CAL_RECORD
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200309c';
  res := update_begin_step(filename, '10.0.0.11');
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
		'ALTER TABLE STG_GT_CAL_RECORD MODIFY CAL_COMPLETE DEFAULT ''F''';
		Execute Immediate
		'ALTER TABLE STG_GT_CAL_RECORD MODIFY ATTACHMENT_GRP DEFAULT 0';
		Execute Immediate
		'ALTER TABLE STG_GT_CAL_RECORD MODIFY CAL_TYPE DEFAULT ''C''';
		Execute Immediate
		'ALTER TABLE STG_GT_CAL_RECORD MODIFY PM_COMPLETE DEFAULT ''F''';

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