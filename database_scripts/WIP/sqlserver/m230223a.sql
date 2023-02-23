/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Noah Ratzburg
       date: 02/23/2023
   versions: WEB
      issue: TWJ-9535
       desc: Cleanup NC_AGING table. Script aims to select the first entry for each Nonconformance which is determined by checking the BEFORE_STAT value being -, the AFTER_STAT value being NEW 
			 and the PREV_ACTION_DATE being NULL (invalid value). We are updating PREV_ACTION_DATE to default of ACTION_DATE in this case.
*/

DECLARE @filename varchar(10)
DECLARE @res int

DECLARE @curs CURSOR
DECLARE @ncAgingPk numeric(10,0)
DECLARE @actionDate datetime

select @filename = 'm230223a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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
	
	SET @curs = CURSOR FOR SELECT NC_AGING_PK, ACTION_DATE FROM NC_AGING 
		WHERE BEFORE_STAT = '-' AND AFTER_STAT = 'NEW' AND PREV_ACTION_DATE IS NULL;
	OPEN @curs
	FETCH NEXT FROM @curs INTO @ncAgingPk, @actionDate
	WHILE @@FETCH_STATUS = 0
	BEGIN
		UPDATE NC_AGING
		SET PREV_ACTION_DATE = @actionDate
		WHERE NC_AGING_PK = @ncAgingPk;
		
		FETCH NEXT FROM @curs INTO @ncAgingPk, @actionDate;
	END;
	CLOSE @curs;
	DEALLOCATE @curs;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go