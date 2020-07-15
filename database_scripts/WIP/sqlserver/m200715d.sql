/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2020
    versions: 10.0.0.14
      issue: TWJ-532
       desc: Add ENTID_LD_DO_DAAC, ENTID_UN_DUNS, ENTID_D_CAGE_CODE columns to STG_VENDOR_SITES table and update Supplier Master Maintence tab's query fields and remove redundant fields
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200715d'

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
	
	set @ex = dbo.columnExists('STG_VENDOR_SITES', 'ENTID_LD_DO_DAAC');
	if @ex < 1
	begin
    ALTER TABLE STG_VENDOR_SITES ADD ENTID_LD_DO_DAAC NVARCHAR(10) NULL;
	end;

	set @ex = dbo.columnExists('STG_VENDOR_SITES', 'ENTID_UN_DUNS');
	if @ex < 1
	begin
    ALTER TABLE STG_VENDOR_SITES ADD ENTID_UN_DUNS NVARCHAR(10) NULL;
	end;
	
	set @ex = dbo.columnExists('STG_VENDOR_SITES', 'ENTID_D_CAGE_CODE');
	if @ex < 1
	begin
    ALTER TABLE STG_VENDOR_SITES ADD ENTID_D_CAGE_CODE NVARCHAR(10) NULL;
	end;
	
	select @cnt = count(1) from Q_FIELD where id = '324';
	if @cnt = 1
	BEGIN
		UPDATE Q_FIELD SET DISPLAY_KEY = 'ENTID_D_CAGE_CODE', Q_OP_GROUP_NAME = 'text', DB_FIELD = 'G_VENDOR_SITES.ENTID_D_CAGE_CODE' WHERE ID = 324;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '326';
	if @cnt = 1
	BEGIN
		UPDATE Q_FIELD SET DISPLAY_KEY = 'ENTID_LD_DO_DAAC', Q_OP_GROUP_NAME = 'text', DB_FIELD = 'G_VENDOR_SITES.ENTID_LD_DO_DAAC' WHERE ID = 326;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '328';
	if @cnt = 1
	BEGIN
		UPDATE Q_FIELD SET DISPLAY_KEY = 'ENTID_UN_DUNS', Q_OP_GROUP_NAME = 'text', DB_FIELD = 'G_VENDOR_SITES.ENTID_UN_DUNS' WHERE ID = 328;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '325';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 325;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '327';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 327;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '329';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 329;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '330';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 330;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '331';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 331;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '332';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 332;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '333';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 333;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '334';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 334;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '335';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 335;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '336';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 336;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '337';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 337;
	End
	
	select @cnt = count(1) from Q_FIELD where id = '338';
	if @cnt = 1
	BEGIN
		DELETE FROM Q_FIELD WHERE ID = 338;
	End
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go