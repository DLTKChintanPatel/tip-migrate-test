/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/02/2020
   versions: 10.0.0.15
      issue: TWJ-1702
       desc: SRR Eng Rev - RI Process -> Inspection process approval completion prior to overall inspection completion.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201102a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

    select @cnt = count(1) from q_field where id = 956;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (956, 'APPROVED_BY', 'RI_INFO_GROUP', 'text', 'RI_RECORD.APPROVED_BY', 'F');
    End;

    select @cnt = count(1) from q_type_fields where q_type = 'RI' and q_field_id = 956;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER , GROUPING_KEY , Q_OP_GROUP_NAME, MODAL_NAME )
      VALUES ('RI', 956, 11, 'RI_INFO_GROUP', 'textfind', 'approvalFindForm');
    End;

    select @cnt = count(1) from q_field where id = 957;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (957, 'DATE_APPROVED', 'RI_INFO_GROUP', 'date', 'RI_RECORD.DATE_APPROVED', 'F');
    End;

    select @cnt = count(1) from q_type_fields where q_type = 'RI' and q_field_id = 957;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER , GROUPING_KEY , Q_OP_GROUP_NAME )
      VALUES ('RI', 957, 73, 'RI_INFO_GROUP', 'date');
    End;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
