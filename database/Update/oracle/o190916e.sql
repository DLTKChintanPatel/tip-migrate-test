/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 09/16/2019
   versions: WEB
      issue: 
       desc: Update newly added columns value for existing record in TCM_INVENTORY_HIST table
 New Fields: 
       Note: We are keeping the m190903c name inside the file since this SQL is also in an earlier GDOTS SQL file and we do not want the migration to run twice 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190903d';
  res := update_begin_step(filename, '10.0.0.06');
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
	  'MERGE INTO TCM_INVENTORY_HIST 
		USING (
			SELECT TCM_INVENTORY.INVENTORY_ITEM_NUMBER,
			  TCM_INVENTORY.BUSINESS_UNIT,
			  TCM_INVENTORY.PART_NUMBER,
			  TCM_INVENTORY.PART_PLANNER,
			  TCM_INVENTORY.PART_BUYER,
			  TCM_INVENTORY.MSL_LEVEL,
			  TCM_INVENTORY.MSDS_NUMBER,
			  TCM_INVENTORY.SHELF_LIFE_DAYS_WIP,
			  TCM_INVENTORY.SHELF_LIFE_WARNING_DAYS,
			  TCM_INVENTORY.ROOM_LIFE_MINUTES,
			  TCM_INVENTORY.ROOM_LIFE_WARNING_MINUTES,
			  TCM_INVENTORY.REQUALIFICATION_LIMIT,
			  TCM_INVENTORY.COOLER_LIFE_MINUTES,
			  TCM_INVENTORY.COOLER_LIFE_WARNING_MINUTES
			FROM TCM_INVENTORY 
		) SOURCE_DATA
		ON (SOURCE_DATA.INVENTORY_ITEM_NUMBER = TCM_INVENTORY_HIST.INVENTORY_ITEM_NUMBER AND SOURCE_DATA.BUSINESS_UNIT = TCM_INVENTORY_HIST.BUSINESS_UNIT)
		WHEN MATCHED THEN
		  UPDATE SET TCM_INVENTORY_HIST.PART_NUMBER = SOURCE_DATA.PART_NUMBER,
			TCM_INVENTORY_HIST.PART_PLANNER = SOURCE_DATA.PART_PLANNER,
			TCM_INVENTORY_HIST.PART_BUYER = SOURCE_DATA.PART_BUYER,
			TCM_INVENTORY_HIST.MSL_LEVEL = SOURCE_DATA.MSL_LEVEL,
			TCM_INVENTORY_HIST.MSDS_NUMBER = SOURCE_DATA.MSDS_NUMBER,
			TCM_INVENTORY_HIST.SHELF_LIFE_DAYS_WIP = SOURCE_DATA.SHELF_LIFE_DAYS_WIP,
			TCM_INVENTORY_HIST.SHELF_LIFE_WARNING_DAYS = SOURCE_DATA.SHELF_LIFE_WARNING_DAYS,
			TCM_INVENTORY_HIST.ROOM_LIFE_MINUTES = SOURCE_DATA.ROOM_LIFE_MINUTES,
			TCM_INVENTORY_HIST.ROOM_LIFE_WARNING_MINUTES = SOURCE_DATA.ROOM_LIFE_WARNING_MINUTES,
			TCM_INVENTORY_HIST.REQUALIFICATION_LIMIT = SOURCE_DATA.REQUALIFICATION_LIMIT,
			TCM_INVENTORY_HIST.COOLER_LIFE_MINUTES = SOURCE_DATA.COOLER_LIFE_MINUTES,
			TCM_INVENTORY_HIST.COOLER_LIFE_WARNING_MINUTES = SOURCE_DATA.COOLER_LIFE_WARNING_MINUTES';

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