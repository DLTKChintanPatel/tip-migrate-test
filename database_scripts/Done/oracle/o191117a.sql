/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis Bemann
       date: 11/16/2019
   versions: 10.0.0.07
      issue: 37942
       desc: Need fields for Manufacturing Plan to be put in SFE PwAdmin
 New Fields: ALW_EDIT_MFG_PLAN, ALW_PRIOR_RLS_PLAN, ALW_RMV_HOLD, ALW_ASSOC_MFG_PLAN, ALW_ADD_REQUIREMENT
*/
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o191117a';
  res := update_begin_step(filename, '10.0.0.07');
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
			'ALTER TABLE SFE_PWADMIN ADD ALW_EDIT_MFG_PLAN VARCHAR2(1 char)';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute Immediate
			'ALTER TABLE SFE_PWADMIN ADD ALW_PRIOR_RLS_PLAN VARCHAR2(1 char)';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute Immediate
			'ALTER TABLE SFE_PWADMIN ADD ALW_RMV_HOLD VARCHAR2(1 char)';
        EXCEPTION
           WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute Immediate
			'ALTER TABLE SFE_PWADMIN ADD ALW_ASSOC_MFG_PLAN VARCHAR2(1 char)';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute Immediate
			'ALTER TABLE SFE_PWADMIN ADD ALW_ADD_REQUIREMENT VARCHAR2(1 char)';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_EDIT_MFG_PLAN = ''F'' WHERE ALW_EDIT_MFG_PLAN IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_PRIOR_RLS_PLAN = ''F'' WHERE ALW_PRIOR_RLS_PLAN IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_RMV_HOLD = ''F'' WHERE ALW_RMV_HOLD IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_ASSOC_MFG_PLAN = ''F'' WHERE ALW_ASSOC_MFG_PLAN IS NULL';
		Execute Immediate
		'UPDATE SFE_PWADMIN SET ALW_ADD_REQUIREMENT = ''F'' WHERE ALW_ADD_REQUIREMENT IS NULL';
		
		BEGIN
		  Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_EDIT_MFG_PLAN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_PRIOR_RLS_PLAN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_RMV_HOLD';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;

		BEGIN
		  Execute Immediate 'ALTER TABLE MD_PWADMIN DROP COLUMN ALW_ASSOC_MFG_PLAN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		Execute Immediate
		'UPDATE AC_MENU_WEB SET MODULE_TYPE = ''SFE'' WHERE MENU_ITEM = ''frmManufacturingPlan''';
		Execute Immediate
		'UPDATE AC_MENU_WEB SET PARENT_MENU_ID = 822 WHERE MENU_ITEM = ''frmManufacturingPlan''';

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/
