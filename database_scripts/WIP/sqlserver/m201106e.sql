/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/06/2020
   versions: 10.0.0.15
      issue: TWJ-1017
       desc: Drop original DM_CUSTOM_DATA and rename the copy version
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201106e'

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
	set @ex = dbo.tableExists('DM_CUSTOM_DATA_2');
	if @ex >= 1
	begin
		ALTER TABLE DM_CUSTOM_DATA_2
		ADD CONSTRAINT DM_CUSTOM_DATA_PK PRIMARY KEY(DM_CUSTOM_DATA_PK);
		
		EXEC sp_rename 'DM_CUSTOM_DATA_2', 'DM_CUSTOM_DATA';
	end 
	
end
go