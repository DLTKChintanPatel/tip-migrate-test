/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 07/13/2021
   versions: 10.0.0.16
      issue: TWJ-4719
      desc: Create new table G_ITEM_MASTER_INT_CONTROL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fleetmanagement_gitemmasterintcontrol'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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


	set @ex = dbo.tableExists('G_ITEM_MASTER_INT_CONTROL');
	if @ex < 1
	begin
		CREATE TABLE G_ITEM_MASTER_INT_CONTROL (
			G_ITEM_MASTER_INT_CONTROL_PK NUMERIC(10,0) NOT NULL,
			PART_NUMBER NVARCHAR(50) NOT NULL,
 			BUSINESS_UNIT NVARCHAR(3)  NOT NULL,
			INT_CONTROL_ITEM NVARCHAR(1 CHAR),
			FOR_MTBF_REPORTING NVARCHAR(1 CHAR),
			USE_INT_VAL NUMERIC(10,0) NULL,
       		USE_WARNAT_VAL NUMERIC(10,0) NULL,
        	USE_LIFE_LIMIT_CHECK NVARCHAR(1 CHAR),
        	USE_LIFE_LIMIT_VAL NUMERIC(10,0) NULL,
        	USE_LIFE_LIMIT_WARN_AT_VAL NUMERIC(10,0) NULL,
        	HR_INT_VAL NUMERIC(10,0) NULL,
        	HR_WARNAT_VAL NUMERIC(10,0) NULL,
        	HR_LIFE_LIMIT_CHECK NVARCHAR(1 CHAR),
        	HR_LIFE_LIMIT_VAL NUMERIC(10,0) NULL,
        	HR_LIFE_LIMIT_WARN_AT_VAL NUMERIC(10,0) NULL,
			CONSTRAINT G_ITEM_MASTER_INT_CONTROL_PK PRIMARY KEY (G_ITEM_MASTER_INT_CONTROL_PK)
		);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go