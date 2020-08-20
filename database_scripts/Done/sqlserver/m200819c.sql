/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: njp
       date: 08/19/2020
   versions: 10.0.0.14
      issue: 41748
       desc: Populate the CA_TYPE_PK column in CA_TYPE_HIST where it is blank
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200819c'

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

	DECLARE ca_type_list CURSOR
		FOR select ca_type_pk, type, business_unit
				from ca_type
				order by business_unit, type, ca_type_pk;
		
	OPEN ca_type_list;

	DECLARE @typepk  NUMERIC(10,0);
	DECLARE @catype  NVARCHAR(2);
	DECLARE @bunit NVARCHAR(3);

	FETCH NEXT FROM ca_type_list INTO 
		@typepk,
		@catype,
		@bunit;

	WHILE @@FETCH_STATUS = 0  
		BEGIN
			update ca_type_hist set ca_type_pk = @typepk where type = @catype and business_unit = @bunit and ca_type_pk is null;
			
			FETCH NEXT FROM ca_type_list INTO 
			@typepk,
			@catype,
			@bunit;
		END;

	CLOSE ca_type_list;

	DEALLOCATE ca_type_list;

	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go