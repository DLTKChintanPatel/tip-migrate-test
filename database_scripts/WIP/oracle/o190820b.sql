/* Add comments mtsn and attachment group fields to SR Qualitative Analysis records. */

ALTER TABLE SR_QIC_RANKS ADD COMMENTS_MTSN NUMERIC(10, 0) NULL;
ALTER TABLE SR_QIC_RANKS ADD ATTACHMENT_GRP NUMERIC(10, 0) NOT NULL;
COMMIT;