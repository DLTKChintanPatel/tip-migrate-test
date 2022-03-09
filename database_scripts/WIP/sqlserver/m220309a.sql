/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 03/07/2022
   versions: 10.0.0.17
      issue: TWJ-7595
       desc: Remove and Re-add Query Options to correct prior SQL issues
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm220309a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	Delete From Q_FIELD Where ID In (902, 903, 904, 905);
    Delete From Q_TYPE_QUICKFIELD Where Q_FIELD_ID In (902, 903, 904, 905);
    Delete From Q_TYPE_FIELDS Where Q_FIELD_ID In (902, 903, 904, 905);
	
	select @cnt = count(1) from q_field where id = 902;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (902, 'CA_MEMO', 'CA_INFO_GROUP', 'text', 'SHAND_CA_MEMO', 'F');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 902 and q_type = 'CA';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('CA', 902, 86, NULL, 'text', NULL, NULL);
	End;
	
	select @cnt = count(1) from q_type_quickfield where q_field_id = 902 and q_type = 'CA';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('CA', 902, 17, NULL, NULL, NULL);
	End;
	
	select @cnt = count(1) from q_field where id = 903;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (903, 'NC_MEMO', 'NC_INFO_GROUP', 'text', 'SHAND_NC_MEMO', 'F');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 903 and q_type = 'NC';
	if @cnt < 1
	BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('NC', 903, 124, NULL, 'text', NULL, NULL);
	End;
	
	select @cnt = count(1) from q_type_quickfield where q_field_id = 903 and q_type = 'NC';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('NC', 903, 21, NULL, NULL, NULL);
	End;
	
	select @cnt = count(1) from q_field where id = 904;
    if @cnt < 1
	BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(904, 'OWNER', 'NC_INFO_GROUP', 'text', 'NONCONFORM.OWNER', 'F');
    END;
        
    select @cnt = count(1) from q_type_fields where q_type = 'NC' and q_field_id = 904;
    if @cnt < 1
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('NC', 904, 130);
    END;

    select @cnt = count(1) from q_type_quickfield where q_type = 'NC' and q_field_id = 904;
    if @cnt < 1
      BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('NC', 904, 22);
    END;

    select @cnt = count(1) from q_field where id = 905;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(905, 'OWNER', 'CA_INFO_GROUP', 'text', 'CORRECT.OWNER', 'F');
    END;
        
    select @cnt = count(1) from q_type_fields where q_type = 'CA' and q_field_id = 905;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 905, 107);
    END;

    select @cnt = count(1) from q_type_quickfield where q_type = 'CA' and q_field_id = 905;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 905, 18);
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go