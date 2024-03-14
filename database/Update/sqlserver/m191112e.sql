/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/12/2019
   versions: 10.0.0.07
      issue: 38267
       desc: Force uppercase for RECEIVER_NUMBER
 New Fields:
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191112e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	UPDATE Q_FIELD 
	SET FORCE_UPPER = 'T'
	WHERE ID IN (120, 385, 709, 728, 759, 780, 801);
	
	execute update_end_step @p_update_filename = @filename;
end
go
