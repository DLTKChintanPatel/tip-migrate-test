/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/17/2024
   versions: 10.18.1
      issue: BUG 2111036
       desc: Delete duplicate records for each combination of Q_SAVED_QUERY_ID and AC_SECURITY_GROUP_PK
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240417a'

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

  begin
	DELETE sq
    FROM Q_SAVED_QUERY_SEC_GRP_REL sq
        INNER JOIN (
        SELECT Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK, MAX(Q_SAVED_QUERY_SEC_GRP_REL_PK) AS max_q_saved_query_sec_grp_rel_pk
        FROM Q_SAVED_QUERY_SEC_GRP_REL
        GROUP BY Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK
        ) latest ON sq.Q_SAVED_QUERY_ID = latest.Q_SAVED_QUERY_ID
    AND sq.AC_SECURITY_GROUP_PK = latest.AC_SECURITY_GROUP_PK
    WHERE sq.Q_SAVED_QUERY_SEC_GRP_REL_PK  <> latest.max_q_saved_query_sec_grp_rel_pk;
  end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
