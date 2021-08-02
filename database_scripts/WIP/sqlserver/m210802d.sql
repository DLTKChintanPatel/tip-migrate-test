/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/02/2021
   versions: WEB
      issue: TWJ-3411
       desc: G_CHAR_MANAGEMENT_DRAWING table's File name Drawing file's Nullability Changes.
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210802d'
DECLARE @ex int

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

	set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_DRAWING', 'DRAWING_FILE');
	if @ex > 0
	begin
		ALTER TABLE G_CHAR_MANAGEMENT_DRAWING ALTER COLUMN DRAWING_FILE varbinary(MAX) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_DRAWING', 'FILE_NAME');
	if @ex > 0
	begin
		ALTER TABLE G_CHAR_MANAGEMENT_DRAWING ALTER COLUMN FILE_NAME NVARCHAR(255) NULL;
	end;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
