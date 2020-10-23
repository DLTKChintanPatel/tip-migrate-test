/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 10/19/2020
   versions: 10.0.0.15
      issue: TWJ-1935
       desc: Changing APPLIES_TO_MFG_PLAN column to APPLIES_TO_MFG and changing column default and values to 'T'
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int

select @filename = 'm201023a'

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

        IF EXISTS(SELECT * FROM SYS.OBJECTS WHERE TYPE = 'D' AND NAME = 'DF__G_OPERATI__APPLI__3A8D6B76')
		begin
		  ALTER TABLE G_OPERATION_EXT DROP CONSTRAINT DF__G_OPERATI__APPLI__3A8D6B76;
		end;
		
		IF EXISTS(SELECT * FROM SYS.OBJECTS WHERE TYPE = 'D' AND NAME = 'DF__G_OPERATI__APPLI__27A4B434')
		begin
		  ALTER TABLE G_OPERATION_EXT DROP CONSTRAINT DF__G_OPERATI__APPLI__27A4B434;
		end;
		

        set @ex = dbo.columnExists('G_OPERATION_EXT ', 'APPLIES_TO_MFG_PLAN');
        if @ex > 0
        begin
          ALTER TABLE G_OPERATION_EXT DROP COLUMN APPLIES_TO_MFG_PLAN;
        end
        
        
        set @ex = dbo.columnExists('G_OPERATION_EXT ', 'APPLIES_TO_MFG');
        if @ex < 1
        begin
          ALTER TABLE G_OPERATION_EXT ADD APPLIES_TO_MFG NVARCHAR(1)
          CONSTRAINT DEFAULT_APPLIES_TO_MFG DEFAULT 'T' NOT NULL;
        end


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go