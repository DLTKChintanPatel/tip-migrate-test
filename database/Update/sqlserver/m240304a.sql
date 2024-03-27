/*
   Quality Database Modification SQL Script
   Copyright (C) DELTEK + TIP Technologies, Inc. 1989-2024
    mods by: Noah Ratzburg
       date: 03/04/2024
   versions: WEB
      issue: 2062767
       desc: Update G_SAMPLE_PLANS TIP_DEFAULT field. Default for TIP_DEFAULT should be 'F' not NULL.
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm240304a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.18.1';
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
	
	UPDATE G_SAMPLE_PLANS
	SET TIP_DEFAULT = 'F'
	WHERE TIP_DEFAULT IS NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end
go
