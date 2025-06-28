/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/28/2020
   versions: 10.0.0.14
      issue: TWJ-516
       desc: Adding Q_JOIN records to support data query in dashboard
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200728a';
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
	  	-- RI_RECORD Join Tables
	  	BEGIN
			Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
			values ('G_ITEM_MASTER','RI','JOIN G_ITEM_MASTER ON RI_RECORD.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND RI_RECORD.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT',1);
		EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
	  	END;
		-- CORRECT Join Tables
		
	  	BEGIN
			Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
			values ('CALINE_CA_CO','CA','JOIN CALINE_CA_CO ON CORRECT.CASN = CALINE_CA_CO.CASN AND CORRECT.BUSINESS_UNIT = CALINE_CA_CO.BUSINESS_UNIT',1);
		EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
	  	END;
	
		
	  	BEGIN
			Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
			values ('G_WORK_CENTER','CA','JOIN G_WORK_CENTER ON CORRECT.WORK_CENTER = G_WORK_CENTER.WORK_CENTER AND CORRECT.BUSINESS_UNIT = G_WORK_CENTER.BUSINESS_UNIT',1);
		EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
	  	END;
	
		-- IP_RECORD Join Tables
		
	  	BEGIN
			Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
			values ('G_ITEM_MASTER','IP','JOIN G_ITEM_MASTER ON IP_RECORD.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND IP_RECORD.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT',1);
		EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
	  	END;
	
		-- NONCONFORM Join Tables
		
	  	BEGIN
			Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
			values ('G_WORK_CENTER','NC','JOIN G_WORK_CENTER ON NONCONFORM.WORK_CENTER = G_WORK_CENTER.WORK_CENTER AND NONCONFORM.BUSINESS_UNIT = G_WORK_CENTER.BUSINESS_UNIT',1);
		EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
	  	END;
	
		
	  	BEGIN
			Insert into Q_JOIN (JOIN_TABLE,Q_TYPE,JOIN_TEXT,JOIN_LEVEL)
			values ('NC_TYPE_HIST','NC','JOIN NC_TYPE_HIST ON NONCONFORM.NC_TYPE = NC_TYPE_HIST.TYPE_CODE AND NONCONFORM.NC_TYPE_REV = NC_TYPE_HIST.TYPE_REV 
			AND NONCONFORM.BUSINESS_UNIT = NC_TYPE_HIST.BUSINESS_UNIT',1);
		EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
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