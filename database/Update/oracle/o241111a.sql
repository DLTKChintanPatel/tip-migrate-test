/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 11/11/2024
   versions: 10.19
      issue: 2134087
       desc: Fix Q_JOIN condition for the RI_CUSTOM_DATA table
*/

DECLARE 
	filename NVARCHAR2(10);
	res NUMBER;
BEGIN
	filename := 'o241111a';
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
        SET JOIN_TEXT = 'JOIN G_UI_CUSTOM_RECORDS gucr ON gucr.MODULE_FK = 1 AND gucr.MODULE_NAME  = ''RI'' AND gucr.MODULE_REV <= ris.RISETUP_SN'
        WHERE JOIN_TABLE = 'RI_CUSTOM_DATA' AND Q_TYPE = 'RI' AND JOIN_LEVEL = 3;
		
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