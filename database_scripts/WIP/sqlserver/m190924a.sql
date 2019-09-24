-- add flag on business unit to allow multiple users to login from the same station, record that station

ALTER TABLE G_BUSINESS_UNIT ADD ALLOW_MULTI_TIME NVARCHAR(1) DEFAULT 'F' WITH VALUES;

ALTER TABLE SFE_CLOCK ADD CLOCK_FROM_MACHINE NVARCHAR(100);