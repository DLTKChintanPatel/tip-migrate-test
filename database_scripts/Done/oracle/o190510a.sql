/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 05/10/2019
   versions: 7.10.9
      issue: 36591
       desc: Need new field to have ability to capture the data at Operation Level or Piece level
 New Fields: DATA_CAPTURE_LEVEL	
*/


alter table SN_CUSTOM_DATA add SERIAL_NUM varchar2(40 char);
alter table SN_CUSTOM_DATA add SN_TRANS_HIST_SNSN number(10, 0);
UPDATE SN_CUSTOM_DATA SET SN_TRANS_HIST_SNSN = 0;
alter table SN_CUSTOM_DATA modify (SN_TRANS_HIST_SNSN not null);
drop index SN_CUSTOM_DATA.SN_CUSTOM_DATA001;