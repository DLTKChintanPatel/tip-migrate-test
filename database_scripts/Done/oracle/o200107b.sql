/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/01/2019
    versions: 10.0.0.09
      issue: TQ-1251
       desc: Adding GT Side report related menu items in  AC_MENU_WEB
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200107b';
  res := update_begin_step(filename, '10.0.0.09');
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
		'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (245,''GT'',41,238,''S'',NULL,''ASSET'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		Execute Immediate
		'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (342,''GT'',42,245,''F'',''frmGtInactiveToolsRpt'',''INACTIVE_ASSETS'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		Execute Immediate
		'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES(241, ''GT'', 43, 245, ''F'', ''frmGtOverdueToolsRpt'', ''OVERDUE_TOOLS'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		Execute Immediate
		'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (242,''GT'',34,239,''F'',''frmGtCalibHistRpt'',''CALIBRATION_HISTORY'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		Execute Immediate
		'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (280,''GT'',46,245,''F'',''frmGtCurrInUseRpt'',''ASSETS_CURRENTLY_IN_USE'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		Execute Immediate
		'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (459,''GT'',44,245,''F'',''frmReprintRpt'',''REPRINT_RECEIPTS'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		Execute Immediate
		'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (677,''GT'',36,239,''F'',''frmGtPmHistRpt'',''PM History'')';
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;

      BEGIN
		Execute Immediate
		'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (337,''GT'',45,245,''F'',''frmGtHistInUseRpt'',''ASSET_HISTORY'')';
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
