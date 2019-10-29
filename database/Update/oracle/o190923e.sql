/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Munish Oberoi
       date: 09/23/2019
   versions: 10.0.0.06
      issue: Make the object name generic and consistent between interfaces.
       desc: 
 New Fields:

*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190923e';
  res := update_begin_step(filename, '10.0.0.06');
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
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''BOM''
		where TABLE_NAME = ''BOM_BILL_OF_MATERIALS''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''BOM'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''COMMODITY''
		where TABLE_NAME = ''MTL_CAT_COMM_CODE''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''COMMODITY'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''CONTRACT''
		where TABLE_NAME = ''PA_PROJECTS_ALL''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''CONTRACT'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''CUSTOMER''
		where TABLE_NAME = ''RA_HCUSTOMERS''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''CUSTOMER'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''CUSTOMER_SITE''
		where TABLE_NAME = ''RA_ADDRESSES_MORG''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''CUSTOMER_SITE'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''CUSTOMER_PHONE''
		where TABLE_NAME = ''RA_HCUSTOMERS_PHONE''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''CUSTOMER_PHONE'')';

		Execute Immediate  
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''CUSTOMER_SITE_CONTACT''
		where TABLE_NAME = ''RA_HCONTACTS''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''CUSTOMER_SITE_CONTACT'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''ITEM_MASTER''
		where TABLE_NAME = ''MTL_SYSTEM_ITEMS''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''ITEM_MASTER'')';

		Execute Immediate  
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''PURCHASE_ORDER''
		where TABLE_NAME = ''PO_LINES_ALL''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''PURCHASE_ORDER'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''RECEIVER_LOCATION''
		where TABLE_NAME = ''HR_LOCATIONS_ALL''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''RECEIVER_LOCATION'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''INTERNAL_RECEIVER''
		where TABLE_NAME = ''INTERNAL_RCV_TRANSACTIONS''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''INTERNAL_RECEIVER'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''RECEIVER''
		where TABLE_NAME = ''RCV_TRANSACTIONS''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''RECEIVER'')';  

		Execute Immediate  
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''REPAIR_ORDER''
		where TABLE_NAME = ''CSD_REPAIRS''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''REPAIR_ORDER'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''ROUTING''
		where TABLE_NAME = ''BOM_RTG_CURRENT_REV_VIEW''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''ROUTING'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''VENDOR''
		where TABLE_NAME = ''PO_VENDORS''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''VENDOR'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''VENDOR_SITE''
		where TABLE_NAME = ''PO_VENDOR_SITES_ALL''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''VENDOR_SITE'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''VENDOR_SITE_CONTACT''
		where TABLE_NAME = ''PO_VENDOR_SITE_CONTACTS''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''VENDOR_SITE_CONTACT'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''WORK_ORDER''
		where TABLE_NAME = ''WIP_DISCRETE_JOBS''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''WORK_ORDER'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''WO_ROUTING''
		where TABLE_NAME = ''BOM_OPERATIONAL_ROUTINGS_V''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''WO_ROUTING'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''WO_SN_ASSIGN_OP''
		where TABLE_NAME = ''WO_SNASSIGN_OP''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''WO_SN_ASSIGN_OP'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''ASL''
		where TABLE_NAME = ''PO_APPROVED_SUPPLIER_LIST''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''ASL'')';

		Execute Immediate
		'update G_HOST_TABLE_DATES set TABLE_NAME = ''ASL_STATUS''
		where TABLE_NAME = ''PO_ASL_STATUSES''
		  and not exists (select 1 from G_HOST_TABLE_DATES where TABLE_NAME = ''ASL_STATUS'')';
		  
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