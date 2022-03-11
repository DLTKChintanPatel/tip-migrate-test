/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 03/11/2022
   versions: 10.0.0.17
   issue: TWJ-7641
   desc:  Create new table G_CHAR_MNGMNT_PART_NUM_REL if not exists
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220311c'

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
	set @ex = dbo.tableExists('G_CHAR_MNGMNT_PART_NUM_REL');
	if @ex < 1
	begin
		CREATE TABLE G_CHAR_MNGMNT_PART_NUM_REL (
            PART_NUMBER nvarchar(50) NOT NULL,
            PART_REVISION nvarchar(20) NULL,
            G_CHAR_MANAGEMENT_PK numeric(10,0) NOT NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
			G_CHAR_MNGMNT_PART_NUM_REL_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
            CONSTRAINT G_CHAR_MNGMNT_PART_NUM_REL_PK PRIMARY KEY (G_CHAR_MNGMNT_PART_NUM_REL_PK)
		);
	end;
	

	set @ex = dbo.indexExists('G_CHAR_MNGMNT_PART_NUM_REL', 'G_CHAR_MNGMNT_PART_NUM_REL001');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX G_CHAR_MNGMNT_PART_NUM_REL001 ON G_CHAR_MNGMNT_PART_NUM_REL (PART_NUMBER, PART_REVISION, G_CHAR_MANAGEMENT_PK,BUSINESS_UNIT);
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go