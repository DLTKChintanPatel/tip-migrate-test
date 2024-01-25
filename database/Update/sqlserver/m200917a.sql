/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/17/2020
   versions: 10.0.0.15
      issue: TWJ-1008
      desc: Create new table IP_TYPE_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200917a'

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
	

	set @ex = dbo.tableExists('IP_TYPE_EXT');
	if @ex < 1
	begin
		CREATE TABLE IP_TYPE_EXT (
			IP_TYPE_PK NUMERIC(10,0) NOT NULL,
			TYPE_CODE NVARCHAR(10) NOT NULL,
			TYPE_REV NUMERIC(10,0) NOT NULL,
			BUSINESS_UNIT NVARCHAR(3)  NOT NULL,
			INVOKE_TRACEABILITY_CONTROL_IP NVARCHAR(1) DEFAULT 'P' NOT NULL,
			CONSTRAINT IP_TYPE_EXT_PK PRIMARY KEY (IP_TYPE_PK)
		);
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go