/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/31/2023
   versions: 
      issue: 1937410
       desc: This script wii be be used to increase the Route Code field to support up to 50 chars.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists   EXCEPTION;
  PRAGMA   EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o230904a';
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
    BEGIN
      Execute Immediate
        'ALTER TABLE G_OPERATION MODIFY ROUTE_CODE VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE G_OPERATION_HIST MODIFY ROUTE_CODE VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE NCLINE_D_HIST MODIFY ROUTE_CODE VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE G_ROUTE_CODE MODIFY ROUTE_CODE VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE G_ROUTE_OPERATION_STEPS MODIFY ROUTE_CODE VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE NCLINE_D MODIFY ROUTE_CODE VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE SN_SPEC_INSTRUCTIONS MODIFY ROUTE_CODE VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE STG_ROUTE_CODE MODIFY ROUTE_CODE VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER MODIFY TEMPLATE_ROUTE_CODE_USED VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE G_ITEM_MASTER MODIFY ROUTE_CODE_SN VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE G_ROUTE_CODE MODIFY ORIG_ROUTE_CODE VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY TEMPLATE_ROUTE_CODE_USED VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE RI_PO_LINE_ITEM MODIFY ROUTE_CODE_SN VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE RI_PO_LINE_ITEM_AUDIT MODIFY ROUTE_CODE_SN VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

    BEGIN
      Execute Immediate
        'ALTER TABLE G_WORK_ORDERS MODIFY TEMPLATE_ROUTE_CODE_USED VARCHAR2(50 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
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