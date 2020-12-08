/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/08/2019
   versions: WEB
      issue: 
       desc: Add new field in G_ITEM_MASTER_EXT and TCM_SETUP
 New Fields: SEND_BUYER_MAT_OVER_CONS_NOTIF, MATL_OVER_CONS_NOTIF_TEMPLATE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190908c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
	IF COL_LENGTH('G_ITEM_MASTER_EXT','SEND_BUYER_MAT_OVER_CONS_NOTIF') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD SEND_BUYER_MAT_OVER_CONS_NOTIF NVARCHAR(1);
    
	set @ex = dbo.columnExists('TCM_SETUP', 'MATL_OVER_CONS_NOTIF_TEMPLATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_SETUP ADD MATL_OVER_CONS_NOTIF_TEMPLATE NVARCHAR(100);	
	end;

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190908c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE G_ITEM_MASTER_EXT SET SEND_BUYER_MAT_OVER_CONS_NOTIF = 'F' WHERE SEND_BUYER_MAT_OVER_CONS_NOTIF IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go