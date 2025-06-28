/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 06/01/2022
   versions: WEB
      issue: TWJ-8052
       desc: Create a temporary table G_SKILL_LEVEL_OVERRIDE_2 and move all G_SKILL_LEVEL_OVERRIDE table data to new table
	   		 Finally delete G_SKILL_LEVEL_OVERRIDE table and rename DM_CUSTOM_DATA_2 table as G_SKILL_LEVEL_OVERRIDE
			 We needed to do that because old table primary key column was not identity column
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220601b'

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
	set @ex = dbo.tableExists('G_SKILL_LEVEL_OVERRIDE_2');
	if @ex < 1
	begin
		
		CREATE TABLE G_SKILL_LEVEL_OVERRIDE_2 (
			SKILL_LEVEL_OVR_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			DATE_APPROVED datetime NOT NULL,
			WHO_APPROVED nvarchar(8) NOT NULL,
			OVERRIDDEN_FOR nvarchar(8) NOT NULL,
			MOD_LINK_FROM nvarchar(20) NOT NULL,
			MOD_LINK_PK numeric(10,0) NOT NULL,
			MOD_LINK_REV numeric(10,0) NULL,
			OVERRIDE_MTSN numeric(10,0) NOT NULL,
			OVERRIDE_ATTACHMENT_GRP numeric(10,0) NOT NULL
		);
	end;

end
go

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ex2 int
select @filename = 'm220601b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
if @res = 0
Begin

	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	set @ex = dbo.tableExists('G_SKILL_LEVEL_OVERRIDE_2');
	set @ex2 = dbo.tableExists('G_SKILL_LEVEL_OVERRIDE');
	if @ex >= 1 AND @ex2 >= 1
	begin
		INSERT INTO G_SKILL_LEVEL_OVERRIDE_2 (BUSINESS_UNIT, DATE_APPROVED, WHO_APPROVED, OVERRIDDEN_FOR, MOD_LINK_FROM, MOD_LINK_PK, MOD_LINK_REV, OVERRIDE_MTSN, OVERRIDE_ATTACHMENT_GRP)
		SELECT BUSINESS_UNIT, DATE_APPROVED, WHO_APPROVED, OVERRIDDEN_FOR, MOD_LINK_FROM, MOD_LINK_PK, MOD_LINK_REV, OVERRIDE_MTSN, OVERRIDE_ATTACHMENT_GRP
		FROM G_SKILL_LEVEL_OVERRIDE;
	end 
	
end
go


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220601b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
if @res = 0
Begin

	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	set @ex = dbo.tableExists('G_SKILL_LEVEL_OVERRIDE');
	if @ex >= 1
	begin
		DROP TABLE G_SKILL_LEVEL_OVERRIDE;
	end 
	
end
go


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220601b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
if @res = 0
Begin

	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	set @ex = dbo.tableExists('G_SKILL_LEVEL_OVERRIDE_2');
	if @ex >= 1
	begin
		ALTER TABLE G_SKILL_LEVEL_OVERRIDE_2
		ADD CONSTRAINT SKILL_LEVEL_OVR_PK PRIMARY KEY(SKILL_LEVEL_OVR_PK);
		
		EXEC sp_rename 'G_SKILL_LEVEL_OVERRIDE_2', 'G_SKILL_LEVEL_OVERRIDE';
	end 

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  	execute update_end_step @p_update_filename = @filename;
	
end
go
