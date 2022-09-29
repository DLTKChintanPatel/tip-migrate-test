/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/29/2022
   versions: 10.0.0.17
      issue: TWJ-8545
       desc: Update  FORCE_LOGINID_USE column for all Approval Group whose Supplier Access available.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  SupplierCount NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  BusinessUnit varchar2(3 char);
  ApprGroup VARCHAR2(8 char);
  CURSOR ApprovalGroupCursor is 
    SELECT DISTINCT APPROVAL_GROUP, BUSINESS_UNIT FROM G_APPR_GROUPS;
  
BEGIN
  filename := 'o220929a';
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
		OPEN ApprovalGroupCursor; 
	   LOOP 
	   FETCH ApprovalGroupCursor into ApprGroup, BusinessUnit; 
		  EXIT WHEN ApprovalGroupCursor%notfound;    
			BEGIN
             SELECT  COUNT(*) INTO SupplierCount FROM G_APPR_GRP_SUPP_REL WHERE APPROVAL_GROUP = ApprGroup AND BUSINESS_UNIT = BusinessUnit;
			 
			  IF SupplierCount > 0 THEN
				UPDATE G_APPR_GROUPS SET FORCE_LOGINID_USE = 'F'
				WHERE APPROVAL_GROUP = ApprGroup AND BUSINESS_UNIT = BusinessUnit;
			  END IF;
			  
			END;
	   END LOOP; 
	   CLOSE ApprovalGroupCursor; 
        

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