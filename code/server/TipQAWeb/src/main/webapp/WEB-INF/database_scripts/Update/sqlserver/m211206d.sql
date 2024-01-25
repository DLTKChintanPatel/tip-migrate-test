/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: WEB
      issue: TWJ-5802
       desc: Change datatype of AM_AUDIT_TO_CRIT_HIST.DATE_MODIFIED to datetime if type is date
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @dt varchar(12)
select @filename = 'm211206d'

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
    set @ex = dbo.columnExists('AM_AUDIT_TO_CRIT_HIST', 'DATE_MODIFIED');
	if @ex > 0
	begin
        set @dt = (SELECT DATA_TYPE 
            FROM INFORMATION_SCHEMA.COLUMNS
            WHERE 
                TABLE_NAME = 'AM_AUDIT_TO_CRIT_HIST' AND 
                COLUMN_NAME = 'DATE_MODIFIED');
        if @dt = 'date'
        begin 
        
            set @ex = (SELECT count(*) 
                        FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS 
                        WHERE CONSTRAINT_NAME ='AM_AUDIT_TO_CRIT_HIST01')
            if @ex > 0
            begin
                ALTER TABLE AM_AUDIT_TO_CRIT_HIST DROP CONSTRAINT AM_AUDIT_TO_CRIT_HIST01;
            end;

            set @ex = dbo.indexExists('AM_AUDIT_TO_CRIT_HIST', 'AM_AUDIT_TO_CRIT_HIST01');
            if @ex > 0
            begin
                DROP INDEX AM_AUDIT_TO_CRIT_HIST01 ON AM_AUDIT_TO_CRIT_HIST;
            end;
		    
            ALTER TABLE AM_AUDIT_TO_CRIT_HIST ALTER COLUMN DATE_MODIFIED datetime;    

            ALTER TABLE AM_AUDIT_TO_CRIT_HIST ADD CONSTRAINT AM_AUDIT_TO_CRIT_HIST01 UNIQUE (AUDIT_TYPE_CODE, CRIT_CODE, BUSINESS_UNIT, DATE_MODIFIED);
            
            set @ex = dbo.indexExists('AM_AUDIT_TO_CRIT_HIST', 'AM_AUDIT_TO_CRIT_HIST01');
            if @ex < 1
            begin
               CREATE INDEX AM_AUDIT_TO_CRIT_HIST01 ON AM_AUDIT_TO_CRIT_HIST (AUDIT_TYPE_CODE, CRIT_CODE, BUSINESS_UNIT, DATE_MODIFIED);
            end;
            
         end;
	end;
	
    
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
