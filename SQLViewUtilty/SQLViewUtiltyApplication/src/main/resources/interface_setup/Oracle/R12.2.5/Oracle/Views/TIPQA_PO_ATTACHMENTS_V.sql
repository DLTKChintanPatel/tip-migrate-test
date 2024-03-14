-- Default PO Attachments view --
create or replace view <TIPQAWEBVIEW>.TIPQA_PO_ATTACHMENTS_V
as
  select /*GET PO HEADER ATTACHMENTS */
     [TIPQA_VIEW_ORA_VERSION] 			  TIPQA_VIEW_VERSION
	, AD.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
	, 'A'                                 TRANS_TYPE
	, D.SECURITY_ID                       ORG_ID
	, PO.SEGMENT1                         PO_NUMBER
	, PO.TYPE_LOOKUP_CODE                 PO_TYPE
	, AD.ENTITY_NAME                      PO_LEVEL
	, NVL(NULL,0)                         RELEASE_NUM
	, NVL(NULL,0)                         PO_LINE
	, NVL(NULL,0)                         SHIPMENT_NUM
	, AD.SEQ_NUM                          SEQ_NUM
	, D.MEDIA_ID                          CLAUSE_CODE
	, D.SECURITY_ID                       SECURITY_ID
	, D.SECURITY_TYPE                     SECURITY_TYPE
	, D.DATATYPE_ID                       DATA_TYPE
	, DECODE(D.DATATYPE_ID, '1','SHORT TEXT','2','LONG TEXT','3','IMAGE','4','OLE OBJECT', '6','FILE') DATA_TYPE_DEF
	, D.STORAGE_TYPE                      STORAGE_TYPE
	, D.USAGE_TYPE                        USAGE_TYPE
	, DECODE(D.USAGE_TYPE, 'O','ONE TIME' ,'S' ,'TEMPLATE','T','TEMPLATE COPY') USAGE_TYPE_DEF
	, DCT.USER_NAME                       ATTACHMENT_CATEGORY
	, DT.TITLE                            ATTACHMENT_TITLE
	, DT.DESCRIPTION                      ATTACHMENT_DESC
	, DT.TITLE||'-'||DT.DESCRIPTION       CLAUSE_DESC
	, LDOC.LONG_TEXT                      LONG_TEXT
	, SDOC.SHORT_TEXT                     SHORT_TEXT
	, PO.PO_HEADER_ID                     PO_HEADER_ID
	, NULL                                PO_LINE_ID
	, NULL                                LINE_LOCATION_ID
	, AD.PK1_VALUE                        AD_PK1
  from
	  APPS.FND_ATTACHED_DOCUMENTS         AD
	, APPS.FND_DOCUMENTS                  D
	, APPS.FND_DOCUMENTS_TL               DT
	, APPS.FND_DOCUMENT_CATEGORIES_TL     DCT
	, APPS.FND_DOCUMENTS_LONG_TEXT        LDOC
	, APPS.FND_DOCUMENTS_SHORT_TEXT       SDOC
	, APPS.FND_DOCUMENTS_LONG_RAW         ADOC
	, APPS.PO_HEADERS_ALL                 PO
  where 1 = 1
	AND D.DOCUMENT_ID                   = AD.DOCUMENT_ID
	AND DT.DOCUMENT_ID                  = D.DOCUMENT_ID
	AND DCT.CATEGORY_ID                 = D.CATEGORY_ID
	AND D.MEDIA_ID                      = LDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = SDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = ADOC.MEDIA_ID(+)
	AND TO_CHAR(PO.PO_HEADER_ID)        = AD.PK1_VALUE
	AND PO.TYPE_LOOKUP_CODE             = 'STANDARD'
	AND D.SECURITY_TYPE                 IN ('1','3','4') /* 1 = PURCH ORG, 3 = INV ORG, 4 = NO SECURITY */
	AND D.DATATYPE_ID                   IN ('1','2','3','6')
	AND AD.ENTITY_NAME IN ('PO_HEAD', 'PO_HEADERS')
