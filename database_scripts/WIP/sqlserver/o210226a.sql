/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: njp
       date: 02/26/2021
   versions: WEB
      issue: TWJ-3881
       desc: Add IP report First Pass Yield
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210226a';
  res := update_begin_step(filename, '10.0.0.16');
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
            INSERT INTO AC_MENU_WEB 
            (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM,             MENU_ITEM_DESC)
             VALUES 
            (1095,    'IP',         10,          1092,          'F',      'frmIpFirstPassYieldRpt', 'First Pass Yield' );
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