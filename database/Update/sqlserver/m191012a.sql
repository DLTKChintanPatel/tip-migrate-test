/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/12/2019
   versions: WEB
      issue: TQ-1163
       desc: alter unique index of G_ROUTE_CODE table
 New Fields: 
*/



DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191012a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
  if exists (select * from sysindexes where name = 'G_ROUTE_CODE001')
    DROP INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE;

  if Not exists (select * from sysindexes where name = 'G_ROUTE_CODE001')
    CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION);
	
	execute update_end_step @p_update_filename = @filename;
end
go
