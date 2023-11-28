/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 11/28/2023
   versions: 10.18
      issue: 2016681
       desc: Add new data elements to the IM_MATERIAL_ALLOCATION table
*/
DECLARE 
	filename varchar(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
	filename := 'o231128b';
	res := update_begin_step(filename, '10.18');
	
	IF res = 1 THEN
	BEGIN
		dbms_output.put_line(CONCAT('skipped ', filename));
		RETURN;
	END;
	
	ELSE
	BEGIN
		dbms_output.put_line(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------

		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD PROJECT VARCHAR2(50)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD WAREHOUSE VARCHAR2(8)';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
        END;

        BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD STOCK_ROOM_LOCATION VARCHAR2(25)';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
        END;

        BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD LOCATION_CODE VARCHAR2(60)';
        EXCEPTION
            WHEN column_exists THEN
                NULL;
        BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD LL_CUST_CODE VARCHAR2(20)';
        EXCEPTION
            WHEN column_exists THEN
                NULL;

        BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD TRANSACTION_TYPE VARCHAR2(1)';
        EXCEPTION
            WHEN column_exists THEN
                NULL;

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
