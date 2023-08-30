/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/31/2023
   versions: 
      issue: 1937410
       desc: This script wii be be used to increase the Route Code field to support up to 50 chars.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm999999a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
    IF COL_LENGTH('G_OPERATION','ROUTE_CODE') IS NOT NULL
      ALTER TABLE G_OPERATION ALTER COLUMN ROUTE_CODE NVARCHAR(50) NULL;

    IF COL_LENGTH('G_OPERATION_HIST','ROUTE_CODE') IS NOT NULL
      ALTER TABLE G_OPERATION_HIST ALTER COLUMN ROUTE_CODE NVARCHAR(50) NULL;

    IF COL_LENGTH('NCLINE_D_HIST','ROUTE_CODE') IS NOT NULL
      ALTER TABLE NCLINE_D_HIST ALTER COLUMN ROUTE_CODE NVARCHAR(50) NULL;

    IF COL_LENGTH('G_ROUTE_CODE','ROUTE_CODE') IS NOT NULL
      ALTER TABLE G_ROUTE_CODE ALTER COLUMN ROUTE_CODE NVARCHAR(50) NOT NULL;

    IF COL_LENGTH('G_ROUTE_OPERATION_STEPS','ROUTE_CODE') IS NOT NULL
      ALTER TABLE G_ROUTE_OPERATION_STEPS ALTER COLUMN ROUTE_CODE NVARCHAR(50) NOT NULL;

    IF COL_LENGTH('NCLINE_D','ROUTE_CODE') IS NOT NULL
      ALTER TABLE NCLINE_D ALTER COLUMN ROUTE_CODE NVARCHAR(50) NULL;

    IF COL_LENGTH('SN_SPEC_INSTRUCTIONS','ROUTE_CODE') IS NOT NULL
      ALTER TABLE SN_SPEC_INSTRUCTIONS ALTER COLUMN ROUTE_CODE NVARCHAR(50) NULL;

    IF COL_LENGTH('STG_ROUTE_CODE','ROUTE_CODE') IS NOT NULL
      ALTER TABLE STG_ROUTE_CODE ALTER COLUMN ROUTE_CODE NVARCHAR(50) NOT NULL;


	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
