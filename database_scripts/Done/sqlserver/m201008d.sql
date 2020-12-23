/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 10/08/2020
   versions: 10.0.0.15
      issue: TWJ-1841
       desc: Populating IP_TYPE_KEY to give us a stable value across all versions of the IP_TYPE.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ex int
DECLARE @cht CURSOR;
DECLARE @lastBu NVARCHAR(3);
DECLARE @lastType NVARCHAR(10);
DECLARE @bu NVARCHAR(3);
DECLARE @iptype NVARCHAR(10);
DECLARE @pk NUMERIC(10,0)
DECLARE @tkey NUMERIC(10,0);

select @filename = 'm201008d'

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
        set @cnt = (SELECT MAX(COALESCE(IP_TYPE_KEY, 0)) FROM IP_TYPE);
        set @lastBu = '';
        set @lastType = '';
        
		SET @cht = CURSOR FOR
			select BUSINESS_UNIT, TYPE_CODE, COALESCE(IP_TYPE_KEY, 0), IP_TYPE_PK FROM IP_TYPE ORDER BY BUSINESS_UNIT, TYPE_CODE

		OPEN @cht 
			FETCH NEXT FROM @cht 
			INTO @bu, @iptype, @tkey, @pk
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
                if @bu <> @lastBu OR @iptype <> @lastType 
                begin
                    if @tkey = 0
                    begin
                        set @cnt += 1;
                        set @lastBu = @bu;
                        set @lastType = @iptype;
                        set @tkey = @cnt;
                    end
                end
                
                UPDATE IP_TYPE SET IP_TYPE_KEY = @tkey WHERE IP_TYPE_PK = @pk;
                
				FETCH NEXT FROM @cht 
                INTO @bu, @iptype, @tkey, @pk
			END
		CLOSE @cht ;
		DEALLOCATE @cht;
        
        if @cnt is null
			set @cnt = 0
		else
			set @cnt += 1;
        
        select @ex = count(1) from Z_GLOBAL_ID where name = 'IP_TYPE_KEY';
        if @ex < 1
          INSERT INTO Z_GLOBAL_ID VALUES ('IP_TYPE_KEY', @cnt);
        else 
          UPDATE Z_GLOBAL_ID SET NEXT_ID = @cnt WHERE name = 'IP_TYPE_KEY';

	END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go