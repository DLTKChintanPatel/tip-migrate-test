/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/03/2025
   versions: 10.19
      issue: 2298169
       desc: Fix Q_JOIN condition for the IP_CUSTOM_DATA table
*/

DECLARE 
	filename NVARCHAR2(10);
	res NUMBER;
BEGIN
	filename := 'o250403a';
	res := update_begin_step(filename, '10.19');
	IF res = 1 THEN
	BEGIN
		DBMS_OUTPUT.PUT_LINE(CONCAT('skipped ', filename));
		RETURN;
	END;
	ELSE
	BEGIN
		DBMS_OUTPUT.PUT_LINE(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		
        UPDATE Q_JOIN
        SET JOIN_TEXT = 'JOIN G_UI_CUSTOM_RECORDS gucr ON ITY.IP_TYPE_KEY = gucr.MODULE_FK AND gucr.MODULE_NAME  = ''IP'' AND gucr.MODULE_REV <= ITY.TYPE_REV'
        WHERE JOIN_TABLE = 'IP_CUSTOM_DATA' AND Q_TYPE = 'IP' AND JOIN_LEVEL = 3;

		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_end_step(filename);
		COMMIT;
	END;
	END IF;
END;
/
EXIT;