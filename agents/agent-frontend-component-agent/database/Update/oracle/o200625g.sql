/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/25/2020
   versions: WEB
      issue: TWJ-10
       desc: Add new columns SLOPE in G_DASHBOARD_VALUE_WEB
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  counter    INT := 1;
BEGIN
  filename := 'o200625g';
  res := update_begin_step(filename, '10.0.0.13');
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
			FOR users IN (select DISTINCT LOGINID FROM  G_DASHBOARD_USER_WEB)
			LOOP
				counter := 1;
				FOR record IN (SELECT G_DASHBOARD_USER_WEB_PK, DISPLAY_ORDER 
					  from G_DASHBOARD_USER_WEB
					  WHERE LOGINID = users.LOGINID ORDER BY DISPLAY_ORDER)
					LOOP
						IF record.DISPLAY_ORDER <> counter THEN
						BEGIN
							UPDATE G_DASHBOARD_USER_WEB
								SET DISPLAY_ORDER = counter
								WHERE G_DASHBOARD_USER_WEB_PK = record.G_DASHBOARD_USER_WEB_PK;
						END;
						END IF;
						counter := counter + 1;
					END LOOP;
			 END LOOP;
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