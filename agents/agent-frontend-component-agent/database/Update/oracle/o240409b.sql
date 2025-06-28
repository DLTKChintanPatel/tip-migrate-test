/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 04/09/2024
   versions: 10.18.1
   issue: 2102314
   desc:  Add following columns  in DM_WHERE_USED table
   PART_ASSET_NUM,
   CRIT_TASK_SERIAL,
   PARAM_TYPE_CODE,
   ATTACH_BAR_NAME,
   SEQ_SUPP_NUM
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o240409b';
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
			EXECUTE IMMEDIATE 'ALTER TABLE DM_WHERE_USED ADD PART_ASSET_NUM VARCHAR2(50 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE DM_WHERE_USED ADD CRIT_TASK_SERIAL VARCHAR2(40 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE DM_WHERE_USED ADD PARAM_TYPE_CODE VARCHAR2(30 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE DM_WHERE_USED ADD ATTACH_BAR_NAME VARCHAR2(60 CHAR)';
			EXCEPTION
				WHEN column_exists THEN
					NULL;
		END;

		BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE DM_WHERE_USED ADD SEQ_SUPP_NUM VARCHAR2(30 CHAR)';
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