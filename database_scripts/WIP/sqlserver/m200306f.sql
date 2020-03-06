/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/06/2019
   versions: WEB
      issue: TQ-1936
       desc: Add BATCH_NUMBER field in SN_TRANS_HIST, SN_CUSTOM_DATA, SN_CUST_DATA_CALC_HIST and SN_TRANS_HIST_AUDIT
*/

ALTER TABLE SN_TRANS_HIST
ADD BATCH_NUMBER nvarchar(3)


ALTER TABLE SN_CUSTOM_DATA
ADD BATCH_NUMBER nvarchar(3)

ALTER TABLE SN_CUST_DATA_CALC_HIST 
ADD BATCH_NUMBER nvarchar(3)


ALTER TABLE SN_TRANS_HIST_AUDIT
ADD BATCH_NUMBER nvarchar(3)
