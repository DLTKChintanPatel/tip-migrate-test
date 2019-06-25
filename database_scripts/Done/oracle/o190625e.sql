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

alter table SPC_WECO_RESULT add RANGE_9_SUCC_IN_ZONE_C varchar2(1 char);
alter table SPC_WECO_RESULT add XBAR_9_SUCC_IN_ZONE_C varchar2(1 char);
