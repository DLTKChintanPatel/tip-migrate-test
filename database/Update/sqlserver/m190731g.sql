/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/31/2019
   versions: WEB
      issue: TQ-164
       desc: 
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190731g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
  if Not exists (select * from sysobjects where name = 'OPERATION_TIME_LAPSE_DATA')
    CREATE TABLE OPERATION_TIME_LAPSE_DATA(
	  OPERATION_TIME_LAPSE_DATA_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
	  G_OPERATION_PK numeric(10,0) NOT NULL,
	  G_UI_ELEMENT_PK numeric(10,0) NOT NULL,
	  DATA_SEGMENT_PK numeric(10,0) NOT NULL,
	  OPERATION_CODE_COLLECTION_PK numeric(10,0) NOT NULL,
	  OP_CODE_REVISION numeric(10,0) NOT NULL,
	  STEP_ORDER numeric(10,0) NOT NULL,
	  SUB_STEP_ORDER numeric(10,0) NOT NULL
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190731g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'OPERATION_TIME_LAPSE_DATA')
    Alter Table OPERATION_TIME_LAPSE_DATA Add Constraint OPERATION_TIME_LAPSE_DATA_PK Primary Key (OPERATION_TIME_LAPSE_DATA_PK);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
