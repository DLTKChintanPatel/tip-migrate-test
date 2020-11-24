/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/11/2020
   versions: 10.0.0.15
      issue: TWJ-246
       desc: Change Label_Ip_Insp table's Accepted_qty to Qty_accepted.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201111d'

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
	

	set @ex = dbo.columnExists('LABEL_IP_INSP', 'ACCEPTED_QTY');
	if @ex = 1
	begin
		EXEC sp_rename 'LABEL_IP_INSP.ACCEPTED_QTY', 'QTY_ACCEPTED', 'COLUMN';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go