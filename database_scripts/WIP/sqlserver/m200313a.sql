/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/13/2020
   versions: WEB
      issue: 
       desc: Add RESTRICT_ACCESS_AUDIT_TRAIL and RESTRICT_ACCESS_LABEL_PRINT in table AC_SECURITY_GROUP
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200313a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	ALTER TABLE AC_SECURITY_GROUP ADD RESTRICT_ACCESS_AUDIT_TRAIL NVARCHAR(1) NOT NULL DEFAULT 'F';

    ALTER TABLE AC_SECURITY_GROUP ADD RESTRICT_ACCESS_LABEL_PRINT NVARCHAR(1) NOT NULL DEFAULT 'F';

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
