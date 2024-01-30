/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/18/2023
   versions: 10.0.0.17
      issue: TWJ-1754
       desc: Added Access To Business Unit in Quick find and Query Builder of TM Personnel.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm230518b'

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
	
	select @cnt = count(1) from q_field where id = 1414;
	if @cnt < 1
	BEGIN  
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1414, 'ACCESS_TO_BUSINESS_UNIT', 'TM_PERSONNEL_GROUP', 'text', 'TM_PERSONNEL_BUM.BUSINESS_UNIT');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1414 and q_type = 'TM_PM';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TM_PM', 1414, 19, NULL, NULL, NULL, NULL);
	End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_field_id = 1414 and q_type = 'TM_PM';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('TM_PM', 1414, 8, 'text');
	End;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
