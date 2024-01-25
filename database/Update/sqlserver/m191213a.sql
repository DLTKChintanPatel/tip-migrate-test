/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 12/13/2019
   versions: 10.0.0.08
      issue: 
       desc: Correction SQL to update the SQL_UPDATE table incase SQL 190508a already ran
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191213a'
DECLARE @v_completed DATETIME

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
	if exists (Select * From sys.columns Where object_id = OBJECT_ID(N'G_UI_ELEMENTS') And name = 'DATA_CAPTURE_LEVEL')
	begin
	  IF EXISTS ( select * from sql_update WHERE update_filename = 'm190508a')
      BEGIN
        SELECT @v_completed = completed
          FROM sql_update
          WHERE update_filename = 'm190508a'
      
        IF @v_completed IS NULL
          UPDATE sql_update SET completed = getdate() WHERE update_filename = 'm190508a'
              
      END
      ELSE
        BEGIN
          insert into SQL_UPDATE (UPDATE_FILENAME, VERSION, STARTED, COMPLETED)
            VALUES ('m190508a', '7.10.9', getdate(), getdate() )
        END;
	
	end
		
	execute update_end_step @p_update_filename = @filename;
	
end
go