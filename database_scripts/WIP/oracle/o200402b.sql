/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 04/02/2020
   versions: 10.0.0.11
      issue: 40283
       desc: Point Part Number Status field at the actual SR Part Number Status Supplier Status field,
	         delete Supplier Status from the SR Master Query Relation section, and add Supplier Status
			 as a fast find query for SR Master Query.
*/

UPDATE Q_FIELD SET DB_FIELD = 'SR_PART_NUMBER_STATUS.SUPPLIER_STATUS' WHERE ID = 14;
DELETE FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = 341;
INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
VALUES ('SM', 7, 11, NULL, NULL, NULL);
COMMIT;