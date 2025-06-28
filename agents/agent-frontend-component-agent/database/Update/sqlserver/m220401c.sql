/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 04/01/2022
   versions: 10.0.0.17
      issue: TWJ-7625
       desc: Add new Q_FIELD and Q_TYPE_FIELDS for project description in ca and nc process
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm220401c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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

    select @cnt = count(1) from q_field where id = 1340;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (1340, 'PROJECT_DESCRIPTION', 'CA_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;

    select @cnt = count(1) from q_type_fields where q_type = 'CA' and q_field_id = 1340;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER  )
      VALUES ('CA', 1340, 34);
    End;
	
	select @cnt = count(1) from q_field where id = 1341;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (1341, 'PROJECT_DESCRIPTION', 'NC_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;

    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = 1341;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER  )
      VALUES ('NC', 1341, 43);
    End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
