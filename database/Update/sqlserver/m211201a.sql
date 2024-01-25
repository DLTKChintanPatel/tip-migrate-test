/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/01/2021
   versions: 10.0.0.16
      issue: TWJ-5723
       desc: Setting default value 'T' to column APPLIES_TO_NC of G_OPERATION and G_OPERATION_HIST table and updating all existing records of G_OPERATION table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211201a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

    set @cnt = dbo.columnExists('G_OPERATION', 'APPLIES_TO_NC');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_OPERATION' and column_name = 'APPLIES_TO_NC' and column_default is not null))
		begin
			ALTER TABLE G_OPERATION ADD DEFAULT ('T') FOR APPLIES_TO_NC;
		end;
	end;

    set @cnt = dbo.columnExists('G_OPERATION_HIST', 'APPLIES_TO_NC');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_OPERATION_HIST' and column_name = 'APPLIES_TO_NC' and column_default is not null))
		begin
			ALTER TABLE G_OPERATION_HIST ADD DEFAULT ('T') FOR APPLIES_TO_NC;
		end;
	end;

    set @cnt = dbo.columnExists('G_OPERATION', 'APPLIES_TO_NC');
	if @cnt > 0
	begin
       UPDATE G_OPERATION SET APPLIES_TO_NC = 'T';
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go