/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/13/2020
   versions: WEB
      issue: TWJ-1839
       desc: New Table G_MOTD_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201013c'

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

	set @ex = dbo.tableExists('G_MOTD_EXT');
	if @ex < 1
	begin
		CREATE TABLE G_MOTD_EXT (
			MOTD_SN numeric(10,0) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			G_MOTD_PK numeric(10,0) NOT NULL,
			APPLIES_TO_APQ nvarchar(1) NOT NULL,
			CONSTRAINT G_MOTD_EXT_PK PRIMARY KEY (G_MOTD_PK)
		);
	end;
	
	set @ex = dbo.indexExists('G_MOTD_EXT', 'G_MOTD_EXT001');
	if @ex < 1
	begin
		CREATE  UNIQUE INDEX G_MOTD_EXT001 ON G_MOTD_EXT (  MOTD_SN , BUSINESS_UNIT );
	end;

	set @ex = dbo.tableExists('G_MOTD_EXT');
	if @ex = 1
	begin
		INSERT INTO G_MOTD_EXT (MOTD_SN, BUSINESS_UNIT, G_MOTD_PK, APPLIES_TO_APQ) 
			SELECT MOTD_SN, BUSINESS_UNIT, G_MOTD_PK, 'F' FROM G_MOTD
			WHERE G_MOTD_PK NOT IN (SELECT G_MOTD_PK FROM G_MOTD_EXT)
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go