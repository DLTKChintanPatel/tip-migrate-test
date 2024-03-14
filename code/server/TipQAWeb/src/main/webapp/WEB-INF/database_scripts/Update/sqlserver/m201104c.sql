/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/04/2020
   versions: 10.0.0.15
      issue: TWJ-1761
       desc: TIPWEB GT Module - remove M (min sample size) option for preload type
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201104c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

        update gt_cal_criteria
        set preload_qty_type = '1'
        where preload_qty_type not in ('1', 'S');
        
        update gt_cal_criteria
        set number_rows_per_piece = null
        where preload_qty_type = '1';

        update gt_comm_crit
        set preload_qty_type = '1'
        where preload_qty_type not in ('1', 'S');
        
        update gt_comm_crit
        set number_rows_per_piece = null
        where preload_qty_type = '1';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go