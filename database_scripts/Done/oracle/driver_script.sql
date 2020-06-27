spool sqlLog.text
set serveroutput on
SET FEEDBACK OFF
set escape on
whenever sqlerror exit sql.sqlcode
@update_prep.sql
@o200625a.sql
@o200625b.sql
@o200625c.sql
@o200625d.sql
@o200625e.sql
@o200625f.sql
@o200625g.sql
@o200625h.sql
@o200626a.sql
@o200627a.sql
spool off
SET FEEDBACK ON
exit
