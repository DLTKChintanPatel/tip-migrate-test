/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 14/01/2019
   versions: WEB
      issue: TQ-1474
       desc: Create G_TABLE_DATES table if not exists before apply licence from DB-Updater
*/

IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES WHERE  TABLE_NAME = 'G_TABLE_DATES')
BEGIN
CREATE TABLE G_TABLE_DATES (
	TABLE_NAME nvarchar(32) NOT NULL,
	DATE_MODIFIED datetime,
	BUSINESS_UNIT nvarchar(3) NOT NULL,
	G_TABLE_DATES_PK numeric(10,0) NOT NULL IDENTITY(1,1),
	CONSTRAINT G_TABLE_DATES_PK PRIMARY KEY (G_TABLE_DATES_PK)
);
CREATE UNIQUE INDEX GTABLEDATES001 ON G_TABLE_DATES (TABLE_NAME,BUSINESS_UNIT);
END