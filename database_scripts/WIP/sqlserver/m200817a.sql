/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 17/08/2020
   versions: 10.0.0.14
      issue: TWJ-847
       desc: Correcting the ID checking for Owner field of NC and CA module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200817a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

        select @cnt = count(1) from q_field where id = 904;
        if @cnt < 1
	  	BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(904, 'OWNER', 'NC_INFO_GROUP', 'text', 'NONCONFORM.OWNER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = 904;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('NC', 904, 130);
        END;

        select @cnt = count(1) from q_type_quickfield where q_type = 'NC' and q_field_id = 904;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('NC', 904, 22);
        END;

        select @cnt = count(1) from q_field where id = 905;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(905, 'OWNER', 'CA_INFO_GROUP', 'text', 'CORRECT.OWNER', 'F');
        END;
        
        select @cnt = count(1) from q_type_fields where q_type = 'CA' and q_field_id = 905;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('CA', 905, 107);
        END;

        select @cnt = count(1) from q_type_quickfield where q_type = 'CA' and q_field_id = 905;
        if @cnt < 1
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('CA', 905, 18);
        END;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go