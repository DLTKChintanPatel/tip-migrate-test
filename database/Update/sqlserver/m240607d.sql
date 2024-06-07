/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 06/07/2024
    versions: 10.18.2
    issue: 2159155
    desc: Add unique index CA_6M_POPUP_CODES_REL_PK ON CA_6M_POPUP_CODES_REL table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cname  NVARCHAR(128)
select @filename = 'm240607d'
DECLARE @dupKey int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.2';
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


    -- CA_6M_POPUP_CODES_REL: DELETE THE CONSTRAINT FIRST  -BEGINS
    
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('CA_6M_POPUP_CODES_REL')
        and o.type = 'PK'
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE CA_6M_POPUP_CODES_REL DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('CA_6M_POPUP_CODES_REL', 'CA_6M_POPUP_CODES_REL_PK');
    if @ex > 0
    begin
        DROP INDEX CA_6M_POPUP_CODES_REL.CA_6M_POPUP_CODES_REL_PK;
    end;

    set @ex = dbo.indexExists('CA_6M_POPUP_CODES_REL', 'CA_6M_POPUP_CODES_REL_PK');
    if @ex < 1
    begin
		SELECT @dupKey = COUNT(*)
		FROM (
		SELECT COUNT(*) as counts FROM CA_6M_POPUP_CODES_REL  GROUP BY CA_6M_POPUP_PK, G_DLL_CODES_PK
		) AS record_counts
		WHERE record_counts.counts > 1;
		IF @dupKey > 0
			begin
				THROW 50001, 'Cannot CREATE UNIQUE INDEX. CA_6M_POPUP_CODES_REL table has multiple records for CA_6M_POPUP_PK, G_DLL_CODES_PK combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
			end;
        CREATE UNIQUE INDEX CA_6M_POPUP_CODES_REL_PK ON CA_6M_POPUP_CODES_REL ( CA_6M_POPUP_PK, G_DLL_CODES_PK );
    end;
   

	------------------------------ END
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end

go
