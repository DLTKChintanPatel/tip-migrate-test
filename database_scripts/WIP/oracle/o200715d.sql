/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2020
    versions: 10.0.0.14
      issue: TWJ-532
       desc: Add ENTID_LD_DO_DAAC, ENTID_UN_DUNS, ENTID_D_CAGE_CODE columns to STG_VENDOR_SITES table and update Supplier Master Maintence tab's query fields and remove redundant fields
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o200715d';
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
		Execute Immediate 'ALTER TABLE STG_VENDOR_SITES ADD ENTID_LD_DO_DAAC VARCHAR2(10 char)';
		EXCEPTION
			WHEN column_exists THEN
			  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_VENDOR_SITES ADD ENTID_UN_DUNS VARCHAR2(10 char)';
		EXCEPTION
			WHEN column_exists THEN
			  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_VENDOR_SITES ADD ENTID_D_CAGE_CODE VARCHAR2(10 char)';
		EXCEPTION
			WHEN column_exists THEN
			  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 
		'UPDATE Q_FIELD SET DISPLAY_KEY = ''ENTID_D_CAGE_CODE'', Q_OP_GROUP_NAME = ''text'', DB_FIELD = ''G_VENDOR_SITES.ENTID_D_CAGE_CODE'' WHERE ID = 324';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 
		'UPDATE Q_FIELD SET DISPLAY_KEY = ''ENTID_LD_DO_DAAC'', Q_OP_GROUP_NAME = ''text'', DB_FIELD = ''G_VENDOR_SITES.ENTID_LD_DO_DAAC'' WHERE ID = 326';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 
		'UPDATE Q_FIELD SET DISPLAY_KEY = ''ENTID_UN_DUNS'', Q_OP_GROUP_NAME = ''text'', DB_FIELD = ''G_VENDOR_SITES.ENTID_UN_DUNS'' WHERE ID = 328';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 325';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 327';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 329';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 330';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 331';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 332';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 333';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 334';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 335';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 336';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 337';
		EXCEPTION
			WHEN object_not_exists THEN
            NULL;
      END;
	  
	  BEGIN
		Execute Immediate 'DELETE FROM Q_FIELD WHERE ID = 338';
		EXCEPTION
			WHEN object_not_exists THEN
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
