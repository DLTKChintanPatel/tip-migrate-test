/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 11/05/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Correct Conditional Formatting fields for Fleet Management
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211105a';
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

	-- These are being deleted because implementing them on the client side is questionable.
	delete from CONDITIONAL_FIELD where ID = 'controlType';
	delete from CONDITIONAL_FIELD where ID = 'eventType';

	update CONDITIONAL_FIELD set DISPLAY_KEY = 'INTERVAL_USE_WARN' where ID = 'intervalUseWarn';
	update CONDITIONAL_FIELD set DISPLAY_KEY = 'INTERVAL_USE_LIFE_LIMIT' where ID = 'intervalUseLifeLimit';
	update CONDITIONAL_FIELD set DISPLAY_KEY = 'INTERVAL_USE_LIFE_LIMIT_WARN' where ID = 'intervalUseLifeLimitWarn';
    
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
