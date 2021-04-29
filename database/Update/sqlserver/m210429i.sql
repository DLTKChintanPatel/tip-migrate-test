/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ab
       date: 04/29/2021
   versions: 10.0.0.16
      issue: TWJ-4675
       desc: reset the GOperationHistPk column for G_ROUTE_OPERATION_STEPS and G_WORK_ORDER_OPERATION_STEPS
             Also fixing operation and operation Hist table when revision does not match or zero
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210429i'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

      -- If still Route/work order Operation steps' histPk is null then either the operation does not exist in the database (no fix required)
      -- or the OPCODE_REVISION might be wrong, so fixing the OPCODE_REVISION and populating operationHistPk

      UPDATE SA
      SET SA.OPCODE_REVISION = opHist.REVISION, SA.G_OPERATION_HIST_PK = opHist.G_OPERATION_HIST_PK
      FROM G_ROUTE_OPERATION_STEPS SA
        INNER JOIN G_OPERATION op
        ON op.OPERATION_CODE = SA.OPERATION_CODE
          AND op.BUSINESS_UNIT = SA.BUSINESS_UNIT
          AND op.PLAN_NUMBER = SA.PLAN_NUMBER
          AND op.PLAN_REVISION = SA.PLAN_REVISION
        INNER JOIN G_OPERATION_HIST opHist
        ON op.OPERATION_CODE = opHist.OPERATION_CODE
          AND op.BUSINESS_UNIT = opHist.BUSINESS_UNIT
          AND op.PLAN_NUMBER = opHist.PLAN_NUMBER
          AND op.PLAN_REVISION = opHist.PLAN_REVISION
          AND op.REVISION  = opHist.REVISION
      WHERE
        SA.G_OPERATION_HIST_PK IS NULL
        AND opHist.G_OPERATION_HIST_PK IS NOT NULL;
      
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go