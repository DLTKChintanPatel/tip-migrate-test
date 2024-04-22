/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/08/2024
   versions: 10.18.1
      issue: BUG 2111064
       desc: Remove the R_STATUS column from the Q_SAVED_QUERY_SEC_GRP_REL and Q_SAVED_QUERY_AC_ID_REL tables after deleting the inactive records (R_STATUS == 'I').
*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240408a'
execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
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
  
  set @ex = dbo.columnExists('Q_SAVED_QUERY_SEC_GRP_REL', 'R_STATUS');
  if @ex > 0
	  begin
      EXEC sp_executesql 'DELETE FROM Q_SAVED_QUERY_SEC_GRP_REL WHERE R_STATUS = ''I''';
      ALTER TABLE Q_SAVED_QUERY_SEC_GRP_REL DROP COLUMN R_STATUS;
	  end;

  set @ex = dbo.columnExists('Q_SAVED_QUERY_AC_ID_REL', 'R_STATUS');
  if @ex > 0
	  begin
      EXEC sp_executesql 'DELETE FROM Q_SAVED_QUERY_AC_ID_REL WHERE R_STATUS = ''I''';
      ALTER TABLE Q_SAVED_QUERY_AC_ID_REL DROP COLUMN R_STATUS;
	  end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go