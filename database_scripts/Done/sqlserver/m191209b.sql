/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 12/06/2019
   versions: 
      issue: 38844
       desc: UPDATE Z_NEXT_ID.NEXT_ID per SR_RECEIVER.SR_RECEIVER_ID
       
*/

--MSSQL

BEGIN

  DECLARE @filename varchar(10)
  DECLARE @res int
  select @filename = 'm191209b'
  
  execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
  if @res = 1
  Begin
    PRINT 'skipped ' + @filename 
    RETURN
  End
  Else
  Begin
    PRINT 'execute ' + @filename
  
    DECLARE bu_list CURSOR
        FOR select business_unit, MAX(SR_RECEIVER_ID) as SR_REC_ID
    		from SR_RECEIVER
    		group by BUSINESS_UNIT;
    	
    OPEN bu_list;
    
    DECLARE @businessUnit NVARCHAR(3);
    DECLARE @srRecId NUMERIC(10,0);
    DECLARE @nextId NUMERIC(10,0);
    
    FETCH NEXT FROM bu_list INTO 
    	@businessUnit,
    	@srRecId;
    
    WHILE @@FETCH_STATUS = 0  
    BEGIN
    	IF @businessUnit <> ''
    	BEGIN
    		SELECT @nextId = (SELECT next_id from z_next_id where table_name = 'SR_RECEIVER' and field_name = 'SR_RECEIVER_ID' and business_unit = @businessUnit);
    		if (@nextId is null)
    			INSERT INTO z_next_id (table_name, field_name, next_id, business_unit) values ('SR_RECEIVER', 'SR_RECEIVER_ID', @srRecId, @businessUnit);
    		else
    			UPDATE z_next_id 
    			SET next_id = @srRecId 
    			where table_name = 'SR_RECEIVER' 
    			and field_name = 'SR_RECEIVER_ID' 
    			and z_next_id.BUSINESS_UNIT = @businessUnit;
    		
    	END;
    		
    	FETCH NEXT FROM bu_list INTO 
    	@businessUnit,
    	@srRecId;
    END;
    	
    CLOSE bu_list;
    
    DEALLOCATE bu_list;
    
    execute update_end_step @p_update_filename = @filename;
  end;
  go


END
go
  
