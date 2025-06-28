/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/25/2020
   versions: WEB
      issue: TWJ-10
       desc: Update display orders for existing records in G_DASHBOARD_USER_WEB table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @userCursor CURSOR;
DECLARE @rowCursor CURSOR;
DECLARE @loginid NVARCHAR(12);
DECLARE @counter    INT = 1
DECLARE @dashBoardUserpk NUMERIC(8);
DECLARE @displayOrder NUMERIC(4);

select @filename = 'm200625g'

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
		  
	BEGIN
		SET @userCursor = CURSOR FOR
			select DISTINCT LOGINID FROM  G_DASHBOARD_USER_WEB
		OPEN @userCursor 
			FETCH NEXT FROM @userCursor 
			INTO @loginid
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
			  SET @rowCursor = CURSOR FOR
					SELECT G_DASHBOARD_USER_WEB_PK, DISPLAY_ORDER 
					  from G_DASHBOARD_USER_WEB
					  WHERE LOGINID = @loginid ORDER BY DISPLAY_ORDER
					  
					  SET @counter = 1
					  OPEN @rowCursor
					  
					 FETCH NEXT FROM @rowCursor INTO 
						@dashBoardUserpk,
						@displayOrder
					  WHILE @@FETCH_STATUS = 0
						BEGIN
							if @displayOrder <> @counter
							BEGIN
								UPDATE G_DASHBOARD_USER_WEB
									SET DISPLAY_ORDER = @counter
									WHERE G_DASHBOARD_USER_WEB_PK = @dashBoardUserpk;
							END
							SET @counter = @counter + 1
							FETCH NEXT FROM @rowCursor INTO 
								@dashBoardUserpk,
								@displayOrder
						END
					CLOSE @rowCursor ;
					DEALLOCATE @rowCursor;
					  
					  
				FETCH NEXT FROM @userCursor 
					INTO @loginid
			END
		CLOSE @userCursor ;
		DEALLOCATE @userCursor;
	END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go