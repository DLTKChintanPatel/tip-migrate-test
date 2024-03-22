/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 03/27/2024
   versions: 10.18.1
      issue: 1922044
       desc: Add columns to enforce required value in "Customer NC Number", "Sales Order number",
             "Sales order Line number", "End Item Serial number" fields in NC_TYPE, and NC_TYPE_HIST tables.
*/


DECLARE
filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o240327c';
  res := update_begin_step(filename, '10.18.1');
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

        BEGIN
        Execute Immediate
            'ALTER TABLE NC_TYPE_EXT ADD FORCE_CUST_NC_NUM VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;

        BEGIN
        Execute Immediate
            'ALTER TABLE NC_TYPE_EXT_HIST ADD FORCE_CUST_NC_NUM VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;

        BEGIN
        Execute Immediate
            'ALTER TABLE NC_TYPE_EXT ADD FORCE_SALES_ORDER_NUM VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;

        BEGIN
        Execute Immediate
            'ALTER TABLE NC_TYPE_EXT_HIST ADD FORCE_SALES_ORDER_NUM VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;

        BEGIN
        Execute Immediate
            'ALTER TABLE NC_TYPE_EXT ADD FORCE_SALES_ORDER_LINE_NUM VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;

        BEGIN
        Execute Immediate
            'ALTER TABLE NC_TYPE_EXT_HIST ADD FORCE_SALES_ORDER_LINE_NUM VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;

        BEGIN
        Execute Immediate
            'ALTER TABLE NC_TYPE_EXT ADD FORCE_END_ITEM_SN VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;

        BEGIN
        Execute Immediate
            'ALTER TABLE NC_TYPE_EXT_HIST ADD FORCE_END_ITEM_SN VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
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