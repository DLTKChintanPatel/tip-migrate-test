/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/18/2024
   versions: 10.18.1
      issue: 2113613
       desc: Populating IP_TYPE_EXT with missing records.
*/

DECLARE @filename varchar(10)
DECLARE @res int

select @filename = 'm240418b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
    PRINT 'execute ' + @filename
    -- ----------------------------------------------------------------------
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------
          
    INSERT INTO IP_TYPE_EXT (IP_TYPE_PK, BUSINESS_UNIT, TYPE_CODE, TYPE_REV, INVOKE_TRACEABILITY_CONTROL_IP, PROMPT_USER_FOR_COM_INP_REV, FORCE_REVERSAL_COMMENT) 
    SELECT IP_TYPE_PK, BUSINESS_UNIT, TYPE_CODE, TYPE_REV, 'P', 'F', 'F'
    FROM IP_TYPE
    WHERE IP_TYPE_PK NOT IN (SELECT IP_TYPE_PK FROM IP_TYPE_EXT);

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go