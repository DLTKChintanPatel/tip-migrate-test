/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis Solutions
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to column .
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231010i';
  res := update_begin_step(filename, '10.17.1');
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
        'ALTER TABLE IP_CRITERIA MODIFY MEASUREMENT_REQ DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;

    BEGIN
        Execute Immediate
         'ALTER TABLE IP_CRITERIA MODIFY PLAN_CODE DEFAULT ''%'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY FIRSTARTICLE DEFAULT ''F'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY LOT_BY_LOT DEFAULT ''T'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY REWORK DEFAULT ''F'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY PERCENT_QTY DEFAULT 100 ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;


      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY ENGINEERING DEFAULT ''F'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY PERIOD_TYPE DEFAULT ''N'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY ACCOUNTABILITY DEFAULT ''C'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY MEASUREMENT_TYPE DEFAULT ''A'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY TOLERANCE_TYPE DEFAULT ''D'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY TOOL_NUMBERS_REQUIRED DEFAULT ''F'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY ALLOW_ATTRIBUTE_SPECS DEFAULT ''F'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY REQUIRE_REVISION DEFAULT ''F'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE IP_CRITERIA MODIFY PRVNT_IF_PRIOR_CRIT_INCMP DEFAULT ''F'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE G_WORK_ORDERS_PICK_LIST MODIFY R_STATUS DEFAULT ''A'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE G_WORK_ORDERS MODIFY R_STATUS DEFAULT ''A'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE G_WORK_ORDERS MODIFY WORK_ORDER_NOTE_MTSN DEFAULT 0 ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;


      BEGIN
          Execute Immediate
              'ALTER TABLE G_WORK_ORDERS MODIFY WORK_ORDER_STATUS DEFAULT ''REL'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE RI_PO_LINE_ITEM MODIFY PO_LINE_STATUS DEFAULT ''O'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE RI_PO_LINE_ITEM MODIFY R_STATUS DEFAULT ''A'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE RI_PO_LINE_ITEM MODIFY RELEASE_NUM DEFAULT 0 ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;


      BEGIN
          Execute Immediate
              'ALTER TABLE RI_RECORD MODIFY R_STATUS DEFAULT ''A'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;


      BEGIN
          Execute Immediate
              'ALTER TABLE RSK_TYPE MODIFY NOTI_TEMPLT_REASSIGNED DEFAULT ''Default RSK Escalation Template'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE RSK_TYPE MODIFY NOTI_TEMPLT_WARN_USER DEFAULT ''Default RSK Escalation Template'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE RSK_TYPE MODIFY NOTI_TEMPLT_ESCALATION DEFAULT ''Default RSK Escalation Template'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE SN_BOM_UPPER MODIFY R_STATUS DEFAULT ''A'' ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
          WHEN column_not_exists THEN
              NULL;
      END;

      BEGIN
          Execute Immediate
              'ALTER TABLE G_CHAR_MNGMNT_BUBBLES MODIFY MAPPED_FIELD_REL_PK DEFAULT 0 ';
      EXCEPTION
          WHEN table_not_exists THEN
              NULL;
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