/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 25/06/2019
   versions: 7.10.9
      issue: 
       desc:  
 New Fields: 
*/

INSERT INTO dbo.CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('DAYREMAIN', 'tcmDate', 'DAYS_REMAINING', 'number', 'T');

INSERT INTO dbo.CONDITIONAL_OP_GROUP (NAME) VALUES ('tcmDate');

UPDATE dbo.CONDITIONAL_FIELD SET OP_GROUP_NAME = 'tcmDate' WHERE ID = 'shelfLifeExpirationDate' AND MODULE_TYPE = 'SN';

UPDATE dbo.CONDITIONAL_FIELD SET OP_GROUP_NAME = 'tcmDate' WHERE ID = 'roomTemperatureExpirationDate' AND MODULE_TYPE = 'SN';
