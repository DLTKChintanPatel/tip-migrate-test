/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
    date: 05/28/2025
    versions: 10.19.3
    issue: 2395805
    desc: Update  Attachment Name and Part Assert Number in DM Where Used table for SFE traceability records
*/

DECLARE
    filename           VARCHAR(10);
    res                NUMBER;
    column_not_exists  EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
    filename := 'o250528a';
    res := update_begin_step(filename, '10.19.3');

    IF res = 1 THEN
        BEGIN
            DBMS_OUTPUT.PUT_LINE(CONCAT('skipped ', filename));
            RETURN;
        END;
    ELSE
        BEGIN
            DBMS_OUTPUT.PUT_LINE(CONCAT('execute ', filename));

            -- ----------------------------------------------------------------------
            -- Put all SQL statements here
            -- ----------------------------------------------------------------------

		BEGIN
			MERGE INTO DM_WHERE_USED dwu 
            USING (
            Select sll.LL_PART_NUMBER, sll.UL_REV,  sll.LL_ULSN, sll.BUSINESS_UNIT, sll.ATTACHMENT_GRP  from SN_LOWER_LEVEL sll
            inner join (select max(UL_REV) as maxRev, BUSINESS_UNIT, LL_ULSN from SN_LOWER_LEVEL sll2 group by  BUSINESS_UNIT, LL_ULSN)
            latest on latest.maxRev = sll.UL_REV and latest.BUSINESS_UNIT = sll.BUSINESS_UNIT and latest.LL_ULSN = sll.LL_ULSN 
            ) src 
            ON  (dwu.ATTACHMENT_GRP = src.ATTACHMENT_GRP AND dwu.BUSINESS_UNIT = src.BUSINESS_UNIT)
            WHEN MATCHED THEN 
            UPDATE SET dwu.ATTACH_BAR_NAME = 'Lower Level Comments', dwu.PART_ASSET_NUM = src.LL_PART_NUMBER
            WHERE dwu.ATTACH_BAR_NAME IS NULL AND dwu.MODULE_CODE = 'SN';
            EXCEPTION
            WHEN column_not_exists THEN NULL;
        END;
			
			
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