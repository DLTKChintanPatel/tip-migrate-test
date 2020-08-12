/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 12/08/2020
   versions: 10.0.0.14
      issue: TWJ-606
       desc: Add new column NOTI_TEMPLT_ASSIGNED in tables CA_TYPE_EXT and CA_TYPE_EXT_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200812a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

	set @ex = dbo.columnExists('CA_TYPE_EXT', 'NOTI_TEMPLT_ASSIGNED');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT ADD NOTI_TEMPLT_ASSIGNED NVARCHAR(100) DEFAULT 'Default CA Escalation Template';
	end;

	set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'NOTI_TEMPLT_ASSIGNED');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT_HIST ADD NOTI_TEMPLT_ASSIGNED NVARCHAR(100) DEFAULT 'Default CA Escalation Template';
	end;

    UPDATE CA_TYPE_EXT SET NOTI_TEMPLT_ASSIGNED = 'Default CA Escalation Template' WHERE NOTI_TEMPLT_ASSIGNED IS NULL;

    UPDATE CA_TYPE_EXT_HIST SET NOTI_TEMPLT_ASSIGNED = 'Default CA Escalation Template' WHERE NOTI_TEMPLT_ASSIGNED IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go