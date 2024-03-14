/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/26/2020
   versions: 10.0.0.15
      issue: TWJ-2166
       desc: Update null property in multiple tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201126b'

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
  --      Put all SQL statements here
  -- ----------------------------------------------------------------------

  ALTER TABLE RI_PO_DISTRIBUTIONS ALTER COLUMN PROJECT NVARCHAR(50) NULL;

  ALTER TABLE LABEL_RI_INSP ALTER COLUMN RECEIVER_NUM NVARCHAR(50) NULL;

  ALTER TABLE LABEL_RI_INSP ALTER COLUMN PO_NUMBER NVARCHAR(20) NULL;

  ALTER TABLE LABEL_RI_INSP ALTER COLUMN LINE_NUMBER NUMERIC(10,0) NULL;
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go