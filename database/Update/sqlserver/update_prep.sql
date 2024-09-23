-- --------------------------------------------------------------------------
-- Create SQL_UPDATE table if needed.  
-- --------------------------------------------------------------------------

if Not exists (select * from sysobjects where name = 'SQL_UPDATE')
 Begin
  CREATE TABLE SQL_UPDATE
    (	UPDATE_FILENAME    VARCHAR(15),
	VERSION            VARCHAR(10),
	STARTED            DATETIME,
	COMPLETED          DATETIME);
 End
GO

if Not exists (select * from sysindexes where name = 'SQL_UPDATE_PK')
  CREATE UNIQUE INDEX SQL_UPDATE_PK ON SQL_UPDATE(UPDATE_FILENAME);
GO

-- --------------------------------------------------------------------------
--
-- Function to return a value of 0 or 1, depending on whether an update module 
-- should fail or continue, respectively.  A status is determined to "fail" if 
-- it has already been completed, if the previous step has not completed or if 
-- a SQL error happens in this function.
--
-- --------------------------------------------------------------------------
IF EXISTS (select * from sysobjects where name = 'update_begin_step')
  DROP PROCEDURE update_begin_step
GO

CREATE procedure update_begin_step (@p_update_filename VARCHAR(20), @p_version VARCHAR(10))
AS
BEGIN
  DECLARE @v_version varchar(10)
  DECLARE @v_completed DATETIME
  DECLARE @v_result INT

  set @v_result = 1
  IF EXISTS ( select * from sql_update WHERE update_filename = @p_update_filename)
    BEGIN
      SELECT @v_version = version, @v_completed = completed
        FROM sql_update
        WHERE update_filename = @p_update_filename
      
      IF @v_completed IS NULL
        set @v_result = 0
      ELSE
        set @v_result = 1      
    END
  ELSE
    BEGIN
      insert into SQL_UPDATE (UPDATE_FILENAME, VERSION, STARTED)
        VALUES (@p_update_filename, @p_version, getdate() )
      set @v_result = 0
    END;

  RETURN @v_result
END
GO

-- --------------------------------------------------------------------------
--
-- Function to return a value of 0 or 1, depending on whether an update module 
-- should fail or continue, respectively.  A status is determined to "fail" if 
-- it has already been completed, if the previous step has not completed or if 
-- a SQL error happens in this function.
--
-- --------------------------------------------------------------------------
IF EXISTS (select * from sysobjects where name = 'update_end_step')
  DROP PROCEDURE update_end_step
GO

CREATE procedure update_end_step (@p_update_filename VARCHAR(20))
AS
BEGIN
  DECLARE @v_result INT
  IF EXISTS ( select count(*) from sql_update WHERE update_filename = @p_update_filename)
    BEGIN
      UPDATE sql_update
        SET completed = getdate()
        WHERE update_filename = @p_update_filename
      
    END
END
GO

--
-- function to determine if table already exists
--
IF EXISTS (select * from sysobjects where name = 'tableExists')
  DROP FUNCTION tableExists;
GO

create function tableExists ( @tname nvarchar(128) )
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

--
-- function to determine if column already exists in table
--
IF EXISTS (select * from sysobjects where name = 'columnExists')
  DROP FUNCTION columnExists;
GO

create function columnExists ( @tname nvarchar(128), @cname nvarchar(128) )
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

--
-- function to determing if index already exists on table
--
IF EXISTS (select * from sysobjects where name = 'indexExists')
  DROP FUNCTION indexExists;
GO

create function indexExists (  @tname nvarchar(128), @iname nvarchar(128) )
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