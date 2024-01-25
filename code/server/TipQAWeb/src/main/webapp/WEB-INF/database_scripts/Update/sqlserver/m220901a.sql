/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/01/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Shifting Q_ORDER of Q_TYPE fields to make room for new Project Desc field
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @projectOrder int
DECLARE @cnt int
select @filename = 'm220901a'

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
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS(APQ) --
	
	SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'APQ_INFO_GROUP' AND qtf.Q_TYPE = 'APQ';
		
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'APQ' AND Q_ORDER = (@projectOrder + 1);
	if @cnt = 1
    BEGIN
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
	  WHERE Q_TYPE = 'APQ' AND Q_ORDER > @projectOrder;
    End; 
	
	--End Shifting Q_ORDER of Q_TYPE_FIELD(APQ) --
	
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS(AM) --
	
	SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'AUDIT_INFO_GROUP' AND qtf.Q_TYPE = 'AM';
		
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'AM' AND Q_ORDER = (@projectOrder + 1);
	if @cnt = 1
    BEGIN
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
	  WHERE Q_TYPE = 'AM' AND Q_ORDER > @projectOrder;
    End; 
	
	--End Shifting Q_ORDER of Q_TYPE_FIELD(AM) --
	
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS(CM) --
	
	SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'CM_INFO_GROUP' AND qtf.Q_TYPE = 'CM';
		
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'CM' AND Q_ORDER = (@projectOrder + 1);
	if @cnt = 1
    BEGIN
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
	  WHERE Q_TYPE = 'CM' AND Q_ORDER > @projectOrder;
    End; 
	
	--End Shifting Q_ORDER of Q_TYPE_FIELD(CM) --
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS(CH) --
	
	SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'PROD_GROUP' AND qtf.Q_TYPE = 'CH';
		
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'CH' AND Q_ORDER = (@projectOrder + 1);
	if @cnt = 1
    BEGIN
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
	  WHERE Q_TYPE = 'CH' AND Q_ORDER > @projectOrder;
    End; 
	
	--End Shifting Q_ORDER of Q_TYPE_FIELD(CH) --
	
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS(DM) --
	
	SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'DOC_GROUP' AND qtf.Q_TYPE = 'DM';
		
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'DM' AND Q_ORDER = (@projectOrder + 1);
	if @cnt = 1
    BEGIN
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
	  WHERE Q_TYPE = 'DM' AND Q_ORDER > @projectOrder;
    End; 
	
	--End Shifting Q_ORDER of Q_TYPE_FIELD(DM) --
   
   
   --Start Shifting Q_ORDER of Q_TYPE_FIELDS(FME) --
	
	SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'FME_INFO_GROUP' AND qtf.Q_TYPE = 'FME';
		
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'FME' AND Q_ORDER = (@projectOrder + 1);
	if @cnt = 1
    BEGIN
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
	  WHERE Q_TYPE = 'FME' AND Q_ORDER > @projectOrder;
    End; 
	
	--End Shifting Q_ORDER of Q_TYPE_FIELD(FME) --
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS(RSK) --
	
	SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'RSK_INFO_GROUP' AND qtf.Q_TYPE = 'RSK';
		
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'RSK' AND Q_ORDER = (@projectOrder + 1);
	if @cnt = 1
    BEGIN
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
	  WHERE Q_TYPE = 'RSK' AND Q_ORDER > @projectOrder;
    End; 
	
	--End Shifting Q_ORDER of Q_TYPE_FIELD(RSK) --
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS(RI) --
	
	SELECT @projectOrder = qtf.Q_ORDER 
		FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
		ON qtf.Q_FIELD_ID = qf.ID 
		WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'SI_INFO_GROUP' AND qtf.Q_TYPE = 'RI';
		
	SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'RI' AND Q_ORDER = (@projectOrder + 1);
	if @cnt = 1
    BEGIN
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
	  WHERE Q_TYPE = 'RI' AND Q_ORDER > @projectOrder;
    End; 
	
	--End Shifting Q_ORDER of Q_TYPE_FIELD(RI) --
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS(IP) --
	
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'IP_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
	if @cnt < 1
    BEGIN
		UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
		WHERE Q_TYPE = 'IP' AND Q_ORDER > 28;
    End; 
	
	--End Shifting Q_ORDER of Q_TYPE_FIELD(IP) --
    
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
