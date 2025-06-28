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
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE @cname  NVARCHAR(128);
        DECLARE constraint_cur CURSOR
          FOR select o.name constraint_name
          from sys.sysconstraints c 
          join sys.objects o ON o.object_id = c.constid
          where c.id = object_id('G_OPERATION_EXT')
          and col_name(c.id, c.colid) = 'APPLIES_TO_MFG_PLAN'
              
        OPEN constraint_cur;
        
        FETCH NEXT FROM constraint_cur INTO @cname;
        
        WHILE @@FETCH_STATUS = 0
        BEGIN
          EXEC('ALTER TABLE G_OPERATION_EXT DROP CONSTRAINT ' + @cname);
        
          FETCH NEXT FROM constraint_cur INTO @cname;
        END;
        
        CLOSE constraint_cur;
		    DEALLOCATE constraint_cur;
        -- DELETE THE CONSTRAINT FIRST  -ENDS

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