/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 10/02/2024
   versions: 10.19
   issue: 2211682
   desc: Add columns CHANGE_COMMENTS_MTSN and ATTACH_GRP_CHANGE_COMMENTS in G_WORK_ORDERS and G_WORK_ORDERS_AUDIT tables.
*/

DECLARE @filename varchar(10)
select @filename = 'm241002a-in-dev'
DECLARE @res int

DECLARE @ex int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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

    SET @ex = dbo.columnExists('G_WORK_ORDERS', 'CHANGE_COMMENTS_MTSN');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_WORK_ORDERS ADD CHANGE_COMMENTS_MTSN numeric(10,0);
	END;

	SET @ex = dbo.columnExists('G_WORK_ORDERS', 'ATTACH_GRP_CHANGE_COMMENTS');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_WORK_ORDERS ADD ATTACH_GRP_CHANGE_COMMENTS numeric(10,0);
	END;

    SET @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'CHANGE_COMMENTS_MTSN');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD CHANGE_COMMENTS_MTSN numeric(10,0);
	END;

     SET @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'ATTACH_GRP_CHANGE_COMMENTS');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD ATTACH_GRP_CHANGE_COMMENTS numeric(10,0);
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go