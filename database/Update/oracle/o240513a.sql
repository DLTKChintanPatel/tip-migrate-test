/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 05/13/2024
   versions: 10.18.1
      issue: BUG 2131553
       desc: Make a copy of the RI_PO_LINE_ITEM_CLAUSE and RI_RECEIVER_CLAUSE tables and 
	   set the ORIG_BUSINESS_UNIT in the tables to reflect the business unit of the Clause Code
	   in the G_CLAUSE_CODE table
*/
DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);

BEGIN
  filename := 'o240513a';
  res := update_begin_step(filename, '10.18.1');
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
	  Execute Immediate
	    'Create Table ORIG_RI_PO_LINE_ITEM_CLAUSE as Select *From RI_PO_LINE_ITEM_CLAUSE';
	  EXCEPTION
	  WHEN object_exists THEN
		NULL;
	  END;		

      Update RI_PO_LINE_ITEM_CLAUSE
      Set ORIG_BUSINESS_UNIT = 
      (Select G_CLAUSE_CODE.BUSINESS_UNIT
      From G_CLAUSE_CODE
      Where G_CLAUSE_CODE.R_STATUS = 'A'
      And RI_PO_LINE_ITEM_CLAUSE.CLAUSE_CODE = G_CLAUSE_CODE.CLAUSE_CODE
      And G_CLAUSE_CODE.BUSINESS_UNIT In (RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT, 
      (Select G_BUSINESS_UNIT.PARENT_BU 
      From G_BUSINESS_UNIT 
      Where G_BUSINESS_UNIT.BUSINESS_UNIT =  RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT
      And G_BUSINESS_UNIT.BUSINESS_UNIT_REV = 
      (Select MAX(GBU.BUSINESS_UNIT_REV)
      From G_BUSINESS_UNIT GBU
      Where GBU.BUSINESS_UNIT = RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT))))
      Where Exists
      (Select G_CLAUSE_CODE.BUSINESS_UNIT
      From G_CLAUSE_CODE
      Where G_CLAUSE_CODE.R_STATUS = 'A'
      And RI_PO_LINE_ITEM_CLAUSE.CLAUSE_CODE = G_CLAUSE_CODE.CLAUSE_CODE
      And G_CLAUSE_CODE.BUSINESS_UNIT In (RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT, 
      (Select G_BUSINESS_UNIT.PARENT_BU 
      From G_BUSINESS_UNIT 
      Where G_BUSINESS_UNIT.BUSINESS_UNIT =  RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT
      And G_BUSINESS_UNIT.BUSINESS_UNIT_REV = 
      (Select MAX(GBU.BUSINESS_UNIT_REV)
      From G_BUSINESS_UNIT GBU
      Where GBU.BUSINESS_UNIT = RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT))))
      And RI_PO_LINE_ITEM_CLAUSE.ORIG_BUSINESS_UNIT <> 
      (Select G_CLAUSE_CODE.BUSINESS_UNIT
      From G_CLAUSE_CODE
      Where G_CLAUSE_CODE.R_STATUS = 'A'
      And RI_PO_LINE_ITEM_CLAUSE.CLAUSE_CODE = G_CLAUSE_CODE.CLAUSE_CODE
      And G_CLAUSE_CODE.BUSINESS_UNIT In (RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT, 
      (Select G_BUSINESS_UNIT.PARENT_BU 
      From G_BUSINESS_UNIT 
      Where G_BUSINESS_UNIT.BUSINESS_UNIT =  RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT
      And G_BUSINESS_UNIT.BUSINESS_UNIT_REV = 
      (Select MAX(GBU.BUSINESS_UNIT_REV)
      From G_BUSINESS_UNIT GBU
      Where GBU.BUSINESS_UNIT = RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT))));
	
	  BEGIN
	    Execute Immediate
	      'Create Table ORIG_RI_RECEIVER_CLAUSE as Select * From RI_RECEIVER_CLAUSE';
	  EXCEPTION
	  WHEN object_exists THEN
		NULL;
	  END;	
	
	  Update RI_RECEIVER_CLAUSE
      Set ORIG_BUSINESS_UNIT = 
      (Select G_CLAUSE_CODE.BUSINESS_UNIT
      From G_CLAUSE_CODE
      Where G_CLAUSE_CODE.R_STATUS = 'A'
      And RI_RECEIVER_CLAUSE.CLAUSE_CODE = G_CLAUSE_CODE.CLAUSE_CODE
      And G_CLAUSE_CODE.BUSINESS_UNIT In (RI_RECEIVER_CLAUSE.BUSINESS_UNIT, 
      (Select G_BUSINESS_UNIT.PARENT_BU 
      From G_BUSINESS_UNIT 
      Where G_BUSINESS_UNIT.BUSINESS_UNIT =  RI_RECEIVER_CLAUSE.BUSINESS_UNIT
      And G_BUSINESS_UNIT.BUSINESS_UNIT_REV = 
      (Select MAX(GBU.BUSINESS_UNIT_REV)
      From G_BUSINESS_UNIT GBU
      Where GBU.BUSINESS_UNIT = RI_RECEIVER_CLAUSE.BUSINESS_UNIT))))
      Where Exists
      (Select G_CLAUSE_CODE.BUSINESS_UNIT
      From G_CLAUSE_CODE
      Where G_CLAUSE_CODE.R_STATUS = 'A'
      And RI_RECEIVER_CLAUSE.CLAUSE_CODE = G_CLAUSE_CODE.CLAUSE_CODE
      And G_CLAUSE_CODE.BUSINESS_UNIT In (RI_RECEIVER_CLAUSE.BUSINESS_UNIT, 
      (Select G_BUSINESS_UNIT.PARENT_BU 
      From G_BUSINESS_UNIT 
      Where G_BUSINESS_UNIT.BUSINESS_UNIT =  RI_RECEIVER_CLAUSE.BUSINESS_UNIT
      And G_BUSINESS_UNIT.BUSINESS_UNIT_REV = 
      (Select MAX(GBU.BUSINESS_UNIT_REV)
      From G_BUSINESS_UNIT GBU
      Where GBU.BUSINESS_UNIT = RI_RECEIVER_CLAUSE.BUSINESS_UNIT))))
      And RI_RECEIVER_CLAUSE.ORIG_BUSINESS_UNIT <> 
      (Select G_CLAUSE_CODE.BUSINESS_UNIT
      From G_CLAUSE_CODE
      Where G_CLAUSE_CODE.R_STATUS = 'A'
      And RI_RECEIVER_CLAUSE.CLAUSE_CODE = G_CLAUSE_CODE.CLAUSE_CODE
      And G_CLAUSE_CODE.BUSINESS_UNIT In (RI_RECEIVER_CLAUSE.BUSINESS_UNIT, 
      (Select G_BUSINESS_UNIT.PARENT_BU 
      From G_BUSINESS_UNIT 
      Where G_BUSINESS_UNIT.BUSINESS_UNIT =  RI_RECEIVER_CLAUSE.BUSINESS_UNIT
      And G_BUSINESS_UNIT.BUSINESS_UNIT_REV = 
      (Select MAX(GBU.BUSINESS_UNIT_REV)
      From G_BUSINESS_UNIT GBU
      Where GBU.BUSINESS_UNIT = RI_RECEIVER_CLAUSE.BUSINESS_UNIT))));
	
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