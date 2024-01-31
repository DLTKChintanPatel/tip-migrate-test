/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/16/2020
    versions: 10.0.0.14
      issue: TWJ-532
       desc: Adding new query builder field and removing unused query builder field for supplier master
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200716b';
  res := update_begin_step(filename, '10.0.0.14');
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
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(901, 'ENTID_LD_DO_DAAC', 'SUPPLIER_INFO_GROUP', 'text', 'G_VENDOR_SITES.ENTID_LD_DO_DAAC', 'F');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	
	  BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('SM', 15, 48, 'SUPPLIER_INFO_GROUP');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('SM', 16, 49, 'SUPPLIER_INFO_GROUP');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('SM', 901, 50, 'SUPPLIER_INFO_GROUP');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
      Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 324';
	  
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 325';
	  
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 326';
	  
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 327';
	  
      Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 328';
	  
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 329';
	  
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 330';
	  
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 331';
	  
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 332';
	  
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 333';
       
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 334';
      
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 335';
      
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 336';
      
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 337';
      
	  Execute Immediate 'DELETE FROM Q_TYPE_FIELDS WHERE Q_TYPE=''SM'' AND Q_FIELD_ID = 338';
      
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