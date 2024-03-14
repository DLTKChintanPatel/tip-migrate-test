/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 10/19/2023
   versions: 10.0.0.18
      issue: TFS - 2025447
       desc: Added Access To First Name and Last Name in Quick find of TM Personnel to Skill Relation.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231019a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.18';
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
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_field_id = 655 and q_type = 'TM_PTS';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('TM_PTS', 655, 5, 'text');
	End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_field_id = 656 and q_type = 'TM_PTS';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('TM_PTS', 656, 6, 'text');
	End;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
