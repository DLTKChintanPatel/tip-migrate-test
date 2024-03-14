/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index for tables, SN_TRANS_SPEC_INST_REL, SN_UPPER_LEVEL, SPC_COMM_CRIT, SPC_CRITERIA, SPC_RESULT_ID, SPC_WECO_RESULT
*/

DECLARE @filename varchar(10)
select @filename = 'm211125l'
DECLARE @res int

DECLARE @ex int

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
	--SN_TRANS_SPEC_INST_REL
	SET @ex = dbo.indexExists('SN_TRANS_SPEC_INST_REL', 'SNTRANSSPECINSTREL002');
	IF @ex < 1
	BEGIN
		CREATE INDEX SNTRANSSPECINSTREL002 ON SN_TRANS_SPEC_INST_REL (BUSINESS_UNIT, SNSN);
	END;
	
	--SN_UPPER_LEVEL
	SET @ex = dbo.indexExists('SN_UPPER_LEVEL', 'SNUPPERLEVEL004');
	IF @ex < 1
	BEGIN
		CREATE INDEX SNUPPERLEVEL004 ON SN_UPPER_LEVEL (BUSINESS_UNIT, R_STATUS, UL_PART_NUMBER, UL_SERIAL_NUMBER);
	END;
	SET @ex = dbo.indexExists('SN_UPPER_LEVEL', 'SNUPPERLEVEL005');
	IF @ex < 1
	BEGIN
		CREATE INDEX SNUPPERLEVEL005 ON SN_UPPER_LEVEL (BUSINESS_UNIT, UL_SERIAL_NUMBER);
	END;
	
	--SPC_COMM_CRIT
	SET @ex = dbo.indexExists('SPC_COMM_CRIT', 'SPC_COMM_CRIT003');
	IF @ex < 1
	BEGIN
		CREATE INDEX SPC_COMM_CRIT003 ON SPC_COMM_CRIT (BUSINESS_UNIT, CRIT_SN);
	END;
	
	--SPC_CRITERIA
	SET @ex = dbo.indexExists('SPC_CRITERIA', 'SPC_CRITERIA005');
	IF @ex < 1
	BEGIN
		CREATE INDEX SPC_CRITERIA005 ON SPC_CRITERIA (BUSINESS_UNIT, CRIT_SN);
	END;
	
	--SPC_RESULT_ID
	SET @ex = dbo.indexExists('SPC_RESULT_ID', 'SPC_RESULT_ID002');
	IF @ex < 1
	BEGIN
		CREATE INDEX SPC_RESULT_ID002 ON SPC_RESULT_ID (BUSINESS_UNIT, CRIT_SN);
	END;
	
	--SPC_WECO_RESULT
	SET @ex = dbo.indexExists('SPC_WECO_RESULT', 'SPC_WECO_RESULT002');
	IF @ex < 1
	BEGIN
		CREATE INDEX SPC_WECO_RESULT002 ON SPC_WECO_RESULT (BUSINESS_UNIT, CRIT_SN, RESULT_ID, SESSION_SN);
	END;	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go