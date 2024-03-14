/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/11/2023
   versions: 10.17.1
      issue: 2019372
       desc: Validating index for G_ITEM_MASTER_REL_SEGMENT and G_WO_OP_STEP_SERIAL_REL table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @tid int;
select @filename = 'm231011d'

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
	
    -- G_ITEM_MASTER_REL_SEGMENT table
	select @tid = object_id from sys.tables where name = 'G_ITEM_MASTER_REL_SEGMENT';
	if  @tid is not null 
	Begin
		select @ex = count(1) from sys.indexes where object_id = @tid and name = 'G_ITEM_MASTER_REL_SEGMENT_PK001';
		if @ex > 0
			begin
			    DROP INDEX G_ITEM_MASTER_REL_SEGMENT.G_ITEM_MASTER_REL_SEGMENT_PK001;
			end;
	End  

    SET @ex = dbo.indexExists('G_ITEM_MASTER_REL_SEGMENT', 'G_ITEM_MASTER_REL_SEGMENT001');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX G_ITEM_MASTER_REL_SEGMENT001 ON G_ITEM_MASTER_REL_SEGMENT (PART_NUMBER, BUSINESS_UNIT, ELEMENT_ID, ORIG_BUSINESS_UNIT);
    END;  

    -- G_WO_OP_STEP_SERIAL_REL table
    SET @ex = dbo.indexExists('G_WO_OP_STEP_SERIAL_REL', 'G_WO_OP_STEP_SERIAL_REL_PK');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX G_WO_OP_STEP_SERIAL_REL_PK ON G_WO_OP_STEP_SERIAL_REL (G_WO_OP_STEP_SERIAL_REL_PK);
    END;  

    SET @ex = dbo.indexExists('G_WO_OP_STEP_SERIAL_REL', 'G_WO_OP_STEP_SERIAL_REL001');
    IF @ex > 0
    BEGIN
        DROP INDEX G_WO_OP_STEP_SERIAL_REL.G_WO_OP_STEP_SERIAL_REL001;
    END;
    

    SET @ex = dbo.indexExists('G_WO_OP_STEP_SERIAL_REL', 'G_WO_OP_STEP_SERIAL_REL001');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX G_WO_OP_STEP_SERIAL_REL001 ON G_WO_OP_STEP_SERIAL_REL (OP_MIN_STEP_SN, G_SERIAL_ASSIGN_PK, BUSINESS_UNIT);
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go