union all
  select /*GET PO RELEASE HEADER ATTACHMENTS */
	  [TIPQA_VIEW_ORA_VERSION] 			  TIPQA_VIEW_VERSION
	, AD.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
	, 'A'                                 TRANS_TYPE
	, D.SECURITY_ID                       ORG_ID
	, PO.SEGMENT1                         PO_NUMBER
	, PO.TYPE_LOOKUP_CODE                 PO_TYPE
	, AD.ENTITY_NAME                      PO_LEVEL
	, R.RELEASE_NUM                       RELEASE_NUM
	, NVL(NULL,0)                         PO_LINE
	, NVL(NULL,0)                         SHIPMENT_NUM
	, AD.SEQ_NUM                          SEQ_NUM
	, D.MEDIA_ID                          CLAUSE_CODE
	, D.SECURITY_ID                       SECURITY_ID
	, D.SECURITY_TYPE                     SECURITY_TYPE
	, D.DATATYPE_ID                       DATA_TYPE
	, DECODE(D.DATATYPE_ID, '1','SHORT TEXT','2','LONG TEXT','3','IMAGE','4','OLE OBJECT', '6','FILE') DATA_TYPE_DEF
	, D.STORAGE_TYPE                      STORAGE_TYPE
	, D.USAGE_TYPE                        USAGE_TYPE
	, DECODE(D.USAGE_TYPE, 'O','ONE TIME' ,'S' ,'TEMPLATE','T','TEMPLATE COPY') USAGE_TYPE_DEF
	, DCT.USER_NAME                       ATTACHMENT_CATEGORY
	, DT.TITLE                            ATTACHMENT_TITLE
	, DT.DESCRIPTION                      ATTACHMENT_DESC
	, DT.TITLE||'-'||DT.DESCRIPTION       CLAUSE_DESC
	, LDOC.LONG_TEXT                      LONG_TEXT
	, SDOC.SHORT_TEXT                     SHORT_TEXT
	, PO.PO_HEADER_ID                     PO_HEADER_ID
	, NULL                                PO_LINE_ID
	, NULL                                LINE_LOCATION_ID
	, AD.PK1_VALUE                        AD_PK1
  from
	  APPS.FND_ATTACHED_DOCUMENTS         AD
	, APPS.FND_DOCUMENTS                  D
	, APPS.FND_DOCUMENTS_TL               DT
	, APPS.FND_DOCUMENT_CATEGORIES_TL     DCT
	, APPS.FND_DOCUMENTS_LONG_TEXT        LDOC
	, APPS.FND_DOCUMENTS_SHORT_TEXT       SDOC
	, APPS.FND_DOCUMENTS_LONG_RAW         ADOC
	, APPS.PO_HEADERS_ALL                 PO
	, APPS.PO_RELEASES_ALL                R
  where 1 = 1
	AND D.DOCUMENT_ID                   = AD.DOCUMENT_ID
	AND DT.DOCUMENT_ID                  = D.DOCUMENT_ID
	AND DCT.CATEGORY_ID                 = D.CATEGORY_ID
	AND PO.PO_HEADER_ID                 = R.PO_HEADER_ID
	AND D.MEDIA_ID                      = LDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = SDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = ADOC.MEDIA_ID(+)
	AND TO_CHAR(R.PO_RELEASE_ID)        = AD.PK1_VALUE
	AND D.SECURITY_TYPE                 IN ('1','3','4') /* 1 = PURCH ORG, 3 = INV ORG, 4 = NO SECURITY */
	AND D.DATATYPE_ID                   IN ('1','2','3','6')
	AND AD.ENTITY_NAME                  = 'PO_RELEASES'
