/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/04/2020
   versions: 10.0.0.15
      issue: TWJ-1755
       desc: TIPWEB GT Module - Tool Serial Number or Manufacturer are not among the basic Query drop down menu.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201104b'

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

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 549;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER , GROUPING_KEY , Q_OP_GROUP_NAME )
		VALUES ('GT_PR', 549, 27, 'GT_PROCESS_GROUP', 'text');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_PR' and Q_FIELD_ID = 550;
    if @cnt < 1
    BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER , GROUPING_KEY , Q_OP_GROUP_NAME )
		VALUES ('GT_PR', 550, 28, 'GT_PROCESS_GROUP', 'text');
    End;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
