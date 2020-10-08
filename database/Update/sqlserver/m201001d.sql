/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 10/01/2020
   versions: 10.0.0.15
      issue: TWJ-1041
       desc: New table G_APPR_REJECT, updates to CA_TYPE_EXT and CA_TYPE_EXT_HIST, and new MD menu item access.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201001d'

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

    set @ex = dbo.indexExists('G_APPR_REJECT', 'G_APPR_REJECT001');
	if @ex < 1
	begin
	  CREATE UNIQUE INDEX G_APPR_REJECT001 ON G_APPR_REJECT (APPR_REJECT_REASON, BUSINESS_UNIT);
    end;


	set @ex = dbo.columnExists('CA_TYPE_EXT', 'REQ_APPR_REJECT_COMMENT');
	if @ex < 1
	begin
	  ALTER TABLE CA_TYPE_EXT ADD REQ_APPR_REJECT_COMMENT nvarchar(1) DEFAULT 'N' WITH VALUES;
	end;

	set @ex = dbo.columnExists('CA_TYPE_EXT', 'REQ_APPR_REJECT_REASON');
	if @ex < 1
	begin
	  ALTER TABLE CA_TYPE_EXT ADD REQ_APPR_REJECT_REASON nvarchar(1) DEFAULT 'N' WITH VALUES;
	end;

	set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'REQ_APPR_REJECT_COMMENT');
	if @ex < 1
	begin
	  ALTER TABLE CA_TYPE_EXT_HIST ADD REQ_APPR_REJECT_COMMENT nvarchar(1) DEFAULT 'N' WITH VALUES;
	end;

	set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'REQ_APPR_REJECT_REASON');
	if @ex < 1
	begin
	  ALTER TABLE CA_TYPE_EXT_HIST ADD REQ_APPR_REJECT_REASON nvarchar(1) DEFAULT 'N' WITH VALUES;
	end;

	select @ex = count(1) from AC_MENU_WEB where MENU_ID = 1091
	if @ex < 1
	begin
	  INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
      VALUES (1091, 'MD', 70, 953, 'F', 'frmApprReject', 'APPROVAL_REJECTION_REASON');
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go