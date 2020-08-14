/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 13/08/2020
   versions: 10.0.0.14
      issue: TWJ-847
       desc: Add new opotion to query by Owner for NC and CA module
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200813b'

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
	SET @ex = (Select Count(*) 
	FROM Q_FIELD
	Where DISPLAY_KEY='OWNER'
	AND DB_FIELD='NONCONFORM.OWNER'
	AND ID = 902);

	if @ex < 1
	begin
		INSERT INTO Q_FIELD
		(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
		VALUES(902, 'OWNER', 'NC_INFO_GROUP', 'text', 'NONCONFORM.OWNER', 'F');
	end;
	
	SET @ex = (Select Count(*) 
	FROM Q_TYPE_FIELDS
	Where Q_TYPE='NC'
	AND Q_FIELD_ID=902);

	if @ex < 1
	begin
		INSERT INTO Q_TYPE_FIELDS
		(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
		VALUES('NC', 902, 130, 'CA_INFO_GROUP', 'text', NULL, NULL);
	end;
	
	SET @ex = (Select Count(*) 
	FROM Q_TYPE_QUICKFIELD
	Where Q_TYPE='NC'
	AND Q_FIELD_ID=902);

	if @ex < 1
	begin
		INSERT INTO Q_TYPE_QUICKFIELD
		(Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
		VALUES('NC', 902, 21, NULL, NULL, NULL);
	end;

	SET @ex = (Select Count(*) 
	FROM Q_FIELD
	Where DISPLAY_KEY='OWNER'
	AND DB_FIELD='CORRECT.OWNER'
	AND ID = 903);

	if @ex < 1
	begin
		INSERT INTO Q_FIELD
		(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
		VALUES(903, 'OWNER', 'CA_INFO_GROUP', 'text', 'CORRECT.OWNER', 'F');
	end;
	
	SET @ex = (Select Count(*) 
	FROM Q_TYPE_FIELDS
	Where Q_TYPE='CA'
	AND Q_FIELD_ID=903);

	if @ex < 1
	begin
		INSERT INTO Q_TYPE_FIELDS
		(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
		VALUES('CA', 903, 131, 'CA_INFO_GROUP', 'text', NULL, NULL);
	end;
	
	SET @ex = (Select Count(*) 
	FROM Q_TYPE_QUICKFIELD
	Where Q_TYPE='CA'
	AND Q_FIELD_ID=903);

	if @ex < 1
	begin
		INSERT INTO Q_TYPE_QUICKFIELD
		(Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
		VALUES('CA', 903, 16, NULL, NULL, NULL);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go