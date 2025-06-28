/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/27/2020
   versions: 10.0.0.12
      issue: TQ-2345
       desc: Create table (SN_SPEC_INST_REVIEW_HIST) to store acknowledgment of revision change warning in SFE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200427a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	set @ex = dbo.tableExists('SN_SPEC_INST_REVIEW_HIST');
	if @ex < 1
	begin
		CREATE TABLE SN_SPEC_INST_REVIEW_HIST (
			SN_SPEC_INST_REVIEW_HIST_PK numeric(10,0) IDENTITY (1,1) NOT NULL,
			OPERATION_CODE nvarchar(15) NOT NULL,
			WORK_ORDER nvarchar(50) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			ACKNOWLEDGED_BY nvarchar(8) NOT NULL,
			DATE_ACKNOWLEDGED datetime NOT NULL,
            STEP_ORDER numeric(10,0) NOT NULL,
	        STEP_ORDER_SUB numeric(10,0) NOT NULL
			CONSTRAINT SN_SPEC_INST_REVIEW_HIST_PK PRIMARY KEY (SN_SPEC_INST_REVIEW_HIST_PK)
		);
	end;
end
go

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200427a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	if Not exists (select * from sys.indexes where name='SN_SPEC_INST_REVIEW_HIST001' AND object_id = OBJECT_ID('SN_SPEC_INST_REVIEW_HIST'))
	  CREATE UNIQUE INDEX SN_SPEC_INST_REVIEW_HIST001 ON SN_SPEC_INST_REVIEW_HIST (STEP_ORDER,STEP_ORDER_SUB,ACKNOWLEDGED_BY,BUSINESS_UNIT,WORK_ORDER,OPERATION_CODE);
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go