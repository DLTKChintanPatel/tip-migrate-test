/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/19/2021
   versions: 10.0.0.16
      issue: TWJ-5850
       desc: Add CM_NUMBER and CM_STATUS in Document Management and Mfg Plan query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @currQFieldId int
DECLARE @currQbOrderId int
DECLARE @qOpId int
select @filename = 'm211019d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
    SET @currQFieldId = 1321;


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CM_NUMBER', 'DOC_GROUP', 'text', 'CM_RECORD.CMNUMBER', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'DM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('DM', @currQFieldId, 45, 'text', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
    


    select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CM_STATUS', 'DOC_GROUP', 'cmStatus', 'CM_RECORD.CM_STATUS', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'DM' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('DM', @currQFieldId, 46, 'cmStatus', NULL, NULL);
    END;      

    SET @currQFieldId = @currQFieldId + 1;
	
	select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CM_NUMBER', 'MANUFACTURING_PLAN_INFO_FIELDS', 'text', 'CM_RECORD.CMNUMBER', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'MANUFAC_PLAN' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('MANUFAC_PLAN', @currQFieldId, 16, 'MANUFACTURING_PLAN_INFO_FIELDS', 'text', NULL, NULL);
    END; 

    SET @currQFieldId = @currQFieldId + 1;
	
	select @cnt = count(1) from q_field where id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(@currQFieldId, 'CM_STATUS', 'MANUFACTURING_PLAN_INFO_FIELDS', 'cmStatus', 'CM_RECORD.CM_STATUS', 'F');
    END;


    select @cnt = count(1) from q_type_fields where q_type = 'MANUFAC_PLAN' and q_field_id = @currQFieldId;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('MANUFAC_PLAN', @currQFieldId, 17, 'MANUFACTURING_PLAN_INFO_FIELDS', 'cmStatus', NULL, NULL);
    END;  


    select @cnt = count(1) from q_join where join_table = 'CM_RECORD' and q_type = 'DM' and join_level = 1;
    if @cnt < 1
    BEGIN
        Insert into Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
        values ('CM_RECORD', 'DM', 'LEFT JOIN CM_RECORD ON CM_RECORD.CM_RECORD_PK = DM_DOCUMENT.CM_RECORD_PK', 1);
    END;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
