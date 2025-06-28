/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/15/2019
   versions: WEB
      issue: TQ-1183
       desc: Add new query field for SFE Work Order
 New Fields: PRIORITY	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191016a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	-- insert new field for Sfe Work order query builder; setting the ID as max ID in t_gd_ots + 1 i.e 872
	INSERT INTO Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD,FORCE_UPPER)
	VALUES (872,'PRIORITY','SFE_WO_GROUP','SFEpriority','SFE_PRIORITY.PRIORITY','T');

	-- insert the field into type field and set the order
	INSERT INTO Q_TYPE_FIELDS (Q_TYPE,Q_FIELD_ID,Q_ORDER,GROUPING_KEY,Q_OP_GROUP_NAME)
	VALUES ('SFE_WO',872,251,'SFE_WO_GROUP','SFEpriority');

	-- insert the field into operation group and sql to fetch the choices for the field
	INSERT INTO Q_OP_GROUP (NAME,QUERY)
	VALUES ('SFEpriority','SELECT PRIORITY as "VAL" FROM SFE_WORK_ORDER_PRIORITY where business_unit in (:buList) and r_status = ''A'' ORDER BY PRIORITY_SEQUENCE');

	-- allowed operations, setting the ID to the max + 1; the max ID in t_gd_ots was 305
	INSERT INTO Q_OPERATION (ID,DISPLAY_KEY,Q_OP_GROUP_NAME,TEMPLATE,VALUE_TYPE,VALUE_ALLOWED)
	VALUES ('306','WHICH_IS_BLANK','SFEpriority','(col is null or col = '''')','text','F');

	INSERT INTO Q_OPERATION (ID,DISPLAY_KEY,Q_OP_GROUP_NAME,TEMPLATE,VALUE_TYPE,VALUE_ALLOWED)
	VALUES ('307','EQUALS','SFEpriority','col = ''snip''','choice','T');

	execute update_end_step @p_update_filename = @filename;
end
go



