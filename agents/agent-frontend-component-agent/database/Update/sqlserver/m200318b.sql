/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/18/2020
   versions: WEB
      issue: 
       desc: Drop column from table NC_TYPE_EXT and NC_TYPE_EXT_HIST
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ti int
select @filename = 'm200318b'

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
	IF COL_LENGTH('NC_TYPE_EXT','PO_VALIDATE') IS NOT NULL
	  ALTER TABLE NC_TYPE_EXT DROP COLUMN PO_VALIDATE;
	
    IF COL_LENGTH('NC_TYPE_EXT','NC_RELEASE_VALIDATE') IS NOT NULL
	  ALTER TABLE NC_TYPE_EXT DROP COLUMN NC_RELEASE_VALIDATE;
	
    IF COL_LENGTH('NC_TYPE_EXT_HIST','PO_VALIDATE') IS NOT NULL
	  ALTER TABLE NC_TYPE_EXT_HIST DROP COLUMN PO_VALIDATE;
	
    IF COL_LENGTH('NC_TYPE_EXT_HIST','NC_RELEASE_VALIDATE') IS NOT NULL
	  ALTER TABLE NC_TYPE_EXT_HIST DROP COLUMN NC_RELEASE_VALIDATE;

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
