/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis Solutions
       date: 03/12/2019
      issue: 1563
       desc: Remove Duplicate data from DM_CATEGORY_EXT and Add Primary key constraint in DM_CATEGORY_EXT
 Modified Field: DM_CATEGORY_PK	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191204a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename;
	
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	WITH CTE AS(
	   SELECT DM_CATEGORY_PK, DATE_REVISED, REVISED_BY, BUSINESS_UNIT, ROW_NUMBER()OVER(PARTITION BY DM_CATEGORY_PK ORDER BY DATE_REVISED DESC) RN
	   FROM DM_CATEGORY_EXT
	)
	DELETE FROM CTE WHERE RN > 1

	if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'DM_CATEGORY_EXT')
	 ALTER TABLE DM_CATEGORY_EXT ADD PRIMARY KEY (DM_CATEGORY_PK)

	execute update_end_step @p_update_filename = @filename;
end
go
