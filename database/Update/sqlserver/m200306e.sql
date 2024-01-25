/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/06/2019
   versions: WEB
      issue: TQ-1936
       desc: New Table SFE_BATCH_TO_SERIAL_NUMS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200306e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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

	set @ex = dbo.tableExists('SFE_BATCH_TO_SERIAL_NUMS');
	if @ex < 1
	begin
		CREATE TABLE SFE_BATCH_TO_SERIAL_NUMS (
			SFE_BATCH_TO_SERIAL_NUMS_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			SFE_BATCH_RECORDS_PK numeric(10,0) NOT NULL,
			G_SERIAL_ASSIGN_PK numeric(10,0) NOT NULL,
			R_STATUS nvarchar(1) NOT NULL,
			DATE_MODIFIED datetime NOT NULL,
			WHO_MODIFIED nvarchar(8) NOT NULL,
			CONSTRAINT SFE_BATCH_TO_SERIAL_NUMS_PK PRIMARY KEY(SFE_BATCH_TO_SERIAL_NUMS_PK)
		);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go