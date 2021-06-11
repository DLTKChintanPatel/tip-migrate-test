/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: njp
       date: 06/11/2021
   versions: 10.0.0.16
      issue: TWJ-5300, TWJ-5301, TWJ-5302	
       desc: Adding Date Idnetified, Customer CA Number and Customer Due Date to quick find query
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210611a'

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


    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'CA' and Q_FIELD_ID = 291;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 291, 19);
    END;

    select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'CA' and Q_FIELD_ID = 277;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 277, 20);
    END;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'CA' and Q_FIELD_ID = 290;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 290, 21);
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go