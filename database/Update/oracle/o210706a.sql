/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 07/06/2021
    versions: '10.0.0.16'
       issue: TWJ-2884
       desc: Remove SFE Menu Items from AC_MENU_WEB which uses screens from IP module
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210706a';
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
	  Execute Immediate
	  'Delete From AC_MENU_WEB Where MENU_ID IN (845,855,851,850,846,849)';
	  	  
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