/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 08/04/2021
   versions: 10.0.0.16
   issue: TWJ-3411
   desc: Nullability Update for Different tables.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o210804a';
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
		
		Execute Immediate 'UPDATE IP_CRITERIA SET CRIT_CODE = ''N/A'' WHERE CRIT_CODE IS NULL';
        BEGIN
            Execute Immediate 'ALTER TABLE IP_CRITERIA MODIFY CRIT_CODE VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN already_not_null THEN
            NULL;
        END;
		
		Execute Immediate 'UPDATE RI_PO_LINE_ITEM SET PO_LINE_STATUS = ''O'' WHERE PO_LINE_STATUS IS NULL';
        BEGIN
            Execute Immediate 'ALTER TABLE RI_PO_LINE_ITEM MODIFY PO_LINE_STATUS VARCHAR2(1 CHAR) DEFAULT ''O'' NOT NULL';
        EXCEPTION
        WHEN already_not_null THEN
            NULL;
        END;
		
		Execute Immediate 'UPDATE SR_RECEIVER SET RECEIVER_NUM = ''N/A'' WHERE RECEIVER_NUM IS NULL';
	  
		BEGIN
            Execute Immediate 'ALTER TABLE SR_RECEIVER MODIFY RECEIVER_NUM VARCHAR2(50 CHAR) NOT NULL';
        EXCEPTION
        WHEN already_not_null THEN
            NULL;
        END;
		
		Execute Immediate 'UPDATE STG_SN_TRANSACTIONS SET SUBINVENTORY = ''N/A'' WHERE SUBINVENTORY IS NULL';
		
		BEGIN
            Execute Immediate 'ALTER TABLE STG_SN_TRANSACTIONS MODIFY SUBINVENTORY VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN already_not_null THEN
            NULL;
        END;
		
		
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