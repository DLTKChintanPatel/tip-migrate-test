/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 10/01/2019
    versions: 10.0.0.6	
      issue: 
       desc: Remove incorrect entries from Q_TYPE_QUICKFIELD
*/


Delete From Q_TYPE_QUICKFIELD Where Q_TYPE = 'MANUFAC_PLAN' And Q_FIELD_ID IN (805, 806, 807, 808, 809, 810);

Insert Into SQL_UPDATE values ('o191001b', '10.0.0.06', SYSDATE, SYSDATE);