/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 04/01/2022
   versions: 10.0.0.17
      issue: TWJ-7809
       desc: Update Deltek to use the generic table names.
 New Fields:

*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o220401d';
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
	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''ASL''
	  where TABLE_NAME = ''PO_APPROVED_SUPPLIER_LIST''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''ASL'')';
	  
	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''BOM''
	  where TABLE_NAME = ''MFG_BOM''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''BOM'')';

	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''COMMODITY''
	  where TABLE_NAME = ''COMM''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''COMMODITY'')';

	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''CUSTOMER''
	  where TABLE_NAME = ''CUST''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''CUSTOMER'')';

	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''CUSTOMER_SITE''
	  where TABLE_NAME = ''CUST_ADDR''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''CUSTOMER_SITE'')';
	  
	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''DEPARTMENT''
	  where TABLE_NAME = ''GENL_LAB_CAT''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''DEPARTMENT'')';

      Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''ITEM_MASTER_ITEM_TIME''
	  where TABLE_NAME = ''ITEM''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''ITEM_MASTER_ITEM_TIME'')';
    
      Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''ITEM_MASTER_CST_TIME''
	  where TABLE_NAME = ''ITEM_CST''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''ITEM_MASTER_CST_TIME'')';

      Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''ITEM_MASTER_PART_TIME''
	  where TABLE_NAME = ''PART''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''ITEM_MASTER_PART_TIME'')';	

      Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''PERSONNEL''
	  where TABLE_NAME = ''EMPL''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''PERSONNEL'')';

      Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''PO_LINE_HARD_NOTE_TABLE''
	  where TABLE_NAME = ''PO_HDR_NOTES''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''PO_LINE_HARD_NOTE_TABLE'')';	

      Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''PO_LINE_ITEM_TABLE''
	  where TABLE_NAME = ''PO_LN_ITEM''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''PO_LINE_ITEM_TABLE'')';	

      Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''PO_LINE_LN_NOTE_TABLE''
	  where TABLE_NAME = ''PO_LN_NOTES''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''PO_LINE_LN_NOTE_TABLE'')';	

      Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''PO_LINE_CLAUSE_TABLE''
	  where TABLE_NAME = ''PO_LN_CLAUSE''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''PO_LINE_CLAUSE_TABLE'')';	

      Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''PO_Clause_STD_TXT_TABLE''
	  where TABLE_NAME = ''STD_TEXT''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''PO_Clause_STD_TXT_TABLE'')';		  
	  
	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''PROJECT_ABBRV_TIME_STAMP''
	  where TABLE_NAME = ''INVT_ABBRV_CD''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''PROJECT_ABBRV_TIME_STAMP'')';

      Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''PROJECT_PROJ_TIME_STAMP''
	  where TABLE_NAME = ''PROJ''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''PROJECT_PROJ_TIME_STAMP'')';	  

	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''RECEIVER''
	  where TABLE_NAME = ''RECPT_HDR''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''RECEIVER'')';  
	  
	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''ROUTING''
	  where TABLE_NAME = ''ROUTING_HDR''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''ROUTING'')';
	  
	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''SNAssign''
	  where TABLE_NAME = ''MO_SERIAL_LOT''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''SNAssign'')';  

	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''VENDOR''
	  where TABLE_NAME = ''VEND''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''VENDOR'')';

	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''VENDOR_SITE''
	  where TABLE_NAME = ''VEND_ADDR''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''VENDOR_SITE'')';
	  
	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''WORK_CENTER''
	  where TABLE_NAME = ''WORKCENTER''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''WORK_CENTER'')'; 

      Insert Into G_HOST_TABLE_DATES (TABLE_NAME, DATE_MODIFIED, BUSINESS_UNIT)
      Select 'WO_PICK_LIST', DATE_MODIFIED, BUSINESS_UNIT
      From G_HOST_TABLE_DATES
      Where TABLE_NAME = 'MO_HDR'
      and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = 'WO_PICK_LIST');		

	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''WORK_ORDER''
	  where TABLE_NAME = ''MO_HDR''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''WORK_ORDER'')';
	  
	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''WORK_ORDER_BOM''
	  where TABLE_NAME = ''WO_MO_HDR''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''WORK_ORDER_BOM'')';  

	  Execute Immediate
	  'update G_HOST_TABLE_DATES set TABLE_NAME = ''WO_ROUTING''
	  where TABLE_NAME = ''MO_ROUTING''
	    and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''WO_ROUTING'')';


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
