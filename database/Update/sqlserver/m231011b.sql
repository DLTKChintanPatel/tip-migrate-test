/*
 * 
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/11/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to column in GT_CAL_RESULT and G_ROUTE_CODE tables;
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231011b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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
	
	-- TABLE: GT_CAL_RESULT, Setting default value to column IS_TEXT_REVISED
  set @cnt = dbo.columnExists('GT_CAL_RESULT', 'IS_TEXT_REVISED');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'GT_CAL_RESULT' and column_name = 'IS_TEXT_REVISED' and column_default is not null))
		begin
			ALTER TABLE GT_CAL_RESULT  ADD DEFAULT ('F') FOR IS_TEXT_REVISED;
		end;
	end;

  ---- TABLE: G_ROUTE_CODE, The default value of SUPERSEDE_PREV column is already 'F' (no change needed)

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go