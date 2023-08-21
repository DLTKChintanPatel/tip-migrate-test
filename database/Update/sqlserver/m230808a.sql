/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 08/08/2023
   versions: WEB
   issue: 1906978
   desc: Add Column1, Column2, Column3 columns to RI_TRANSACT_HIST table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int

select @filename = 'm230808a'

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

	set @ex = dbo.columnExists('RI_TRANSACT_HIST', 'CUSTOM1');
	if @ex < 1
	begin
		ALTER TABLE RI_TRANSACT_HIST ADD CUSTOM1 NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('RI_TRANSACT_HIST', 'CUSTOM2');
	if @ex < 1
	begin
		ALTER TABLE RI_TRANSACT_HIST ADD CUSTOM2 NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('RI_TRANSACT_HIST', 'CUSTOM3');
	if @ex < 1
	begin
		ALTER TABLE RI_TRANSACT_HIST ADD CUSTOM3 NVARCHAR(50);
	end;		
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230808a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
if @res = 0
Begin

	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	UPDATE RI_TRANSACT_HIST SET CUSTOM1 = RT.CUSTOM1, CUSTOM2 = RT.CUSTOM2, CUSTOM3 = RT.CUSTOM3
		FROM RI_TRANSACT RT
		WHERE RT.RI_TRANSACT_SN = RI_TRANSACT_HIST.RI_TRANSACT_SN 
		AND RT.BUSINESS_UNIT = RI_TRANSACT_HIST.BUSINESS_UNIT
		AND RT.REVISION = RI_TRANSACT_HIST.REVISION;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  	execute update_end_step @p_update_filename = @filename;
	
end
go
