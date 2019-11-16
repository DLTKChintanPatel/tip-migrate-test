/* Add a column for notification templates to the SN setup. */
/* Author: tab */
/* Date: 2019-11-16  */
ALTER TABLE SN_SETUP_EXT ADD NOTIFY_TEMPLATE VARCHAR2(256);
COMMIT;