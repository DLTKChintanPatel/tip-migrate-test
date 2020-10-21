/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 10/19/2020
   versions: 10.0.0.15
      issue: TWJ-1935
       desc: Changing default of APPLIES_TO_MFG_PLAN column and changing column values to 'T'
*/

DECLARE @filename varchar(10)
DECLARE @res int

select @filename = 'm201019c'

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
    IF OBJECT_ID('[DF__G_OPERATI__APPLI__3A8D6B76]', 'D') IS NOT NULL 
    Begin
        ALTER TABLE G_OPERATION_EXT DROP CONSTRAINT DF__G_OPERATI__APPLI__3A8D6B76;
        go


        ALTER TABLE G_OPERATION_EXT ADD CONSTRAINT DEFAULT_APPLIES_TO_MFG DEFAULT 'T' FOR APPLIES_TO_MFG_PLAN;
        go


        UPDATE G_OPERATION_EXT SET APPLIES_TO_MFG_PLAN = 'T';
    END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go