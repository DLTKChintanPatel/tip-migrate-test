-- Add column to hold notification template for email change, WR 38440

ALTER TABLE SN_SETUP_EXT ADD NOTIFY_TEMPLATE VARCHAR2(100 CHAR);