/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/12/2023
   versions: 10.17.1
   issue: 2019372
   desc: Change default value of the columns REQUIRE_COMPLETE_CM, NON_PROD_MEGA_COLOR in the DM_TYPE_EXT_HIST, G_SETUP tables.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231012f';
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
	
		-- RI_PWADMIN
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_PWADMIN MODIFY ALW_APPROVE_INSP DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		-- RSK_PWADMIN
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE RSK_PWADMIN MODIFY ALW_OVERRIDE_CA_REQ DEFAULT ''T''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		-- SPC_WECO_SETUP
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SPC_WECO_SETUP MODIFY WECO_9_SUCC_IN_ZONE_C DEFAULT ''F''';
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