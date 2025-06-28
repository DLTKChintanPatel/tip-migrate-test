/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 10/15/2020
   versions: 10.0.0.15
   issue: TWJ-962
   desc: Modify LABOR_HOURS, LABOR_COST, OTHER_COST fields of CA_SUPREC_POP_DETAIL and CA_SUPREC_POP_DETAIL_AUDIT
		 to support two decimal precision
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201015a'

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
		
	ALTER TABLE CA_SUPREC_POP_DETAIL ALTER COLUMN LABOR_HOURS NUMERIC(6,2);
	ALTER TABLE CA_SUPREC_POP_DETAIL ALTER COLUMN LABOR_COST NUMERIC(7,2);
	ALTER TABLE CA_SUPREC_POP_DETAIL ALTER COLUMN OTHER_COST NUMERIC(10,2);

	ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT ALTER COLUMN LABOR_HOURS NUMERIC(6,2);
	ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT ALTER COLUMN LABOR_COST NUMERIC(7,2);
	ALTER TABLE CA_SUPREC_POP_DETAIL_AUDIT ALTER COLUMN OTHER_COST NUMERIC(10,2);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go