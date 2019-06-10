CREATE TABLE STG_ASL_STATUS
(
  STATUS_CODE             NVARCHAR(3)                                                      NOT NULL,
  STATUS                  NVARCHAR(20)                                                     NOT NULL,
  STATUS_DESC             NVARCHAR(30),
  INTERFACE_TYPE          NVARCHAR(12),

  TRANS_TYPE              NVARCHAR(1) COLLATE SQL_LATIN1_GENERAL_CP1_CI_AS                 NOT NULL,
  R_STATUS                NVARCHAR(1) COLLATE SQL_LATIN1_GENERAL_CP1_CI_AS DEFAULT 'A'     NOT NULL,
  ERROR_CODE              NUMERIC(1, 0)                                                    NULL,
  ERROR_MSG               NVARCHAR(MAX) COLLATE SQL_LATIN1_GENERAL_CP1_CI_AS               NULL,
  HOST_LAST_IMPORT_DATE   DATETIME                                                         NULL,
  HOST_LAST_MODIFIED_DATE DATETIME,
  HOST_MRP_TYPE           NVARCHAR(20)                                     DEFAULT 'TIPQA' NOT NULL,
  HOST_ORGANIZATION       NVARCHAR(10),

  STG_ASL_STATUS_PK       NUMERIC(10) IDENTITY (1,1)
    CONSTRAINT STG_ASL_STATUS_PK
      PRIMARY KEY
)