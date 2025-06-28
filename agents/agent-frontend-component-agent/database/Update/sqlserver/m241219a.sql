/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 12/19/2024
   versions: 10.19
   issue: 2295772
   desc: Add "Program Code" to Find and Query Builder for IP.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm241219a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1436;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_FIELD(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1436, 'PROGRAM_CODE', 'IP_GROUP', 'text', 'IP_RECORD.PROGRAM_CODE', 'T');
    END;
   
    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='IP' and Q_FIELD_ID = 1436;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MODAL_NAME) VALUES('IP', 1436, 72, 'IP_GROUP', 'textfind', 'programFindForm');
    END;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE='IP' and Q_FIELD_ID = 1436;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME) VALUES('IP', 1436, 8, 'textfind', 'programFindForm');
    END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END
GO