/*
  TIPQA DELTEK V7.1.1.42 Script
  SQL used to create User, Schema, and add VIEW store table
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

  Description:
  Core setup on Interface Host systems to allow us to 
    store information about which TIPQA views have been 
    created on the database.
           
  Scripts should be ran once for each system, but not 
    recreated on a regular basis due to the loss of information
    on which views that have previously been created.
  
  mob 1/3/17 #34120: Rollback 31905.
  bsb 6/21/16 3105 Frank  ran into a problem that was an orphaned  users and found running this with the name changed to be correct
  USE CPADMIN ALTER USER TIPQA79 WITH LOGIN=TIPQA79
  bsb 6/21/16 31905 added use %tcp which is the CPADMIN access script 
  mob 09/15/2014: Fixed the mispelled server_principles.
  bsb 9/06/13 #26576 MSSQL collation requires lower case system tables and uppercase TIP tables and fields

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

