/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Noah Ratzburg
       date: 05/05/2022
   versions: 10.0.0.17
      issue: TWJ-7724
       desc: Error in SecurityGroupService.java CM_PWADMIN default values were not being set 
			 properly (ALLOW_SUBSCRIBE_OWN_LOGIN and ALLOW_SUBSCRIBE_ALL_LOGIN both to true). 
			 Scripts x220503b corrected this issue.
			 This script updates all values where ALLOW_SUBSCRIBE_OWN_LOGIN and ALLOW_SUBSCRIBE_ALL_LOGIN 
			 are both true to default values.
*/

set serveroutput on;

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  AllowSubscribeOwnLogin VARCHAR2(1);
  AllowSubscribeAllLogin VARCHAR2(1);
  CmPwadminPk NUMBER(10,0);
  
  CURSOR cm_pwadmin_cursor is 
    SELECT ALLOW_SUBSCRIBE_OWN_LOGIN, ALLOW_SUBSCRIBE_ALL_LOGIN, CM_PWADMIN_PK FROM CM_PWADMIN;
BEGIN
  filename := 'o220505a';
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
	  OPEN cm_pwadmin_cursor; 
	   LOOP 
	   FETCH cm_pwadmin_cursor into AllowSubscribeOwnLogin, AllowSubscribeAllLogin, CmPwadminPk; 
		  EXIT WHEN cm_pwadmin_cursor%notfound;
		BEGIN
			IF (AllowSubscribeOwnLogin='T' AND AllowSubscribeAllLogin='T') THEN
			BEGIN
				UPDATE CM_PWADMIN
				SET ALLOW_SUBSCRIBE_OWN_LOGIN='T', ALLOW_SUBSCRIBE_ALL_LOGIN='F'
				WHERE CM_PWADMIN_PK=CmPwadminPk;
			END;
			END IF;
		END;
	   END LOOP; 
	   CLOSE cm_pwadmin_cursor; 
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    END;
  End If;	 
END;
/
EXIT;