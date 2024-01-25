/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Enosis
       date: 11/24/2020
   versions: 10.0.0.15
      issue: TWJ-1718
       desc: Update script to udpate CONTROL_INSPECTIONS_AT_MBU flag values for old data in G_BUSINESS_UNIT
       
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201124b';
  res := update_begin_step(filename, '10.0.0.15');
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
	
        FOR parentBu in (select BUSINESS_UNIT, CONTROL_INSPECTIONS_AT_MBU from G_BUSINESS_UNIT WHERE BU_IS_MASTER_BU ='T')
        LOOP
            
            UPDATE G_BUSINESS_UNIT SET CONTROL_INSPECTIONS_AT_MBU = parentBu.CONTROL_INSPECTIONS_AT_MBU 
            where BU_IS_MASTER_BU ='F' AND PARENT_BU = parentBu.BUSINESS_UNIT AND R_STATUS = 'A';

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