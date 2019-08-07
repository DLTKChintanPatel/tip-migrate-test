/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Remove R_STATUS and add SESSION_ID to G_LOGGED_IN_USERS
 New Fields: 
*/

DECLARE @ConstraintName nvarchar(200);
SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS 
WHERE PARENT_OBJECT_ID = OBJECT_ID('G_LOGGED_IN_USERS')
AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
                        WHERE NAME = N'R_STATUS'
                        AND object_id = OBJECT_ID(N'G_LOGGED_IN_USERS'));
IF @ConstraintName IS NOT NULL EXEC('ALTER TABLE G_LOGGED_IN_USERS DROP CONSTRAINT ' + @ConstraintName);

ALTER TABLE G_LOGGED_IN_USERS DROP COLUMN R_STATUS;
ALTER TABLE G_LOGGED_IN_USERS ADD SESSION_ID nvarchar(100) NOT NULL;
CREATE UNIQUE INDEX G_LOGGED_IN_USERS_001 ON G_LOGGED_IN_USERS (BUSINESS_UNIT,LOGINID,SESSION_ID);

Insert Into SQL_UPDATE values ('m190805g', '7.10.10', GETDATE(), GETDATE());
