/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/12/2020
   versions: 10.0.0.15
      issue: TWJ-783
       desc: INSERT FOR APQ_CUSTOM_DATA IN Q_JOIN
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201013b'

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

    select @cnt = count(1) from q_join where join_table = 'APQ_CUSTOM_DATA' and q_type = 'APQ' and join_level = 1;
    if @cnt < 1
    BEGIN
      insert into q_join (join_table, q_type, join_level, join_text) values 
        ('APQ_CUSTOM_DATA', 'APQ', 1, 'JOIN APQ_CUSTOM_DATA %1% ON APQ_RECORD.APQSN = %1%.APQSN AND APQ_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%');
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
