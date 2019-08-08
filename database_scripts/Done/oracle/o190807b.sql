/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/07/2019
   versions: WEB
      issue: TQ-160
       desc: Add column WORK_SHIFT in SFE_CLOCK, SN_TRANS_HIST, SN_TRANS_HIST_AUDIT table 
 New Fields: WORK_SHIFT
*/

ALTER TABLE SFE_CLOCK ADD WORK_SHIFT varchar2(20 char);

ALTER TABLE SN_TRANS_HIST ADD WORK_SHIFT varchar2(20 char);
ALTER TABLE SN_TRANS_HIST_AUDIT ADD WORK_SHIFT varchar2(20 char);

Insert Into SQL_UPDATE values ('o190807b', '7.10.10', SYSDATE, SYSDATE);
