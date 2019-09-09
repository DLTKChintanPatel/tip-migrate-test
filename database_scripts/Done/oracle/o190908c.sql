/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/08/2019
   versions: WEB
      issue: 
       desc: Add new field in G_ITEM_MASTER_EXT and TCM_SETUP
 New Fields: SEND_BUYER_MAT_OVER_CONS_NOTIF, MATL_OVER_CONS_NOTIF_TEMPLATE
*/

alter table G_ITEM_MASTER_EXT add SEND_BUYER_MAT_OVER_CONS_NOTIF varchar2(1 char);
update G_ITEM_MASTER_EXT set SEND_BUYER_MAT_OVER_CONS_NOTIF = 'F' where SEND_BUYER_MAT_OVER_CONS_NOTIF is null;

alter table TCM_SETUP add MATL_OVER_CONS_NOTIF_TEMPLATE varchar2(100 char);

Insert Into SQL_UPDATE values ('o190908c', '7.10.11', SYSDATE, SYSDATE);
