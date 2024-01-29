/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/06/2020
      issue: TQ-1936
       desc: create table OP_TIME_LAPSE_BATCH_REL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200306g'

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

	set @ex = dbo.tableExists('OP_TIME_LAPSE_BATCH_REL');
	if @ex < 1
	begin
		CREATE TABLE OP_TIME_LAPSE_BATCH_REL (
			OP_TIME_LAPSE_BATCH_REL_PK NUMERIC(10,0) NOT NULL IDENTITY(1,1),
			OPERATION_TIME_LAPSE_DATA_PK NUMERIC(10,0) NOT NULL,
			BATCH_NUMBER NVARCHAR(3) NOT NULL,
			OP_COLLECTION_BATCH_NUMBER NVARCHAR(3) NOT NULL,
			R_STATUS NVARCHAR(1) NOT NULL,
			DATE_MODIFIED DATETIME NOT NULL,
			WHO_MODIFIED NVARCHAR(8) NOT NULL,
			SNSN NUMERIC(10,0) NOT NULL,
			CONSTRAINT OP_TIME_LAPSE_BATCH_REL_PK PRIMARY KEY (OP_TIME_LAPSE_BATCH_REL_PK)
		);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go