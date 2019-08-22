-- add field to indicate whether the values supplied should be forced to uppercase or not

ALTER TABLE Q_FIELD ADD FORCE_UPPER VARCHAR2(1 CHAR) DEFAULT 'F';