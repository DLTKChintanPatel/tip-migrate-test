/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 06/10/2021
   versions: 10.0.0.16
   issue: TWJ-1695
   desc:  Added new column ALLOW_USER_TO_EDIT_SRC_INSP to RI_PWADMIN to table and assign default Value 'T'
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210610a'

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

	
	set @ex = dbo.columnExists('RI_PWADMIN', 'ALLOW_USER_TO_EDIT_SRC_INSP');
    if @ex < 1
    begin
        ALTER table RI_PWADMIN add ALLOW_USER_TO_EDIT_SRC_INSP NVARCHAR(1) DEFAULT 'T';
    end;
	
	UPDATE RI_PWADMIN set ALLOW_USER_TO_EDIT_SRC_INSP = 'T' where ALLOW_USER_TO_EDIT_SRC_INSP is null;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
