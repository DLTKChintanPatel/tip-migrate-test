/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: Add additional options to Query Builder
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190627j';
  res := update_begin_step(filename, '7.10.9');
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
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(829, ''STORAGE_TYPE'', ''GT_MASTER_GROUP'', ''text'', ''GT_MASTER.STORAGE_TYPE'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(830, ''SUB_TIER_SUPPLIER_NAME'', ''RI_INFO_GROUP'', ''text'', ''RI_SUBTIER_ASSOCIATION.SUB_TIER_SUPPLIER_NAME'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(831, ''SUB_TIER_SUPPLIER_NUMBER'', ''RI_INFO_GROUP'', ''text'', ''RI_SUBTIER_ASSOCIATION.SUB_TIER_SUPPLIER_NUMBER'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''GT_MS'', 829, 42, ''GT_MASTER_GROUP'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''RI'', 830, 48, ''RI_INFO_GROUP'')';
	  
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES(''RI'', 831, 49, ''RI_INFO_GROUP'')';
	  
	  Execute Immediate
	  'INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES(''coolerExpirationDate'', ''SN'', ''COOLER_EXPIRATION_DATE'', 12, ''datetime'' )';
	  
	  Execute Immediate
	  'INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES(''remainingCoolerMinutes'', ''SN'', ''REMAINING_COOLER_MINUTES'', 13, ''numeric'' )';
	  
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