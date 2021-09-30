/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: ENOSIS
       date: 09/16/2021
   versions: 10.0.0.16
      issue: TWJ-5932
       desc: Delete Default Criteria for Master Business Unit.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  snSetupPk NUMBER;
  BusinessUnit varchar2(3 char);
  zNextId NUMBER;
   
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BU.BUSINESS_UNIT FROM G_BUSINESS_UNIT BU JOIN GT_CAL_CRITERIA GT ON BU.BUSINESS_UNIT = GT.BUSINESS_UNIT AND GT.CRIT_CODE = 'DFLT' AND BU.BU_IS_MASTER_BU = 'T';
BEGIN
  filename := 'o211001a';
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
	  OPEN business_unit_cursor; 
	   LOOP 
	   FETCH business_unit_cursor into BusinessUnit; 
		  EXIT WHEN business_unit_cursor%notfound;    
		 
		BEGIN
			DELETE FROM GT_CAL_CRITERIA WHERE BUSINESS_UNIT = BusinessUnit AND CRIT_CODE = 'DFLT';
		END;
		
	   END LOOP; 
	   CLOSE business_unit_cursor; 
	  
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