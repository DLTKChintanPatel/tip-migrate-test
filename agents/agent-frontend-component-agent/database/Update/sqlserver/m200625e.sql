/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Travis Bemann
       date: 06/24/2020
      issue: TWJ-245
       desc: Added Location Comments to GT > Master / Process > Query Quick Find and GT > Process > Query Query Builder.
*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200625e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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
	
	select @res = count(1) from Q_TYPE_FIELDS where q_type = 'GT_PR' and Q_FIELD_ID = 895;
	if @res = 0 
	BEGIN
		insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
		values ('GT_PR', 895, 26, NULL, NULL, NULL, NULL);
	END

	select @res = count(1) from Q_TYPE_QUICKFIELD where q_type = 'GT_PR' and Q_FIELD_ID = 895;
	if @res = 0 
	BEGIN
		insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
		values ('GT_PR', 895, 55, NULL, NULL, NULL);
	END
	
	select @res = count(1) from Q_TYPE_QUICKFIELD where q_type = 'GT_MS' and Q_FIELD_ID = 895;
	if @res = 0 
	BEGIN
		insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
		values ('GT_MS', 895, 80, NULL, NULL, NULL);
	END

-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go