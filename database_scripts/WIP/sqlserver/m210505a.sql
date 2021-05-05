/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/05/2021
   versions: 10.0.0.16
      issue: TWJ-5175
       desc: Populate Route code and route number for spec inst which have them blank
*/

DECLARE @filename varchar(10)
DECLARE @res int
/* TODO: change file name */
select @filename = 'm210505a'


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
    DECLARE @SnSpecInstCursor CURSOR;
	DECLARE @RouteCode NVARCHAR(32);
    DECLARE @RouteNumber INT;
	DECLARE @SnSpecInstPk INT;
	BEGIN
		SET @SnSpecInstCursor = CURSOR FOR
		SELECT grc.ROUTE_CODE, grc.ROUTE_NUMBER, ssi.SN_SPEC_INSTRUCTIONS_PK FROM SN_SPEC_INSTRUCTIONS ssi 
		LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT ssie 
		ON ssie.SPEC_INST_SN = ssi.SPEC_INST_SN 
		AND ssie.SPEC_INST_REV = ssi.SPEC_INST_REV 
		AND ssie.BUSINESS_UNIT = ssi.BUSINESS_UNIT
		LEFT JOIN G_ROUTE_CODE grc
		ON grc.PLAN_NUMBER = ssie.PLAN_NUMBER 
		AND  grc.PLAN_REVISION = ssie.PLAN_REVISION 
		AND grc.BUSINESS_UNIT = ssie.BUSINESS_UNIT
		AND grc.R_STATUS = 'A'
		WHERE ssi.ROUTE_CODE IS NULL
		AND ssie.PLAN_NUMBER != 0  

		OPEN @SnSpecInstCursor 
		FETCH NEXT FROM @SnSpecInstCursor 
		INTO @RouteCode, @RouteNumber, @SnSpecInstPk

		WHILE @@FETCH_STATUS = 0
		BEGIN
		
		   UPDATE SN_SPEC_INSTRUCTIONS 
		   SET ROUTE_CODE = @RouteCode, ROUTE_NUMBER = @RouteNumber
		   WHERE SN_SPEC_INSTRUCTIONS_PK = @SnSpecInstPk
		 
			
		  FETCH NEXT FROM @SnSpecInstCursor INTO @RouteCode, @RouteNumber, @SnSpecInstPk
		END; 

		CLOSE @SnSpecInstCursor ;
		DEALLOCATE @SnSpecInstCursor;
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go