union all
  select /*GET PO LINE ATTACHMENTS (STANDARD AND RELEASE PO LINES) */
      [TIPQA_VIEW_ORA_VERSION] 			  TIPQA_VIEW_VERSION
	, AD.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
	, 'A'                                 TRANS_TYPE
	, D.SECURITY_ID                       ORG_ID
	, PO.SEGMENT1                         PO_NUMBER
	, PO.TYPE_LOOKUP_CODE                 PO_TYPE
	, AD.ENTITY_NAME                      PO_LEVEL
	, NVL(NULL,0)                         RELEASE_NUM
	, PL.LINE_NUM                         PO_LINE
	, NVL(NULL,0)                         SHIPMENT_NUM
	, AD.SEQ_NUM                          SEQ_NUM
	, D.MEDIA_ID                          CLAUSE_CODE
	, D.SECURITY_ID                       SECURITY_ID
	, D.SECURITY_TYPE                     SECURITY_TYPE
	, D.DATATYPE_ID                       DATA_TYPE
	, DECODE(D.DATATYPE_ID, '1','SHORT TEXT','2','LONG TEXT','3','IMAGE','4','OLE OBJECT', '6','FILE') DATA_TYPE_DEF
	, D.STORAGE_TYPE                      STORAGE_TYPE
	, D.USAGE_TYPE                        USAGE_TYPE
	, DECODE(D.USAGE_TYPE, 'O','ONE TIME' ,'S' ,'TEMPLATE','T','TEMPLATE COPY') USAGE_TYPE_DEF
	, DCT.USER_NAME                       ATTACHMENT_CATEGORY
	, DT.TITLE                            ATTACHMENT_TITLE
	, DT.DESCRIPTION                      ATTACHMENT_DESC
	, DT.TITLE||'-'||DT.DESCRIPTION       CLAUSE_DESC
	, LDOC.LONG_TEXT                      LONG_TEXT
	, SDOC.SHORT_TEXT                     SHORT_TEXT
	, PO.PO_HEADER_ID                     PO_HEADER_ID
	, PL.PO_LINE_ID                       PO_LINE_ID
	, NULL                                LINE_LOCATION_ID
	, AD.PK1_VALUE                        AD_PK1
  from
	  APPS.FND_ATTACHED_DOCUMENTS         AD
	, APPS.FND_DOCUMENTS                  D
	, APPS.FND_DOCUMENTS_TL               DT
	, APPS.FND_DOCUMENT_CATEGORIES_TL     DCT
	, APPS.FND_DOCUMENTS_LONG_TEXT        LDOC
	, APPS.FND_DOCUMENTS_SHORT_TEXT       SDOC
	, APPS.FND_DOCUMENTS_LONG_RAW         ADOC
	, APPS.PO_HEADERS_ALL                 PO
	, APPS.PO_LINES_ALL                   PL
  where 1 = 1
	AND D.DOCUMENT_ID                   = AD.DOCUMENT_ID
	AND DT.DOCUMENT_ID                  = D.DOCUMENT_ID
	AND DCT.CATEGORY_ID                 = D.CATEGORY_ID
	AND PO.PO_HEADER_ID                 = PL.PO_HEADER_ID
	AND D.MEDIA_ID                      = LDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = SDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = ADOC.MEDIA_ID(+)
	AND TO_CHAR(PL.PO_LINE_ID)          = AD.PK1_VALUE
	AND D.SECURITY_TYPE                 IN ('1','3','4') /* 1 = PURCH ORG, 3 = INV ORG, 4 = NO SECURITY */
	AND D.DATATYPE_ID                   IN ('1','2','3','6')
	AND AD.ENTITY_NAME                  = 'PO_LINES'
	AND PO.TYPE_LOOKUP_CODE             IN ('BLANKET', 'STANDARD')
