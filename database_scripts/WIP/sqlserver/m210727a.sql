/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 07/27/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Add missed Operation Groups for query builder for FME module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210727a'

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

        -- Enter new op groups in Q_OP_GROUP

        select @cnt = count(1) from q_op_group where name = 'oneToTen';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('oneToTen', NULL);
        End;

		select @cnt = count(1) from q_op_group where name = 'aToD';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('aToD', NULL);
        End;

		select @cnt = count(1) from q_op_group where name = 'aToD';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('aToD', NULL);
        End;

		select @cnt = count(1) from q_op_group where name = 'scheduleStatus';
        if @cnt < 1
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('scheduleStatus', NULL);
        End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
