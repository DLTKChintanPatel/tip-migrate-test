/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 09/10/2019
   versions: WEB
      issue: 
       desc: update flag so that wherever part number is used, it is forced to upper case for query

			46	PART_NUMBER	AUDIT_INFO_GROUP	text	AM_AUDIT_TO_PN.PART_NUMBER	F
			67	PART_NUMBER	CA_INFO_GROUP	text	CORRECT.CA_PN	F
			98	PART_NUMBER	SI_INFO_GROUP	text	RI_RECORD.PART_NUMBER	F
			116	PART_NUMBER	NC_INFO_GROUP	text	NONCONFORM.NC_PN	F
			166	PART_NUMBER	SFE_WO_GROUP	text	G_WORK_ORDERS.PART_NUMBER	F
			192	PART_NUMBER	SFE_TI_GROUP	text	SN_TRANS_CURR.PART_NUMBER	F
			433	PART_NUMBER	RELATIONS_GROUP	text	G_DM_ITEM_MASTER_REL.PART_NUMBER	F
			475	PART_NUMBER	PROD_GROUP	text	CH_PRODUCT.PART_NUMBER	F
			524	PART_NUMBER	IP_GROUP	text	IP_RECORD.PART_NUMBER	F
			758	PART_NUMBER	TCM_INFO_GROUP	text	G_ITEM_MASTER.PART_NUMBER	F
			777	PART_NUMBER	TCM_VIEW_TRANS_INFO_GROUP	text	RI_PO_LINE_ITEM.PART_NUMBER	F
			822	PART_NUMBER	MANUFAC_PLAN_INFO_GROUP	text	G_MANUFACTURING_PLAN.PART_NUMBER	F 
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190910c';
  res := update_begin_step(filename, '10.0.0.05');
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
	  'UPDATE Q_FIELD 
		SET FORCE_UPPER = ''T''
		WHERE ID IN (46, 67, 98, 116, 166, 192, 433, 475, 524, 758, 777, 822 )';
	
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