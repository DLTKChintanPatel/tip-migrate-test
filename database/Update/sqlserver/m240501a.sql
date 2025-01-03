/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: TIP Onsite
       date: 05/01/2024
   versions: 10.18.1
      issue: BUG 2127023
       desc: Increase the length of the CUSTOMER_STATE column in the CH_IDENTIFICATION table to 60 characters  
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240501a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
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

  set @ex = dbo.columnExists('CH_IDENTIFICATION', 'CUSTOMER_STATE');
  if @ex > 0
	  begin
		    ALTER TABLE CH_IDENTIFICATION ALTER COLUMN CUSTOMER_STATE nvarchar(60);
	  end;
	  
  set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'CUSTOMER_STATE');
  if @ex > 0
	  begin
		    ALTER TABLE CH_IDENTIFICATION_AUDIT ALTER COLUMN CUSTOMER_STATE nvarchar(60);
	  end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
