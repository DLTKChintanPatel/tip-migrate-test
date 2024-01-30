/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/08/2023
   versions: 10.18
      issue: 1963590
       desc: Add Date Effectiveness Due and re-group DATA_CONTAINMENT_DUE in query builder for CA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231108a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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

  select @cnt = count(1) from q_field where id = 1415;
  if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD
      (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
      VALUES(1415, 'DATE_EFFECTIVENESS_DUE', 'CA_DATE_GROUP', 'date', 'CORRECT.DATE_EFFECTIVENESS_DUE', 'F');
    END;
  
  select @cnt = count(1) from q_type_fields where q_type = 'CA' and q_field_id = 1415;
  if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS
      (Q_TYPE, Q_FIELD_ID, Q_ORDER)
      VALUES('CA', 1415, 232);
    END;        


  UPDATE Q_FIELD SET GROUPING_KEY = 'CA_DATE_GROUP' WHERE GROUPING_KEY = 'CA_LINE_GROUP' AND DISPLAY_KEY = 'DATA_CONTAINMENT_DUE' AND ID = 303;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go