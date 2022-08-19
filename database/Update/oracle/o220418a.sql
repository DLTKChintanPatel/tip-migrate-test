/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
    date: 04/18/2022
   versions: 10.0.0.17
      issue: TWJ-7887
      desc: Create AC_IDS_BUM Extension records if not exists
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o220418a';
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
  
    INSERT INTO AC_IDS_BUM_EXT
      (LOGINID, BUSINESS_UNIT, DM_VIEWER_ONLY)
    SELECT AC_IDS_BUM.LOGINID, AC_IDS_BUM.BUSINESS_UNIT, 'F' AS DM_VIEWER_ONLY FROM AC_IDS_BUM
    LEFT JOIN AC_IDS_BUM_EXT ext
      ON AC_IDS_BUM.LOGINID = ext.LOGINID
      AND AC_IDS_BUM.BUSINESS_UNIT = ext.BUSINESS_UNIT
    WHERE ext.LOGINID IS NULL;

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