/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj Patel
       date: 08/13/2019
   versions: 10.0.0-TIPWEB.05	
      issue: Unknown
       desc: Script to add CA Status field in CA query builder quick find
 New Fields: N/A
*/

insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values ('CA', 81, 2, null, null, null);

UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER + 1 where Q_TYPE = 'CA' and Q_FIELD_ID not in (53, 81);

Insert Into SQL_UPDATE values ('m190813a', '7.10.10', GETDATE(), GETDATE());
