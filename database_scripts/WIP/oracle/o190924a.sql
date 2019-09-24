-- add flag on business unit to allow multiple users to login from the same station, record that station

ALTER TABLE G_BUSINESS_UNIT ADD (ALLOW_MULTI_TIME VARCHAR2(1 CHAR) DEFAULT 'F');

ALTER TABLE SFE_CLOCK ADD (CLOCK_FROM_MACHINE VARCHAR2(100 CHAR) );