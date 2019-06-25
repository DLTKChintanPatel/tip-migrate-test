/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/19/2019
   versions: WEB
      issue: 
       desc:
 New Fields: RANGE_9_SUCC_IN_ZONE_C, XBAR_9_SUCC_IN_ZONE_C
*/

ALTER TABLE SPC_WECO_RESULT ADD RANGE_9_SUCC_IN_ZONE_C nvarchar(1);
ALTER TABLE SPC_WECO_RESULT ADD XBAR_9_SUCC_IN_ZONE_C nvarchar(1);
