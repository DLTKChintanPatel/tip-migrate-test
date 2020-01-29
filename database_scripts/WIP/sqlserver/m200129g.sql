/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K
       date: 01/29/2020
      issue: db update scripts
       desc: add functions to make it simple to determine existence of tables/columns/indices
*/

create function tableExists ( @tname nvarchar(30) )
returns int
as
begin
	declare @tid int;
	declare @retval int;
	select @tid = object_id from sys.tables where name = @tname;
	if  @tid is not null 
		set @retval = 1;
	else
		set @retval = 0;
	return @retval
end
go

create function columnExists ( @tname nvarchar(30), @cname nvarchar(30) )
returns int
as
begin
	declare @tid int;
	declare @cnt int;
	select @tid = object_id from sys.tables where name = @tname;
	if  @tid is not null 
		select @cnt = count(1) from sys.columns where object_id = @tid and name = @cname;
	else
		set @cnt = -1;
	return @cnt;
end
go

create function indexExists (  @tname nvarchar(30), @iname nvarchar(30) )
returns int
as
begin
declare @tid int;
	declare @cnt int;
	select @tid = object_id from sys.tables where name = @tname;
	if  @tid is not null 
		select @cnt = count(1) from sys.indexes where object_id = @tid and name = @iname;
	else
		set @cnt = -1;
	return @cnt;
end
go