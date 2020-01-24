/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/01/2019
    versions: 10.0.0.09
      issue: TQ-1251
       desc: Adding GT Side report related menu items in  AC_MENU_WEB
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'm200107b';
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

	Select count(*) into v_rocord_exists from AC_MENU_WEB where MENU_ID = 245;
		  if (v_rocord_exists = 0) then
			  Execute Immediate
		     'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (245,''GT'',41,238,''S'',NULL,''ASSET'')';
		  end if;
		  
		  
	Select count(*) into v_rocord_exists from AC_MENU_WEB where MENU_ID = 342;
		  if (v_rocord_exists = 0) then
		     Execute Immediate
		     'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (342,''GT'',42,245,''F'',''frmGtInactiveToolsRpt'',''INACTIVE_ASSETS'')';
		  end if;
		  
	 Select count(*) into v_rocord_exists from AC_MENU_WEB where MENU_ID = 241;
		  if (v_rocord_exists = 0) then
		     Execute Immediate
	         'INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES
		     (241, ''GT'', 43, 245, ''F'', ''frmGtOverdueToolsRpt'', ''OVERDUE_TOOLS'')';
		  end if;
		  
	 Select count(*) into v_rocord_exists from AC_MENU_WEB where MENU_ID = 242;
		  if (v_rocord_exists = 0) then
		     Execute Immediate
		     'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (242,''GT'',34,239,''F'',''frmGtCalibHistRpt'',''CALIBRATION_HISTORY'')';
		  end if;
		  
		  
	Select count(*) into v_rocord_exists from AC_MENU_WEB where MENU_ID = 280;
		  if (v_rocord_exists = 0) then
		    Execute Immediate
		    'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (280,''GT'',46,245,''F'',''frmGtCurrInUseRpt'',''ASSETS_CURRENTLY_IN_USE'')';
		  end if;
		  
		  
     Select count(*) into v_rocord_exists from AC_MENU_WEB where MENU_ID = 459;
		  if (v_rocord_exists = 0) then
		  Execute Immediate
		  'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (459,''GT'',44,245,''F'',''frmReprintRpt'',''REPRINT_RECEIPTS'')';
		  end if;
		  
	 Select count(*) into v_rocord_exists from AC_MENU_WEB where MENU_ID = 677;
		  if (v_rocord_exists = 0) then
			 Execute Immediate
		     'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (677,''GT'',36,239,''F'',''frmGtPmHistRpt'',''PM History'')';
		  end if;
		  
		  
	  Select count(*) into v_rocord_exists from AC_MENU_WEB where MENU_ID = 677;
		  if (v_rocord_exists = 0) then
		     Execute Immediate
		     'INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (337,''GT'',45,245,''F'',''frmGtHistInUseRpt'',''ASSET_HISTORY'')';
		  end if;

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