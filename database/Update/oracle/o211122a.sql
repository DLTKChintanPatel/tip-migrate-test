/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Riley
       date: 11/22/2021
   versions: 10.0.0.16
      issue: TWJ-6276
       desc: Increasing Purchase Type to 4 characters
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211122a';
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
		
        
        Execute Immediate 'alter table STG_PO_LINE_ITEM modify PURCHASE_TYPE varchar2(4 char)';
		
		Execute Immediate 'alter table RI_PO_LINE_ITEM modify PURCHASE_TYPE varchar2(4 char)';
		
		Execute Immediate 'alter table RI_PO_LINE_ITEM_AUDIT modify PURCHASE_TYPE varchar2(4 char)';
       
	  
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