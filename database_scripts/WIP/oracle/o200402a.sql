/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 04/02/2020
   versions: 10.0.0.11
      issue: 40283
       desc: Rename relation Supplier Status field to Part Number Supplier Status
*/

UPDATE Q_FIELD SET DISPLAY_KEY = 'PART_NUMBER_SUPPLIER_STATUS' WHERE ID = 341;
COMMIT;
