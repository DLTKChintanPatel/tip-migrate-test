/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/01/2020
   versions: 10.0.0.12
      issue: TQ-2618
       desc: Remove erroneous data from and add Unique Index to RI_CLAUSE_TO_CRIT_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200501d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	
	set @ex = dbo.tableExists('RI_CLAUSE_TO_CRIT_EXT');
	if @ex = 1
	begin
		DELETE FROM RI_CLAUSE_TO_CRIT_EXT
		WHERE NOT EXISTS (
			SELECT * FROM (
				SELECT RI_CLAUSE_TO_CRIT_PK CRITPK,  MAX(DATE_REVISED) AS MAXDATEREVISED
				FROM RI_CLAUSE_TO_CRIT_EXT
				GROUP BY(RI_CLAUSE_TO_CRIT_PK)
				) MAXQUERY
			WHERE RI_CLAUSE_TO_CRIT_EXT.RI_CLAUSE_TO_CRIT_PK = MAXQUERY.CRITPK 
			AND RI_CLAUSE_TO_CRIT_EXT.DATE_REVISED = MAXQUERY.MAXDATEREVISED
		);
		if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'RI_CLAUSE_TO_CRIT_EXT')
		  ALTER TABLE RI_CLAUSE_TO_CRIT_EXT ADD CONSTRAINT RI_CLAUSE_TO_CRIT_EXT_PK PRIMARY KEY (RI_CLAUSE_TO_CRIT_PK);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
