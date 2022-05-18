/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 06/xx/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Add new Q_FIELD and Q_TYPE_FIELDS for project description in ca and nc process
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @projectOrder int
select @filename = 'm2206xxb'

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
	
	-- Start Updating for APQ Process --

    select @cnt = count(1) from q_field where id = 1342;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (1342, 'PROJECT_DESCRIPTION', 'APQ_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;

    select @cnt = count(1) from q_type_fields where q_type = 'APQ' and q_field_id = 1342;
    if @cnt < 1
    BEGIN
	  SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'APQ_INFO_GROUP';
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
      VALUES ('APQ', 1342, @projectOrder + 1);
    End;
	
	-- End Updating for APQ Process --
	
	
	-- Start Updating for AM Process --
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end