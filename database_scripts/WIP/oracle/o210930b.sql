/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/30/2021
   versions: 10.0.0.16
      issue: TWJ-5924
       desc: Convert LOGINID to LOWERCASE for the following tables
             AC_IDS,AC_IDS_BUM,AC_IDS_AUDIT,AC_IDS_BUM_AUDIT,TM_PERSONNEL,TM_PERSONNEL_AUDIT
             Convert LOGINID_ALIAS to LOWERCASE for the following tables 
             AC_IDS,AC_IDS_AUDIT
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o210930b';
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
		
    UPDATE TM_PERSONNEL 
    SET LOGINID = LOWER(LOGINID)
    WHERE LOGINID IS NOT NULL OR LOGINID != '';

    UPDATE TM_PERSONNEL_AUDIT
    SET LOGINID = LOWER(LOGINID)
    WHERE LOGINID IS NOT NULL OR LOGINID != '';

    UPDATE AC_IDS 
    SET LOGINID = LOWER(LOGINID)
    WHERE LOGINID IS NOT NULL OR LOGINID != '';

    UPDATE AC_IDS_BUM 
    SET LOGINID = LOWER(LOGINID)
    WHERE LOGINID IS NOT NULL OR LOGINID != '';

    UPDATE AC_IDS_BUM_AUDIT 
    SET LOGINID = LOWER(LOGINID)
    WHERE LOGINID IS NOT NULL OR LOGINID != '';

    UPDATE AC_IDS_AUDIT
    SET LOGINID = LOWER(LOGINID)
    WHERE LOGINID IS NOT NULL OR LOGINID != '';

    UPDATE AC_IDS 
    SET LOGINID_ALIAS = LOWER(LOGINID_ALIAS)
    WHERE LOGINID_ALIAS IS NOT NULL OR LOGINID_ALIAS != '';

    UPDATE AC_IDS_AUDIT 
    SET LOGINID_ALIAS = LOWER(LOGINID_ALIAS)
    WHERE LOGINID_ALIAS IS NOT NULL OR LOGINID_ALIAS != '';
	  	  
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