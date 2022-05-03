/*
  TIPQA DELTEK V7.1.1.42 Script
  Version 16.02
  Copyright (C) TIP Technologies, Inc. 1989-2022
  
  Description:
	SQL used to create User, Schema, and add VIEW store table
*/

USE []
GO
IF NOT EXISTS (SELECT name FROM sys.server_principals WHERE name = '<TIPQAWEBVIEW>')
  CREATE LOGIN [<TIPQAWEBVIEW>] WITH PASSWORD='TipqaAdmin1', CHECK_EXPIRATION=OFF, CHECK_POLICY=OFF, DEFAULT_DATABASE=
GO
IF NOT EXISTS (SELECT name FROM sys.database_principals WHERE name = '<TIPQAWEBVIEW>' and type = 'S')
  CREATE USER [<TIPQAWEBVIEW>] FOR LOGIN [<TIPQAWEBVIEW>]
GO
IF NOT EXISTS(select name from sys.schemas where name = '<TIPQAWEBVIEW>')
BEGIN
  EXEC sys.sp_executesql N'CREATE SCHEMA [<TIPQAWEBVIEW>] AUTHORIZATION [<TIPQAWEBVIEW>]'
  ALTER USER [<TIPQAWEBVIEW>] with DEFAULT_SCHEMA = [<TIPQAWEBVIEW>];
END
GO

