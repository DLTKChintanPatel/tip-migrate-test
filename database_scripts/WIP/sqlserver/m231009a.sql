/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 10/09/2023
   versions: 10.17.1
      issue: DB compare mismatch
       desc: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231009a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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
	
	SET @ex = dbo.indexExists('G_PROGRAM_CODE_REL_AUDIT', 'G_PROGRAM_CODE_REL_AUDIT_PK');
    IF @ex > 0
    BEGIN
        DROP INDEX G_PROGRAM_CODE_REL_AUDIT.G_PROGRAM_CODE_REL_AUDIT_PK;
    END;
    
    SET @ex = dbo.indexExists('G_PROGRAM_CODE_REL_AUDIT', 'G_PROGRAM_CODE_REL_AUDIT_PK');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX G_PROGRAM_CODE_REL_AUDIT_PK ON G_PROGRAM_CODE_REL_AUDIT (G_PROGRAM_CODE_REL_AUDIT_PK);
    END;
	
	
	
	SET @ex = dbo.indexExists('G_ITEM_MASTER_REL_SEGMENT', 'G_ITEM_MASTER_REL_SEGMENT_PK001');
    IF @ex > 0
    BEGIN
        DROP INDEX G_ITEM_MASTER_REL_SEGMENT.G_ITEM_MASTER_REL_SEGMENT_PK001;
    END;
    
    SET @ex = dbo.indexExists('G_ITEM_MASTER_REL_SEGMENT', 'G_ITEM_MASTER_REL_SEGMENT001');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX G_ITEM_MASTER_REL_SEGMENT001 ON G_ITEM_MASTER_REL_SEGMENT (PART_NUMBER, BUSINESS_UNIT, ELEMENT_ID, ORIG_BUSINESS_UNIT);
    END;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go