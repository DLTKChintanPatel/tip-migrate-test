/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Paul
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: this script fixes a problem with a default value in the java code for the GT_MASTER.USE_AS_FREQ_ADJ field (was defaulting a T/F field to 'A'
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190816c'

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
	update gt_master set use_as_freq_adj = 'F' where use_as_freq_adj <> 'T' and use_as_freq_adj <> 'F';
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go