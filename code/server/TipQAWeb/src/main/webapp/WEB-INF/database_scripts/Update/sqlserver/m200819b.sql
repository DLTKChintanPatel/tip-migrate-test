/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: njp
       date: 08/19/2020
   versions: 10.0.0.14
      issue: 41748
       desc: Populate the NC_TYPE_PK column in NC_TYPE_HIST where it is blank
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200819b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	BEGIN

	DECLARE nc_type_list CURSOR
		FOR select nc_type_pk, type_code, business_unit
				from nc_type
				order by business_unit, type_code, nc_type_pk;
		
	OPEN nc_type_list;

	DECLARE @typepk  NUMERIC(10,0);
	DECLARE @nctype  NVARCHAR(2);
	DECLARE @bunit NVARCHAR(3);

	FETCH NEXT FROM nc_type_list INTO 
		@typepk,
		@nctype,
		@bunit;

	WHILE @@FETCH_STATUS = 0  
	BEGIN
		update nc_type_hist set nc_type_pk = @typepk where type_code = @nctype and business_unit = @bunit and nc_type_pk is null;
		
		FETCH NEXT FROM nc_type_list INTO 
		@typepk,
		@nctype,
		@bunit;
	END;

	CLOSE nc_type_list;

	DEALLOCATE nc_type_list;

	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go