/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/29/2020
   versions: 10.0.0.14
      issue: TWJ-443
       desc: Populating CH_TYPE_KEY to give us a stable value across all versions of the CH_TYPE.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @zcnt int
DECLARE @cht CURSOR;
DECLARE @lastBu NVARCHAR(3);
DECLARE @lastType NVARCHAR(2);
DECLARE @bu NVARCHAR(3);
DECLARE @chtype NVARCHAR(2);
DECLARE @pk NUMERIC(10,0)

select @filename = 'm200729i'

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
      set @cnt = 0;
      set @lastBu = '';
      set @lastType = '';
      set @zcnt = 0;
      
      select @cnt = count(1) from Z_GLOBAL_ID where name = 'CH_TYPE_KEY';
      if @cnt < 1
      BEGIN

        
		SET @cht = CURSOR FOR
			select BUSINESS_UNIT, CH_TYPE, CH_TYPE_PK FROM CH_TYPE ORDER BY BUSINESS_UNIT, CH_TYPE

		OPEN @cht 
			FETCH NEXT FROM @cht 
			INTO @bu, @chtype, @pk
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
                if @bu <> @lastBu OR @chtype <> @lastType 
                begin
                    set @cnt += 1;
                    set @lastBu = @bu;
                    set @lastType = @chtype;
                end
                
                UPDATE CH_TYPE SET CH_TYPE_KEY = @cnt WHERE CH_TYPE_PK = @pk;
                
				FETCH NEXT FROM @cht 
                INTO @bu, @chtype, @pk
			END
		CLOSE @cht ;
		DEALLOCATE @cht;
        
        set @cnt += 1;
        INSERT INTO Z_GLOBAL_ID VALUES ('CH_TYPE_KEY', @cnt);
        
      END
      
	END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go