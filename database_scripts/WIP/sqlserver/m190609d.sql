CREATE TABLE STG_ASL
(
  SUPPLIER_NUMBER         NVARCHAR(30),
  SITE_CODE               NVARCHAR(15)                                                     NOT NULL,
  PART_NUMBER             NVARCHAR(50)                                                     NOT NULL,
  SUPPLIER_STATUS                   NVARCHAR(20)                                                     NOT NULL,
  BUSINESS_UNIT           NVARCHAR(3)                                                      NOT NULL,

  TRANS_TYPE              NVARCHAR(1) COLLATE SQL_LATIN1_GENERAL_CP1_CI_AS                 NOT NULL,
  R_STATUS                NVARCHAR(1) COLLATE SQL_LATIN1_GENERAL_CP1_CI_AS DEFAULT 'A'     NOT NULL,
  ERROR_CODE              NUMERIC(1, 0)                                                    NULL,
  ERROR_MSG               NVARCHAR(MAX) COLLATE SQL_LATIN1_GENERAL_CP1_CI_AS               NULL,
  HOST_LAST_IMPORT_DATE   DATETIME                                                         NULL,
  HOST_LAST_MODIFIED_DATE DATETIME,
  HOST_MRP_TYPE           NVARCHAR(20)                                     DEFAULT 'TIPQA' NOT NULL,
  HOST_ORGANIZATION       NVARCHAR(10),


  ASL_ID                  NUMERIC(10) IDENTITY (1,1)
    CONSTRAINT ASL_ID
      PRIMARY KEY
)