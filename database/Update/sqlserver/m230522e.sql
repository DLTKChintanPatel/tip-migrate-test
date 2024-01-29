/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/22/2023
   versions: 10.0.0.17
      issue: TWJ-4619
       desc: Create table G_WO_OP_STEP_SERIAL_REL, 
            ADD Column STEP_QTY in table G_WORK_ORDER_OPERATION_STEPS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230522e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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

	set @ex = dbo.tableExists('G_WO_OP_STEP_SERIAL_REL');
	if @ex < 1
	begin

        CREATE TABLE G_WO_OP_STEP_SERIAL_REL (
            OP_MIN_STEP_SN numeric(10,0) NOT NULL,
            G_SERIAL_ASSIGN_PK numeric(10,0) NOT NULL,
            R_STATUS nvarchar(1) NOT NULL,
            WHO_MODIFIED nvarchar(8) NULL,
            DATE_MODIFIED datetime NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            G_WO_OP_STEP_SERIAL_REL_PK numeric(10, 0) NOT NULL IDENTITY(1,1),
            CONSTRAINT G_WO_OP_STEP_SERIAL_REL_PK PRIMARY KEY (G_WO_OP_STEP_SERIAL_REL_PK)
        );
	end;
	
  SET @ex = dbo.indexExists('G_WO_OP_STEP_SERIAL_REL', 'G_WO_OP_STEP_SERIAL_REL001');
  IF @ex < 1
  BEGIN
	CREATE UNIQUE INDEX G_WO_OP_STEP_SERIAL_REL001 ON G_WO_OP_STEP_SERIAL_REL (OP_MIN_STEP_SN, G_SERIAL_ASSIGN_PK, BUSINESS_UNIT);
  END;

  set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'STEP_QTY');
  if @ex < 1
  begin
    ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD STEP_QTY NUMERIC(14, 4);
  end;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go