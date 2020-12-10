/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 12/09/2020
   versions: 10.0.0.15
      issue: TWJ-2100
       desc: Assoiciate LOGINID linked to PERSONNEL_ID in TM_PERSONNEL table where LOGINID is null.
*/

DECLARE 
  filename VARCHAR2(10 CHAR);
  res NUMBER;
  cnt NUMBER;
  cnt1 NUMBER;
  pisn NUMBER;
  revision NUMBER;
  personnel_id VARCHAR2(20 CHAR);
  login_id VARCHAR2(8 CHAR);
  CURSOR db_cursor is 
    SELECT PERSONNEL_ID, LOGINID FROM AC_IDS WHERE PERSONNEL_ID IS NOT NULL;
  
BEGIN
  filename := 'o201209a';
  res := update_begin_step(filename, '10.0.0.15');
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
		OPEN db_cursor; 
		LOOP 
			FETCH db_cursor into personnel_id, login_id; 
				EXIT WHEN db_cursor%notfound;
			BEGIN
				SELECT COUNT(*) INTO cnt FROM TM_PERSONNEL WHERE PERSONNEL_ID = personnel_id AND LOGINID = login_id;
				if cnt < 1 then
					BEGIN
						SELECT COUNT(*) INTO cnt1 FROM TM_PERSONNEL WHERE PERSONNEL_ID = personnel_id AND LOGINID IS NULL;
						if cnt1 = 1 then
							BEGIN
								SELECT PISN, REVISION into pisn, revision FROM TM_PERSONNEL WHERE PERSONNEL_ID = personnel_id AND LOGINID IS NULL;
								UPDATE TM_PERSONNEL SET LOGINID = login_id WHERE PERSONNEL_ID = personnel_id AND LOGINID IS NULL;
								UPDATE TM_PERSONNEL_AUDIT SET LOGINID = login_id WHERE PISN = pisn AND REVISION = revision;
							END;
						End If;
					END;
				End If;
			END;
	    END LOOP; 
	    CLOSE db_cursor; 

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/