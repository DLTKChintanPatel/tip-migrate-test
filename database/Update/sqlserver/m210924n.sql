/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-5853
       desc: New Table CM_APPROVALS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210924n'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

	set @ex = dbo.tableExists('CM_APPROVALS');
	if @ex < 1
	begin

        CREATE TABLE CM_APPROVALS (
			CM_APPROVALS_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			CM_TYPE nvarchar(2) NOT NULL,
			GROUP_ID nvarchar(8) NOT NULL,
			ASMNT_ORDER numeric(10,0),
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			ORIG_BUSINESS_UNIT nvarchar(3) NOT NULL,
			LOCATE_CODE nvarchar(60),
			DATE_MODIFIED datetime,
			WHO_MODIFIED nvarchar(8),
			CONSTRAINT CM_APPROVALS_PK PRIMARY KEY (CM_APPROVALS_PK)
		);
	end;
	
	set @ex = dbo.indexExists('CM_APPROVALS', 'CM_APPROVALS001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX CM_APPROVALS001 ON CM_APPROVALS (CM_TYPE,GROUP_ID,LOCATE_CODE,BUSINESS_UNIT);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go