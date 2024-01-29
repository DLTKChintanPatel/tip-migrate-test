/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 11/23/2022
   versions: 10.0.0.17
      issue: TWJ-8509
       desc: Increase Q_ORDER by 1 for NC in Q_TYPE_FIELDS to accomodate Responsible User after Reference Designator,
			 Insert Responsible User into Q_FIELD and associated order record in Q_TYPE_FIELDS.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
DECLARE @maxIndex int
DECLARE @responsibleUserID int
SELECT @filename = 'm221123b';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';

IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;

ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	-- Increment Q_ORDER by 1 for NC Query Builder Options --
	
	SET @ex = dbo.columnExists('Q_TYPE_FIELDS', 'Q_ORDER');
	IF @ex >= 1
	BEGIN
		UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
		WHERE Q_TYPE = 'NC' AND Q_ORDER > 72;
	END;
	
	
	-- Insert into Q_FIELD --

    SELECT @ex = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'NC_LINE_GROUP' AND DISPLAY_KEY = 'RESPONSIBLE_USER';
	IF @ex < 1
    BEGIN
		SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
		VALUES (@maxIndex + 1, 'RESPONSIBLE_USER', 'NC_LINE_GROUP', 'text', 'NCLINE.RESPONSIBLE_USER', 'F');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @responsibleUserID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'NC_LINE_GROUP' AND DISPLAY_KEY = 'RESPONSIBLE_USER';
	
    SELECT @ex = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'NC' AND Q_FIELD_ID = @responsibleUserID;
    if @ex < 1
    BEGIN
	    INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
		VALUES ('NC', @responsibleUserID, 73);
    End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
