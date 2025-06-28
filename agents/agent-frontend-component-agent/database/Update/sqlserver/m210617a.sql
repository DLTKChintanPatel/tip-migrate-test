/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/17/2021
   versions: 10.0.0.16
      issue: TWJ-2119
       desc: New column SPLIT_FROM_NCNUMBER in Table NC_LINE and NC_LINE_HIST and Query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210617a'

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

	set @ex = dbo.columnExists('NCLINE', 'SPLIT_FROM_NCNUMBER');
	if @ex < 1
	begin
		ALTER TABLE NCLINE ADD SPLIT_FROM_NCNUMBER NVARCHAR(10);
	end;

    set @ex = dbo.columnExists('NCLINE_HIST', 'SPLIT_FROM_NCNUMBER');
	if @ex < 1
	begin
		ALTER TABLE NCLINE_HIST ADD SPLIT_FROM_NCNUMBER NVARCHAR(10);
	end;

	if Not exists (select * from Q_FIELD where ID = 1174)
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1174, 'SPLIT_FROM_NC_NUMBER', 'NC_LINE_GROUP', 'text', 'NCLINE.SPLIT_FROM_NCNUMBER', 'T');
	
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'NC' AND Q_FIELD_ID = 1174)
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('NC', 1174, 132, NULL, 'text', NULL, NULL);
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
