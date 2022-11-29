/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 11/DD/2022
   versions: 10.0.0.17
   issue: TWJ-8498
   desc:  Create new table G_WORK_ORDER_CALL_BOARD for dashboard callboard related data
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm2211DDx'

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
	set @ex = dbo.tableExists('G_WORK_ORDER_CALL_BOARD');
	if @ex < 1
	begin
		CREATE TABLE G_WORK_ORDER_CALL_BOARD (
            G_WORK_ORDER_CALL_BOARD_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
            WORK_ORDER nvarchar(50) NOT NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            APPROVAL_GROUP nvarchar(8) NOT NULL,
			DATE_ADDED datetime NOT NULL,
            R_STATUS nvarchar(1) NOT NULL,
			STEP_ORDER numeric(10,0) NOT NULL,
			STEP_ORDER_SUB numeric(10,0) NOT NULL,
            CONSTRAINT G_WORK_ORDER_CALL_BOARD_PK PRIMARY KEY (G_WORK_ORDER_CALL_BOARD_PK)
		);
	end;
	

	set @ex = dbo.indexExists('G_WORK_ORDER_CALL_BOARD', 'G_WORK_ORDER_CALL_BOARD001');
	if @ex < 1
	begin
	    CREATE INDEX G_WORK_ORDER_CALL_BOARD001 ON G_WORK_ORDER_CALL_BOARD (WORK_ORDER, BUSINESS_UNIT, R_STATUS, STEP_ORDER, STEP_ORDER_SUB);
	end;
	

	set @ex = dbo.indexExists('G_WORK_ORDER_CALL_BOARD', 'G_WORK_ORDER_CALL_BOARD002');
	if @ex < 1
	begin
	    CREATE INDEX G_WORK_ORDER_CALL_BOARD002 ON G_WORK_ORDER_CALL_BOARD (APPROVAL_GROUP, BUSINESS_UNIT, R_STATUS, WORK_ORDER);
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go