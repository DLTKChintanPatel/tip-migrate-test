/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/02/2022
   versions: 10.0.0.17
      issue: TWJ-7536
       desc: Delete default Gt statuses from CBU if already exists in MBU
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  BusinessUnit varchar2(3 char);
  ParentBusinessUnit varchar2(3 char);
  GtStatus VARCHAR2(4 CHAR);
  CURSOR business_unit_cursor is 
    SELECT gbu.BUSINESS_UNIT, gbu.PARENT_BU FROM  G_BUSINESS_UNIT gbu 
	WHERE gbu.BU_IS_MASTER_BU = 'F' 
	AND gbu.BUSINESS_UNIT  <> gbu.PARENT_BU 
	AND gbu.BUSINESS_UNIT_REV = (SELECT MAX(BUSINESS_UNIT_REV)
    FROM G_BUSINESS_UNIT gbu2 
    WHERE gbu.BUSINESS_UNIT  = gbu2.BUSINESS_UNIT );
		
	
  type DefaultStatusArray IS VARRAY(11) of VARCHAR2(4 char);
  GtDefaultStatuses DefaultStatusArray;
  
  
BEGIN
  filename := 'o220210a';
  res := update_begin_step(filename, '10.0.0.17');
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
	   GtDefaultStatuses := DefaultStatusArray('I','IC','IE','IS','L','NEW','OC','OE','OS','TI','TO');
	   OPEN business_unit_cursor; 
	   LOOP 
	   FETCH business_unit_cursor into BusinessUnit, ParentBusinessUnit; 
		  EXIT WHEN business_unit_cursor%notfound;    
		
		FOR i in 1..GtDefaultStatuses.count 
		LOOP
			GtStatus := GtDefaultStatuses(i);
			
			DECLARE gt_status_exists_in_cbu number := 0;
			gt_status_exists_in_mbu number := 0;
			BEGIN
			   SELECT COUNT(*) INTO gt_status_exists_in_cbu FROM GT_STATUS WHERE BUSINESS_UNIT = BusinessUnit AND GT_STATUS_CODE = GtStatus AND R_STATUS = 'A';
			   SELECT COUNT(*) INTO gt_status_exists_in_mbu FROM GT_STATUS WHERE BUSINESS_UNIT = ParentBusinessUnit AND GT_STATUS_CODE = GtStatus AND R_STATUS = 'A';
			IF (gt_status_exists_in_cbu = 1 AND gt_status_exists_in_mbu = 1) THEN	
			
		      DELETE FROM GT_STATUS WHERE BUSINESS_UNIT = BusinessUnit AND GT_STATUS_CODE = GtStatus AND R_STATUS = 'A'; 
			  
			END IF;
			END;
		 END LOOp;	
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