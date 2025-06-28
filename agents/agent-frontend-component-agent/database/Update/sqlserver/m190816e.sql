/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: mwi
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: 
*/ 

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190816e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
	insert into q_join (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL) values ('RI_SUB_TIER_ASSOCIATION', 'RI', 'JOIN RI_SUB_TIER_ASSOCIATION ON RI_SUB_TIER_ASSOCIATION.RI_RECORD_PK = RI_RECORD.RI_RECORD_PK', 1);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
