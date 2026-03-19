/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Asik Gazi
   date: 03/19/2026
   versions: 10.20
   issue: 2385423
   desc: Hotfix - ensure REQUIRE_REF_DESIG column exists in NC_TYPE and NC_TYPE_HIST.
         m260225a.sql was registered in SQL_UPDATE but the DDL did not execute on
         the target server. This script re-applies the same DDL idempotently.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm260319a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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

    -- NC_TYPE --
	set @ex = dbo.columnExists('NC_TYPE', 'REQUIRE_REF_DESIG');
	if @ex < 1
	begin
	  ALTER TABLE NC_TYPE ADD REQUIRE_REF_DESIG nvarchar(1) NOT NULL DEFAULT 'F';
	  PRINT 'Column REQUIRE_REF_DESIG added to NC_TYPE'
	end
	else
	begin
	  PRINT 'Column REQUIRE_REF_DESIG already exists in NC_TYPE'
	end;

    -- NC_TYPE_HIST --
	set @ex = dbo.columnExists('NC_TYPE_HIST', 'REQUIRE_REF_DESIG');
	if @ex < 1
	begin
	  ALTER TABLE NC_TYPE_HIST ADD REQUIRE_REF_DESIG nvarchar(1) NOT NULL DEFAULT 'F';
	  PRINT 'Column REQUIRE_REF_DESIG added to NC_TYPE_HIST'
	end
	else
	begin
	  PRINT 'Column REQUIRE_REF_DESIG already exists in NC_TYPE_HIST'
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