union all
  select /* FIND PO LINE ITEM CLAUSES (BOTH STANDARD AND BLANKET POS) */
      [TIPQA_VIEW_ORA_VERSION] 			  TIPQA_VIEW_VERSION
	, PL.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
	, 'A'                                 TRANS_TYPE
	, D.SECURITY_ID                       ORG_ID
	, PO.SEGMENT1                         PO_NUMBER
	, PO.TYPE_LOOKUP_CODE                 PO_TYPE
	, AD.ENTITY_NAME                      PO_LEVEL
	, NVL(NULL,0)                         RELEASE_NUM
	, PL.LINE_NUM                         PO_LINE
	, NVL(NULL,0)                         SHIPMENT_NUM
	, AD.SEQ_NUM                          SEQ_NUM
	, D.MEDIA_ID                          CLAUSE_CODE
	, D.SECURITY_ID                       SECURITY_ID
	, D.SECURITY_TYPE                     SECURITY_TYPE
	, D.DATATYPE_ID                       DATA_TYPE
	, DECODE(D.DATATYPE_ID, '1','SHORT TEXT','2','LONG TEXT','3','IMAGE','4','OLE OBJECT', '6','FILE') DATA_TYPE_DEF
	, D.STORAGE_TYPE                      STORAGE_TYPE
	, D.USAGE_TYPE                        USAGE_TYPE
	, DECODE(D.USAGE_TYPE, 'O','ONE TIME' ,'S' ,'TEMPLATE','T','TEMPLATE COPY') USAGE_TYPE_DEF
	, DCT.USER_NAME                       ATTACHMENT_CATEGORY
	, DT.TITLE                            ATTACHMENT_TITLE
	, DT.DESCRIPTION                      ATTACHMENT_DESC
	, DT.TITLE||'-'||DT.DESCRIPTION       CLAUSE_DESC
	, LDOC.LONG_TEXT                      LONG_TEXT
	, SDOC.SHORT_TEXT                     SHORT_TEXT
	, PO.PO_HEADER_ID                     PO_HEADER_ID
	, PL.PO_LINE_ID                       PO_LINE_ID
	, NULL                                LINE_LOCATION_ID
	, AD.PK1_VALUE                        AD_PK1
  from
	  APPS.FND_ATTACHED_DOCUMENTS         AD
	, APPS.FND_DOCUMENTS                  D
	, APPS.FND_DOCUMENTS_TL               DT
	, APPS.FND_DOCUMENT_CATEGORIES_TL     DCT
	, APPS.FND_DOCUMENTS_LONG_TEXT        LDOC
	, APPS.FND_DOCUMENTS_SHORT_TEXT       SDOC
	, APPS.FND_DOCUMENTS_LONG_RAW         ADOC
	, APPS.PO_HEADERS_ALL                 PO
	, APPS.PO_LINES_ALL                   PL
  where 1 = 1
	AND D.DOCUMENT_ID                   = AD.DOCUMENT_ID
	AND DT.DOCUMENT_ID                  = D.DOCUMENT_ID
	AND DCT.CATEGORY_ID                 = D.CATEGORY_ID
	AND PO.PO_HEADER_ID                 = PL.PO_HEADER_ID
	AND D.MEDIA_ID                      = LDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = SDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = ADOC.MEDIA_ID(+)
	AND TO_CHAR(PL.ITEM_ID)             = AD.PK2_VALUE
	AND TO_CHAR(PL.ORG_ID)              = AD.PK1_VALUE
	AND D.SECURITY_TYPE                 IN ('1','3','4') /* 1 = PURCH ORG, 3 = INV ORG, 4 = NO SECURITY */
	AND D.DATATYPE_ID                   IN ('1','2','3','6')
	AND AD.ENTITY_NAME                  = 'MTL_SYSTEM_ITEMS'
	AND PO.TYPE_LOOKUP_CODE             IN ('BLANKET', 'STANDARD')
