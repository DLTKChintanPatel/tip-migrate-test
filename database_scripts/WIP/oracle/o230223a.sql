/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Noah Ratzburg
       date: 02/23/2023
   versions: WEB
      issue: TWJ-9535
       desc: Cleanup NC_AGING table. Script aims to select the first entry for each Nonconformance which is determined by checking the BEFORE_STAT value being -, the AFTER_STAT value being NEW 
			 and the PREV_ACTION_DATE being NULL (invalid value). We are updating PREV_ACTION_DATE to default of ACTION_DATE in this case.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  
  ncAgingPk NUMBER(10,0);
  actionDate DATE;
  CURSOR curs IS SELECT NC_AGING_PK, ACTION_DATE FROM NC_AGING WHERE BEFORE_STAT = '-' AND AFTER_STAT = 'NEW' AND PREV_ACTION_DATE IS NULL;
  
BEGIN
  filename := 'o230223a';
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
	  OPEN curs;
		LOOP
			FETCH curs INTO ncAgingPk, actionDate;
			EXIT WHEN curs%notFound;
		
			UPDATE NC_AGING
			SET PREV_ACTION_DATE = actionDate
			WHERE NC_AGING_PK = ncAgingPk;
			
		END LOOP;
	  CLOSE curs;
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