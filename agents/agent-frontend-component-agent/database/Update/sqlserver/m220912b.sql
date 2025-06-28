/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis Solutions
       date: 09/12/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Shifting Q_ORDER by one to accomodate project after product sub group in Q_TYPE_FIELDS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @productSubGroupOrder int
SELECT @filename = 'm220912b'

EXECUTE @res = update_BEGIN_step @p_update_filename = @filename, @p_version = '10.0.0.17';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
Else
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	SELECT @productSubGroupOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PRODUCT_SUB_GROUP' AND qf.GROUPING_KEY = 'IP_GROUP' AND qtf.Q_TYPE = 'IP';
		
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'IP' AND Q_ORDER = (@productSubGroupOrder + 1);
	if @cnt = 1
    BEGIN
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
	  WHERE Q_TYPE = 'IP' AND Q_ORDER > @productSubGroupOrder;
    End; 

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO
