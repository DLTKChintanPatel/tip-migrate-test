/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/11/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Add G_PROGRAM_CODE_REL_PK as an non-clustered unique index  in G_PROGRAM_CODE_REL table.
          Update CM_TYPE_HIST001 non-clustered unique index in CM_TYPE_HIST.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231011e'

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
	
	
    --G_PROGRAM_CODE_REL
	set @ex = dbo.indexExists('G_PROGRAM_CODE_REL', 'G_PROGRAM_CODE_REL_PK');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX G_PROGRAM_CODE_REL_PK ON G_PROGRAM_CODE_REL (G_PROGRAM_CODE_REL_PK);
	end;
	
	--CM_TYPE_HIST
	set @ex = dbo.indexExists('CM_TYPE_HIST', 'CM_TYPE_HIST001');
	if @ex >= 1
	begin
	    DROP INDEX CM_TYPE_HIST001 ON CM_TYPE_HIST;
	end;
	CREATE UNIQUE INDEX CM_TYPE_HIST001 ON CM_TYPE_HIST ( TYPE, TYPE_REV, BUSINESS_UNIT );

   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go