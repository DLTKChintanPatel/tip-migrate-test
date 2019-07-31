/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add NC Type settings for custom email notifications
*/

ALTER TABLE NC_TYPE_EXT MODIFY NOTI_TEMPLT_WARN_USER DEFAULT('Default NC Escalation Template');
ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_REASSIGNED VARCHAR2(100 char) DEFAULT('Default NC Notification Template');

ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_REASSIGNED VARCHAR2(100 char);

Insert Into SQL_UPDATE values ('o190730d', '7.10.10', SYSDATE, SYSDATE);
