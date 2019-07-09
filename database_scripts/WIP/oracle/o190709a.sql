/* Add Sub Step Number field to SN Lower Level table. */
ALTER TABLE SN_LOWER_LEVEL ADD STEP_ORDER_SUB NUMERIC(10, 0) NULL;
COMMIT;