union all
  select /*FIND STANDARD PO SHIPMENT CLAUSES*/
      [TIPQA_VIEW_ORA_VERSION] 			  TIPQA_VIEW_VERSION
	, AD.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
	, 'A'                                 TRANS_TYPE
	, D.SECURITY_ID                       ORG_ID
	, PO.SEGMENT1                         PO_NUMBER
	, PO.TYPE_LOOKUP_CODE                 PO_TYPE
	, AD.ENTITY_NAME                      PO_LEVEL
	, NVL(NULL,0)                         RELEASE_NUM
	, PL.LINE_NUM                         PO_LINE
	, LLA.SHIPMENT_NUM                    SHIPMENT_NUM
	, AD.SEQ_NUM                          SEQ_NUM
	, D.MEDIA_ID                          CLAUSE_CODE
	, D.SECURITY_ID                       SECURITY_ID
	, D.SECURITY_TYPE                     SECURITY_TYPE
	, D.DATATYPE_ID                       DATA_TYPE
	, DECODE(D.DATATYPE_ID, '1','SHORT TEXT','2','LONG TEXT','3','IMAGE','4','OLE OBJECT', '6','FILE') DATA_TYPE_DEF
	, D.STORAGE_TYPE                      STORAGE_TYPE
	, D.USAGE_TYPE                        USAGE_TYPE
	, DECODE(D.USAGE_TYPE, 'O','ONE TIME' ,'S' ,'TEMPLATE','T','TEMPLATE COPY') USAGE_TYPE_DEF
	, DCT.USER_NAME                       ATTACHMENT_CATEGORY
	, DT.TITLE                            ATTACHMENT_TITLE
	, DT.DESCRIPTION                      ATTACHMENT_DESC
	, DT.TITLE||'-'||DT.DESCRIPTION       CLAUSE_DESC
	, LDOC.LONG_TEXT                      LONG_TEXT
	, SDOC.SHORT_TEXT                     SHORT_TEXT
	, PO.PO_HEADER_ID                     PO_HEADER_ID
	, PL.PO_LINE_ID                       PO_LINE_ID
	, LLA.LINE_LOCATION_ID                LINE_LOCATION_ID
	, AD.PK1_VALUE                        AD_PK1
  from
	  APPS.FND_ATTACHED_DOCUMENTS         AD
	, APPS.FND_DOCUMENTS                  D
	, APPS.FND_DOCUMENTS_TL               DT
	, APPS.FND_DOCUMENT_CATEGORIES_TL     DCT
	, APPS.FND_DOCUMENTS_LONG_TEXT        LDOC
	, APPS.FND_DOCUMENTS_SHORT_TEXT       SDOC
	, APPS.FND_DOCUMENTS_LONG_RAW         ADOC
	, APPS.PO_HEADERS_ALL                 PO
	, APPS.PO_LINES_ALL                   PL
	, APPS.PO_LINE_LOCATIONS_ALL          LLA
  where 1 = 1
	AND D.DOCUMENT_ID                   = AD.DOCUMENT_ID
	AND DT.DOCUMENT_ID                  = D.DOCUMENT_ID
	AND DCT.CATEGORY_ID                 = D.CATEGORY_ID
	AND PO.PO_HEADER_ID                 = PL.PO_HEADER_ID
	AND PL.PO_HEADER_ID                 = LLA.PO_HEADER_ID
	AND PL.PO_LINE_ID                   = LLA.PO_LINE_ID
	AND D.MEDIA_ID                      = LDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = SDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = ADOC.MEDIA_ID(+)
	AND TO_CHAR(LLA.LINE_LOCATION_ID)   = AD.PK1_VALUE
	AND D.SECURITY_TYPE                 IN ('1','3','4') /* 1 = PURCH ORG, 3 = INV ORG, 4 = NO SECURITY */
	AND D.DATATYPE_ID                   IN ('1','2','3','6')
	AND PO.TYPE_LOOKUP_CODE             = 'STANDARD'
	AND AD.ENTITY_NAME                  = 'PO_SHIPMENTS'
