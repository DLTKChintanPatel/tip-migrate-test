/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/12/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Add new row in Q_FIELD and Q_TYPE_FIELDS for project(IP)
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @productSubGroupOrder int
DECLARE @maxIndex int
DECLARE @projectID int
select @filename = 'm220912c'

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
	
	-- Start Updating for IP --
	
	-- Insert into Q_FIELD --

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'IP_GROUP' AND DISPLAY_KEY = 'PROJECT';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'PROJECT', 'IP_GROUP', 'text', 'IP_RECORD.PROJECT', 'T');
    End;
	
	
	-- Insert into Q_TYPE_FIELDS --

	SELECT @projectID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'IP_GROUP' AND DISPLAY_KEY = 'PROJECT';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'IP' AND Q_FIELD_ID = @projectID;
    if @cnt < 1
    BEGIN
	  SELECT @productSubGroupOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PRODUCT_SUB_GROUP' AND qf.GROUPING_KEY = 'IP_GROUP' AND qtf.Q_TYPE = 'IP';
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
      VALUES ('IP', @projectID, @productSubGroupOrder + 1);
    End;
	
	-- End Updating for IP --
	
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
