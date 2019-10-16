/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 15/10/2019
   versions: WEB
      issue: TQ-1183
       desc: Add new query field for SFE Work Order
 New Fields: PRIORITY	
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191016a';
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
	  
	  -- insert new field for Sfe Work order query builder; setting the ID as max ID in t_gd_ots + 1 i.e 872
	  Execute Immediate
	  'INSERT INTO Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD,FORCE_UPPER)
		VALUES (872,''PRIORITY'',''SFE_WO_GROUP'',''SFEpriority'',''SFE_PRIORITY.PRIORITY'',''T'')';
		
		
	  -- insert the field into type field and set the order
	  Execute Immediate
	  'INSERT INTO Q_TYPE_FIELDS (Q_TYPE,Q_FIELD_ID,Q_ORDER,GROUPING_KEY,Q_OP_GROUP_NAME)
		VALUES (''SFE_WO'',872,251,''SFE_WO_GROUP'',''SFEpriority'')';
		
		
	  -- insert the field into operation group and sql to fetch the choices for the field	  
	  Execute Immediate
	  'INSERT INTO Q_OP_GROUP (NAME,QUERY)
		VALUES (''SFEpriority'',''SELECT PRIORITY as "VAL" FROM SFE_WORK_ORDER_PRIORITY where business_unit in (:buList) and r_status = ''A'' ORDER BY PRIORITY_SEQUENCE'')';
		
	  -- allowed operations, setting the ID to the max + 1; the max ID in t_gd_ots was 305
	  Execute Immediate
	  'INSERT INTO Q_OPERATION (ID,DISPLAY_KEY,Q_OP_GROUP_NAME,TEMPLATE,VALUE_TYPE,VALUE_ALLOWED)
		VALUES (''306'',''WHICH_IS_BLANK'',''SFEpriority'',''(col is null or col = '''')'',''text'',''F'')';		
		
	  
	  Execute Immediate
	  'INSERT INTO Q_OPERATION (ID,DISPLAY_KEY,Q_OP_GROUP_NAME,TEMPLATE,VALUE_TYPE,VALUE_ALLOWED)
		VALUES (''307'',''EQUALS'',''SFEpriority'',''col = ''snip'''',''choice'',''T'')';

		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