union all
  select /*FIND BLANKET PO RELEASE SHIPMENT CLAUSES*/
      [TIPQA_VIEW_ORA_VERSION] 			  TIPQA_VIEW_VERSION
	, AD.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
	, 'A'                                 TRANS_TYPE
	, D.SECURITY_ID                       ORG_ID
	, PO.SEGMENT1                         PO_NUMBER
	, PO.TYPE_LOOKUP_CODE                 PO_TYPE
	, AD.ENTITY_NAME                      PO_LEVEL
	, R.RELEASE_NUM                       RELEASE_NUM
	, PL.LINE_NUM                         PO_LINE
	, LLA.SHIPMENT_NUM                    SHIPMENT_NUM
	, AD.SEQ_NUM                          SEQ_NUM
	, D.MEDIA_ID                          CLAUSE_CODE
	, D.SECURITY_ID                       SECURITY_ID
	, D.SECURITY_TYPE                     SECURITY_TYPE
	, D.DATATYPE_ID                       DATA_TYPE
	, DECODE(D.DATATYPE_ID, '1','SHORT TEXT','2','LONG TEXT','3','IMAGE','4','OLE OBJECT', '6','FILE') DATA_TYPE_DEF
	, D.STORAGE_TYPE                      STORAGE_TYPE
	, D.USAGE_TYPE                        USAGE_TYPE
	, DECODE(D.USAGE_TYPE, 'O','ONE TIME' ,'S' ,'TEMPLATE','T','TEMPLATE COPY') USAGE_TYPE_DEF
	, DCT.USER_NAME                       ATTACHMENT_CATEGORY
	, DT.TITLE                            ATTACHMENT_TITLE
	, DT.DESCRIPTION                      ATTACHMENT_DESC
	, DT.TITLE||'-'||DT.DESCRIPTION       CLAUSE_DESC
	, LDOC.LONG_TEXT                      LONG_TEXT
	, SDOC.SHORT_TEXT                     SHORT_TEXT
	, PO.PO_HEADER_ID                     PO_HEADER_ID
	, PL.PO_LINE_ID                       PO_LINE_ID
	, LLA.LINE_LOCATION_ID                LINE_LOCATION_ID
	, AD.PK1_VALUE                        AD_PK1
  from
	  APPS.FND_ATTACHED_DOCUMENTS         AD
	, APPS.FND_DOCUMENTS                  D
	, APPS.FND_DOCUMENTS_TL               DT
	, APPS.FND_DOCUMENT_CATEGORIES_TL     DCT
	, APPS.FND_DOCUMENTS_LONG_TEXT        LDOC
	, APPS.FND_DOCUMENTS_SHORT_TEXT       SDOC
	, APPS.FND_DOCUMENTS_LONG_RAW         ADOC
	, APPS.PO_HEADERS_ALL                 PO
	, APPS.PO_LINES_ALL                   PL
	, APPS.PO_LINE_LOCATIONS_ALL          LLA
	, APPS.PO_RELEASES_ALL                R
  where 1 = 1
	AND D.DOCUMENT_ID                   = AD.DOCUMENT_ID
	AND DT.DOCUMENT_ID                  = D.DOCUMENT_ID
	AND DCT.CATEGORY_ID                 = D.CATEGORY_ID
	AND PO.PO_HEADER_ID                 = PL.PO_HEADER_ID
	AND PL.PO_HEADER_ID                 = LLA.PO_HEADER_ID
	AND PL.PO_LINE_ID                   = LLA.PO_LINE_ID
	AND PO.PO_HEADER_ID                 = R.PO_HEADER_ID
	AND LLA.PO_RELEASE_ID               = R.PO_RELEASE_ID
	AND D.MEDIA_ID                      = LDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = SDOC.MEDIA_ID(+)
	AND D.MEDIA_ID                      = ADOC.MEDIA_ID(+)
	AND TO_CHAR(LLA.LINE_LOCATION_ID)   = AD.PK1_VALUE
	AND D.SECURITY_TYPE                 IN ('1','3','4') /* 1 = PURCH ORG, 3 = INV ORG, 4 = NO SECURITY */
	AND D.DATATYPE_ID                   IN ('1','2','3','6')
	AND AD.ENTITY_NAME                  = 'PO_SHIPMENTS'
	AND PO.TYPE_LOOKUP_CODE             IN ('BLANKET', 'STANDARD');