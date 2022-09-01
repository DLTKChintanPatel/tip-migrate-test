/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/26/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Add new row in Q_FIELD and Q_TYPE_FIELDS for project description
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @projectOrder int
DECLARE @maxIndex int
DECLARE @projectDescID int
select @filename = 'm220826b'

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
	
	-- Start Updating for APQ --
	
	-- Insert into Q_FIELD --

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'APQ_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'PROJECT_DESCRIPTION', 'APQ_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @projectDescID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'APQ_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = @projectDescID;
    if @cnt < 1
    BEGIN
	  SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'APQ_INFO_GROUP' AND qtf.Q_TYPE = 'APQ';
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
      VALUES ('APQ', @projectDescID, @projectOrder + 1);
    End;
	
	-- End Updating for APQ --
	
	
	
	-- Start Updating for AM --
	
	-- Insert into Q_FIELD --

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'AUDIT_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'PROJECT_DESCRIPTION', 'AUDIT_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @projectDescID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'AUDIT_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'AM' AND Q_FIELD_ID = @projectDescID;
    if @cnt < 1
    BEGIN
	  SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'AUDIT_INFO_GROUP' AND qtf.Q_TYPE = 'AM';
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
      VALUES ('AM', @projectDescID, @projectOrder + 1);
    End;
	
	-- End Updating for AM --
	
	
	
	-- Start Updating for CM --
	
	-- Insert into Q_FIELD --

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'CM_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'PROJECT_DESCRIPTION', 'CM_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @projectDescID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'CM_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'CM' AND Q_FIELD_ID = @projectDescID;
    if @cnt < 1
    BEGIN
	  SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'CM_INFO_GROUP' AND qtf.Q_TYPE = 'CM';
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
      VALUES ('CM', @projectDescID, @projectOrder + 1);
    End;
	
	-- End Updating for CM --
	
	
	-- Start Updating for CH --
	
	-- Insert into Q_FIELD --

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'PROD_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'PROJECT_DESCRIPTION', 'PROD_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @projectDescID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'PROD_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'CH' AND Q_FIELD_ID = @projectDescID;
    if @cnt < 1
    BEGIN
	  SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'PROD_GROUP' AND qtf.Q_TYPE = 'CH';
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
      VALUES ('CH', @projectDescID, @projectOrder + 1);
    End;
	
	-- End Updating for CH --
	
	
	
	-- Start Updating for DM --
	
	-- Insert into Q_FIELD --

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'DOC_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'PROJECT_DESCRIPTION', 'DOC_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @projectDescID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'DOC_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'DM' AND Q_FIELD_ID = @projectDescID;
    if @cnt < 1
    BEGIN
	  SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'DOC_GROUP' AND qtf.Q_TYPE = 'DM';
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
      VALUES ('DM', @projectDescID, @projectOrder + 1);
    End;
	
	-- End Updating for DM --
   
   
   -- Start Updating for FME --
	
	-- Insert into Q_FIELD --

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'FME_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'PROJECT_DESCRIPTION', 'FME_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @projectDescID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'FME_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = @projectDescID;
    if @cnt < 1
    BEGIN
	  SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'FME_INFO_GROUP' AND qtf.Q_TYPE = 'FME';
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
      VALUES ('FME', @projectDescID, @projectOrder + 1);
    End;
	
	-- End Updating for FME --
	
	
	-- Start Updating for RSK --
	
	-- Insert into Q_FIELD --

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'RSK_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'PROJECT_DESCRIPTION', 'RSK_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @projectDescID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'RSK_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'RSK' AND Q_FIELD_ID = @projectDescID;
    if @cnt < 1
    BEGIN
	  SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'RSK_INFO_GROUP' AND qtf.Q_TYPE = 'RSK';
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
      VALUES ('RSK', @projectDescID, @projectOrder + 1);
    End;
	
	-- End Updating for RSK --
	
	
	-- Start Updating for RI --
	
	-- Insert into Q_FIELD --

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'SI_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'PROJECT_DESCRIPTION', 'SI_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @projectDescID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'SI_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'RI' AND Q_FIELD_ID = @projectDescID;
    if @cnt < 1
    BEGIN
	  SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'SI_INFO_GROUP' AND qtf.Q_TYPE = 'RI';
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
      VALUES ('RI', @projectDescID, @projectOrder + 1);
    End;
	
	-- End Updating for RI --
	
	
	-- Start Updating for IP --
	
	-- Insert into Q_FIELD --

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'IP_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'PROJECT_DESCRIPTION', 'IP_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @projectDescID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'IP_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	
	INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
    VALUES ('IP', @projectDescID, 29);
	
	-- End Updating for IP --
	
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
