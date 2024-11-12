/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 11/06/2024
   versions: 10.19
   issue: 2173768
   desc: Add "Cusomter Name" to query builder for AM/APQ/CA/CM/FME/IP/NC/RI/RSK
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm241106a'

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
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID=1435;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_FIELD(ID, DISPLAY_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1435, 'CUSTOMER_NAME', 'text', 'G_CUSTOMER.CUSTOMER_NAME', 'F');
    END;
   
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='AM' and Q_FIELD_ID = 1435;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES('AM', 1435, 'AUDIT_INFO_GROUP', 79);
    END;
   
   	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='APQ' and Q_FIELD_ID = 1435;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES('APQ', 1435, 'APQ_INFO_GROUP', 76);
    END;
   
   	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='CA' and Q_FIELD_ID = 1435;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES('CA', 1435, 'CA_INFO_GROUP', 234);
    END;
   
   	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='CM' and Q_FIELD_ID = 1435;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES('CM', 1435, 'CM_INFO_GROUP', 74);
    END;
   
   	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='FME' and Q_FIELD_ID = 1435;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES('FME', 1435, 'FME_INFO_GROUP', 94);
    END;
   
   	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='IP' and Q_FIELD_ID = 1435;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES('IP', 1435, 'IP_GROUP', 71);
    END;
   
   	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='NC' and Q_FIELD_ID = 1435;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES('NC', 1435, 'NC_INFO_GROUP', 284);
    END;
   
   	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='RI' and Q_FIELD_ID = 1435;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES('RI', 1435, 'RI_INFO_GROUP', 512);
    END;
   
   	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='RSK' and Q_FIELD_ID = 1435;
	IF @cnt < 1
    BEGIN
	   INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, GROUPING_KEY, Q_ORDER) VALUES('RSK', 1435, 'RSK_INFO_GROUP', 84);
    END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END
GO