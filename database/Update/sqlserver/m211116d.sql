/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/16/2021
   versions: 10.0.0.16
      issue: TWJ-6265
       desc: Delete IS Blank operaitons and insert 'Does not Contain' opeations in Conditional Operation for NC Status and CA Status
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211116d'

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


    delete from CONDITIONAL_OPERATION where ID = 'ISBLANK' and OP_GROUP_NAME = 'ncStatus';
    delete from CONDITIONAL_OPERATION where ID = 'ISBLANK1' and OP_GROUP_NAME = 'caStatus';

    select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'NOTINLIST6' and OP_GROUP_NAME = 'ncStatus';
    if @cnt < 1
    begin
        insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
        values ('NOTINLIST6', 'ncStatus', 'TEXT_NOT_CONTAIN', 'choicemulti', 'T');
    end;

    select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'NOTINLIST7' and OP_GROUP_NAME = 'caStatus';
    if @cnt < 1
    begin
        insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
        values ('NOTINLIST7', 'caStatus', 'TEXT_NOT_CONTAIN', 'choicemulti', 'T');
    end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
