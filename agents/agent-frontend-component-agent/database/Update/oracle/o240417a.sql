/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/17/2024
   versions: 10.18.1
      issue: BUG 2111036
       desc: Delete duplicate records for each combination of Q_SAVED_QUERY_ID and AC_SECURITY_GROUP_PK
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o240417a';
  res := update_begin_step(filename, '10.18.1');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
      BEGIN 
	    DELETE FROM Q_SAVED_QUERY_SEC_GRP_REL sq
        WHERE sq.Q_SAVED_QUERY_SEC_GRP_REL_PK IN (
            SELECT sq_inner.Q_SAVED_QUERY_SEC_GRP_REL_PK
            FROM Q_SAVED_QUERY_SEC_GRP_REL sq_inner
            INNER JOIN (
                SELECT Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK, MAX(Q_SAVED_QUERY_SEC_GRP_REL_PK) AS max_q_saved_query_sec_grp_rel_pk
                FROM Q_SAVED_QUERY_SEC_GRP_REL
                GROUP BY Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK
            ) latest ON sq_inner.Q_SAVED_QUERY_ID = latest.Q_SAVED_QUERY_ID
            AND sq_inner.AC_SECURITY_GROUP_PK = latest.AC_SECURITY_GROUP_PK
            WHERE sq_inner.Q_SAVED_QUERY_SEC_GRP_REL_PK <> latest.max_q_saved_query_sec_grp_rel_pk);
      END;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/

Exit;