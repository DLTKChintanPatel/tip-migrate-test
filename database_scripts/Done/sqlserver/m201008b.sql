/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 10/08/2020
   versions: 10.0.0.15
      issue: TWJ-1841
       desc: Populating AM_TYPE_KEY to give us a stable value across all versions of the AM_TYPE.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ex int
DECLARE @cht CURSOR;
DECLARE @lastBu NVARCHAR(3);
DECLARE @lastType NVARCHAR(10);
DECLARE @bu NVARCHAR(3);
DECLARE @amtype NVARCHAR(10);
DECLARE @pk NUMERIC(10,0);
DECLARE @tkey NUMERIC(10,0);

select @filename = 'm201008b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
        set @cnt = (SELECT MAX(COALESCE(AM_TYPE_KEY, 0)) FROM AM_TYPE);
        set @lastBu = '';
        set @lastType = '';
        
		SET @cht = CURSOR FOR
			select BUSINESS_UNIT, AUDIT_TYPE_CODE, COALESCE(AM_TYPE_KEY, 0), AM_TYPE_PK FROM AM_TYPE ORDER BY BUSINESS_UNIT, AUDIT_TYPE_CODE

		OPEN @cht 
			FETCH NEXT FROM @cht 
			INTO @bu, @amtype, @tkey, @pk
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
                if @bu <> @lastBu OR @amtype <> @lastType 
                begin
                    if @tkey = 0
                    begin
                        set @cnt += 1;
                        set @lastBu = @bu;
                        set @lastType = @amtype;
                        set @tkey = @cnt;
                    end
                end
                
                UPDATE AM_TYPE SET AM_TYPE_KEY = @tkey WHERE AM_TYPE_PK = @pk;
                
				FETCH NEXT FROM @cht 
                INTO @bu, @amtype, @tkey, @pk
			END
		CLOSE @cht ;
		DEALLOCATE @cht;
        
		if @cnt is null
			set @cnt = 0
		else
			set @cnt += 1;
        
        select @ex = count(1) from Z_GLOBAL_ID where name = 'AM_TYPE_KEY';
        if @ex < 1
          INSERT INTO Z_GLOBAL_ID VALUES ('AM_TYPE_KEY', @cnt);
        else 
          UPDATE Z_GLOBAL_ID SET NEXT_ID = @cnt WHERE name = 'AM_TYPE_KEY';

	END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go