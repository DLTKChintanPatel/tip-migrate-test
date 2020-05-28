/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/18/2019
   versions: 
      issue: 
       desc: Modify the size of the TRANSACTION_QUANTITY field 
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190918b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
    IF COL_LENGTH('STG_SN_TRANSACTIONS','TRANSACTION_QUANTITY') IS NOT NULL
      ALTER TABLE STG_SN_TRANSACTIONS ALTER COLUMN TRANSACTION_QUANTITY NUMERIC(22,10);

    IF COL_LENGTH('STG_LOT_TRANSACTIONS','TRANSACTION_QUANTITY') IS NOT NULL
      ALTER TABLE STG_LOT_TRANSACTIONS ALTER COLUMN TRANSACTION_QUANTITY NUMERIC(22,10);

    IF COL_LENGTH('G_LOT_TRANSACTIONS','TRANSACTION_QUANTITY') IS NOT NULL
      ALTER TABLE G_LOT_TRANSACTIONS ALTER COLUMN TRANSACTION_QUANTITY NUMERIC(22,10);

    IF COL_LENGTH('G_SN_TRANSACTIONS','TRANSACTION_QUANTITY') IS NOT NULL
      ALTER TABLE G_SN_TRANSACTIONS ALTER COLUMN TRANSACTION_QUANTITY NUMERIC(22,10);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
