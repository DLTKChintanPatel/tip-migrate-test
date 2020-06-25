/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Travis Bemann
       date: 06/24/2020
      issue: TWJ-245
       desc: Added Location Comments to GT > Master / Process > Query Quick Find and GT > Process > Query Query Builder.
*/

insert into Q_TYPE_FIELDS
    (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
values
    ('GT_PR', 895, 26, NULL, NULL, NULL, NULL);

insert into Q_TYPE_QUICKFIELD
    (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
values
    ('GT_PR', 895, 55, NULL, NULL, NULL);

insert into Q_TYPE_QUICKFIELD
    (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
values
    ('GT_MS', 895, 80, NULL, NULL, NULL);

commit;