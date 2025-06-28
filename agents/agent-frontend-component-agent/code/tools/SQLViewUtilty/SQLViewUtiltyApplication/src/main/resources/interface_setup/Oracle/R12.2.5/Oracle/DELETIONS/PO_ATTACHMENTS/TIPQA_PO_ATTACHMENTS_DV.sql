/*
  TIPQA ORACLE R12.2.5 Script
  Version 16.02
  Copyright (C) TIP Technologies, Inc. 1989-2022

  Note: This script will create a spool (log file) and run all necessary SQL Scripts
*/

prompt
prompt *****************************************************************************
prompt *                                                                           *
prompt * A value for the prompted values must be provided for the scripts to work! *
prompt *                                                                           *
prompt *****************************************************************************
prompt

accept spool_file  prompt 'Enter the Name and Directory Path of spool file to use: '
spool &spool_file
set echo on
set verify off

-- Default Attachments Deletion view --
CREATE VIEW <TIPQAWEBVIEW>.TIPQA_PO_ATTACHMENTS_DV
AS 
select /* FIND DELETED STANDARD PO HEADER DOCUMENTS AND ATTACHMENTS */
      [TIPQA_VIEW_ORA_VERSION]  		  TIPQA_VIEW_VERSION
	, AD_D.AUDIT_TIMESTAMP                LAST_UPDATE_DATE
    , CAST(AD_D.AUDIT_TRANSACTION_TYPE
    	AS CHAR)     			        TRANS_TYPE
    , D_D.SECURITY_ID                     ORG_ID
    , PO.SEGMENT1                         PO_NUMBER
    , null                                PO_TYPE
    , null                                PO_LEVEL
    , NVL(null,0)                         RELEASE_NUM 
    , NVL(null,0)                         PO_LINE
    , NVL(null,0)                         SHIPMENT_NUM
    , AD_D.SEQ_NUM                        SEQ_NUM  
    , D_D.MEDIA_ID                        CLAUSE_CODE
    , CAST(null AS NUMBER)                SECURITY_ID
    , CAST(null AS NUMBER)                SECURITY_TYPE
    , CAST(null AS NUMBER)                DATA_TYPE
    , null                                DATA_TYPE_DEF   
    , CAST(null AS NUMBER)                STORAGE_TYPE
    , D_D.USAGE_TYPE                      USAGE_TYPE
    , null                                USAGE_TYPE_DEF          
    , null                                ATTACHMENT_CATEGORY
    , null                                ATTACHMENT_TITLE
    , null                                ATTACHMENT_DESC
    , null                                CLAUSE_DESC
    , NULL                                LONG_TEXT
    , null                                SHORT_TEXT
    , PO.PO_HEADER_ID                     PO_HEADER_ID
    , CAST(null AS NUMBER)                PO_LINE_ID
    , CAST(null AS NUMBER)                LINE_LOCATION_ID
    , AD_D.PK1_VALUE                      AD_PK1 
  from 
      APPS.FND_ATTACHED_DOCUMENTS_A       AD_D
    , APPS.FND_DOCUMENTS_A                D_D
    , APPS.PO_HEADERS_ALL                 PO
  where 1 = 1
    and TO_CHAR(PO.PO_HEADER_ID)        = AD_D.PK1_VALUE
    and D_D.DOCUMENT_ID                 = AD_D.DOCUMENT_ID
    and AD_D.AUDIT_TRANSACTION_TYPE     = 'D'    
union all    
  select /* FIND DELETED STANDARD PO HEADER ATTACHMENTS */
      [TIPQA_VIEW_ORA_VERSION]  		  TIPQA_VIEW_VERSION
	, AD_D.AUDIT_TIMESTAMP                LAST_UPDATE_DATE
    , CAST(AD_D.AUDIT_TRANSACTION_TYPE
    	AS CHAR) 				 TRANS_TYPE
    , D.SECURITY_ID                       ORG_ID
    , PO.SEGMENT1                         PO_NUMBER
    , null                                PO_TYPE
    , null                                PO_LEVEL
    , NVL(null,0)                         RELEASE_NUM 
    , NVL(null,0)                         PO_LINE
    , NVL(null,0)                         SHIPMENT_NUM
    , AD_D.SEQ_NUM                        SEQ_NUM  
    , D.MEDIA_ID                          CLAUSE_CODE
    , CAST(null AS NUMBER)                SECURITY_ID
    , CAST(null AS NUMBER)                SECURITY_TYPE
    , CAST(null AS NUMBER)                DATA_TYPE
    , null                                DATA_TYPE_DEF   
    , CAST(null AS NUMBER)                STORAGE_TYPE
    , D.USAGE_TYPE                        USAGE_TYPE
    , null                                USAGE_TYPE_DEF          
    , null                                ATTACHMENT_CATEGORY
    , null                                ATTACHMENT_TITLE
    , null                                ATTACHMENT_DESC
    , null                                CLAUSE_DESC
    , NULL                                LONG_TEXT
    , null                                SHORT_TEXT
    , PO.PO_HEADER_ID                     PO_HEADER_ID
    , CAST(null AS NUMBER)                PO_LINE_ID
    , CAST(null AS NUMBER)                LINE_LOCATION_ID
    , AD_D.PK1_VALUE                      AD_PK1 
  from 
      APPS.FND_ATTACHED_DOCUMENTS_A       AD_D
    , APPS.FND_DOCUMENTS                  D
    , APPS.PO_HEADERS_ALL                 PO
  where 1 = 1
    and TO_CHAR(PO.PO_HEADER_ID)        = AD_D.PK1_VALUE
    and D.DOCUMENT_ID                   = AD_D.DOCUMENT_ID
    and AD_D.AUDIT_TRANSACTION_TYPE     = 'D' 
union all
  select /* FIND DELETED PO RELEASE HEADER DOCUMENT AND ATTACHMENTS */
      [TIPQA_VIEW_ORA_VERSION]  		  TIPQA_VIEW_VERSION
	, AD_D.AUDIT_TIMESTAMP                LAST_UPDATE_DATE
    , CAST(AD_D.AUDIT_TRANSACTION_TYPE
    	AS CHAR) 				 TRANS_TYPE
    , D_D.SECURITY_ID                     ORG_ID
    , PO.SEGMENT1                         PO_NUMBER
    , null                                PO_TYPE
    , null                                PO_LEVEL
    , R.RELEASE_NUM                       RELEASE_NUM 
    , NVL(null,0)                         PO_LINE
    , NVL(null,0)                         SHIPMENT_NUM
    , AD_D.SEQ_NUM                        SEQ_NUM  
    , D_D.MEDIA_ID                        CLAUSE_CODE
    , CAST(null AS NUMBER)                SECURITY_ID
    , CAST(null AS NUMBER)                SECURITY_TYPE
    , CAST(null AS NUMBER)                DATA_TYPE
    , null                                DATA_TYPE_DEF   
    , CAST(null AS NUMBER)                STORAGE_TYPE
    , D_D.USAGE_TYPE                      USAGE_TYPE
    , null                                USAGE_TYPE_DEF          
    , null                                ATTACHMENT_CATEGORY
    , null                                ATTACHMENT_TITLE
    , null                                ATTACHMENT_DESC
    , null                                CLAUSE_DESC
    , NULL                                LONG_TEXT
    , null                                SHORT_TEXT
    , PO.PO_HEADER_ID                     PO_HEADER_ID
    , CAST(null AS NUMBER)                PO_LINE_ID
    , CAST(null AS NUMBER)                LINE_LOCATION_ID
    , AD_D.PK1_VALUE                      AD_PK1 
  from 
      APPS.FND_ATTACHED_DOCUMENTS_A       AD_D
    , APPS.FND_DOCUMENTS_A                D_D
    , APPS.PO_HEADERS_ALL                 PO
    , APPS.PO_RELEASES_ALL                R
  where 1 = 1
    and PO.PO_HEADER_ID                 = R.PO_HEADER_ID
    and TO_CHAR(R.PO_RELEASE_ID)        = AD_D.PK1_VALUE
    and D_D.DOCUMENT_ID                 = AD_D.DOCUMENT_ID
    and AD_D.AUDIT_TRANSACTION_TYPE     = 'D'    
union all
  select /* FIND DELETED PO RELEASE HEADER ATTACHMENTS */
      [TIPQA_VIEW_ORA_VERSION]  		  TIPQA_VIEW_VERSION
	, AD_D.AUDIT_TIMESTAMP                LAST_UPDATE_DATE
    , CAST(AD_D.AUDIT_TRANSACTION_TYPE
    	AS CHAR) 				 TRANS_TYPE
    , D.SECURITY_ID                       ORG_ID
    , PO.SEGMENT1                         PO_NUMBER
    , null                                PO_TYPE
    , null                                PO_LEVEL
    , R.RELEASE_NUM                       RELEASE_NUM 
    , NVL(null,0)                         PO_LINE
    , NVL(null,0)                         SHIPMENT_NUM
    , AD_D.SEQ_NUM                        SEQ_NUM  
    , D.MEDIA_ID                          CLAUSE_CODE
    , CAST(null AS NUMBER)                SECURITY_ID
    , CAST(null AS NUMBER)                SECURITY_TYPE
    , CAST(null AS NUMBER)                DATA_TYPE
    , null                                DATA_TYPE_DEF   
    , CAST(null AS NUMBER)                STORAGE_TYPE
    , D.USAGE_TYPE                        USAGE_TYPE
    , null                                USAGE_TYPE_DEF          
    , null                                ATTACHMENT_CATEGORY
    , null                                ATTACHMENT_TITLE
    , null                                ATTACHMENT_DESC
    , null                                CLAUSE_DESC
    , NULL                                LONG_TEXT
    , null                                SHORT_TEXT
    , PO.PO_HEADER_ID                     PO_HEADER_ID
    , CAST(null AS NUMBER)                PO_LINE_ID
    , CAST(null AS NUMBER)                LINE_LOCATION_ID
    , AD_D.PK1_VALUE                      AD_PK1 
  from 
      APPS.FND_ATTACHED_DOCUMENTS_A       AD_D
    , APPS.FND_DOCUMENTS                  D
    , APPS.PO_HEADERS_ALL                 PO
    , APPS.PO_RELEASES_ALL                R
  where 1 = 1
    and PO.PO_HEADER_ID                 = R.PO_HEADER_ID
    and TO_CHAR(R.PO_RELEASE_ID)        = AD_D.PK1_VALUE
    and D.DOCUMENT_ID                   = AD_D.DOCUMENT_ID
    and AD_D.AUDIT_TRANSACTION_TYPE     = 'D'    
union all
 select /* FIND DELETED PO RELEASE LINE AND SHIPMENT ATTACHMENTS AND DOCUMENTS (BLANKET POS) */
      [TIPQA_VIEW_ORA_VERSION]  		  TIPQA_VIEW_VERSION
	, AD_D.AUDIT_TIMESTAMP             	  LAST_UPDATE_DATE
    , CAST(AD_D.AUDIT_TRANSACTION_TYPE
    	AS CHAR) 				 TRANS_TYPE
    , D_D.SECURITY_ID                     ORG_ID
    , PO.SEGMENT1                         PO_NUMBER
    , null                                PO_TYPE
    , null                                PO_LEVEL
    , NVL(null,0)                         RELEASE_NUM 
    , PL.LINE_NUM                         PO_LINE
    , NVL(null,0)                         SHIPMENT_NUM
    , AD_D.SEQ_NUM                        SEQ_NUM  
    , D_D.MEDIA_ID                        CLAUSE_CODE
    , CAST(null AS NUMBER)                SECURITY_ID
    , CAST(null AS NUMBER)                SECURITY_TYPE
    , CAST(null AS NUMBER)                DATA_TYPE
    , null                                DATA_TYPE_DEF   
    , CAST(null AS NUMBER)                STORAGE_TYPE
    , D_D.USAGE_TYPE                      USAGE_TYPE
    , null                                USAGE_TYPE_DEF          
    , null                                ATTACHMENT_CATEGORY
    , null                                ATTACHMENT_TITLE
    , null                                ATTACHMENT_DESC
    , null                                CLAUSE_DESC
    , NULL                                LONG_TEXT
    , null                                SHORT_TEXT
    , PO.PO_HEADER_ID                     PO_HEADER_ID
    , CAST(null AS NUMBER)                PO_LINE_ID
    , CAST(null AS NUMBER)                LINE_LOCATION_ID
    , AD_D.PK1_VALUE                      AD_PK1 
  from 
      APPS.FND_ATTACHED_DOCUMENTS_A       AD_D
    , APPS.FND_DOCUMENTS_A                D_D
    , APPS.PO_HEADERS_ALL                 PO
    , APPS.PO_RELEASES_ALL                R        
    , APPS.PO_LINES_ALL                   PL
    , APPS.PO_LINE_LOCATIONS_ALL          LLA
  where 1 = 1
	and D_D.DOCUMENT_ID                 = AD_D.DOCUMENT_ID
	and PO.PO_HEADER_ID                 = R.PO_HEADER_ID
	and R.PO_HEADER_ID                  = PL.PO_HEADER_ID
	and PO.PO_HEADER_ID                 = LLA.PO_HEADER_ID
	and PL.PO_LINE_ID                   = LLA.PO_LINE_ID
	and R.PO_RELEASE_ID                 = LLA.PO_RELEASE_ID
	and TO_CHAR(LLA.LINE_LOCATION_ID)   = AD_D.PK1_VALUE
  and AD_D.AUDIT_TRANSACTION_TYPE     = 'D' 
  and D_D.AUDIT_TRANSACTION_TYPE      = 'D'   
union all
    select /* FIND DELETED PO RELEASE LINE AND SHIPMENT ATTACHMENTS (BLANKET POS) */
      [TIPQA_VIEW_ORA_VERSION]  		  TIPQA_VIEW_VERSION
	, AD_D.AUDIT_TIMESTAMP             	  LAST_UPDATE_DATE
    , CAST(AD_D.AUDIT_TRANSACTION_TYPE
    	AS CHAR) 				 TRANS_TYPE
    , D.SECURITY_ID                       ORG_ID
    , PO.SEGMENT1                         PO_NUMBER
    , null                                PO_TYPE
    , null                                PO_LEVEL
    , R.RELEASE_NUM                       RELEASE_NUM 
    , PL.LINE_NUM                         PO_LINE
    , LLA.SHIPMENT_NUM                    SHIPMENT_NUM
    , AD_D.SEQ_NUM                        SEQ_NUM  
    , D.MEDIA_ID                          CLAUSE_CODE
    , CAST(null AS NUMBER)                SECURITY_ID
    , CAST(null AS NUMBER)                SECURITY_TYPE
    , CAST(null AS NUMBER)                DATA_TYPE
    , null                                DATA_TYPE_DEF   
    , CAST(null AS NUMBER)                STORAGE_TYPE
    , D.USAGE_TYPE                        USAGE_TYPE
    , null                                USAGE_TYPE_DEF          
    , null                                ATTACHMENT_CATEGORY
    , null                                ATTACHMENT_TITLE
    , null                                ATTACHMENT_DESC
    , null                                CLAUSE_DESC
    , NULL                                LONG_TEXT
    , null                                SHORT_TEXT
    , PO.PO_HEADER_ID                     PO_HEADER_ID
    , CAST(null AS NUMBER)                PO_LINE_ID
    , CAST(null AS NUMBER)                LINE_LOCATION_ID
    , AD_D.PK1_VALUE                      AD_PK1 
  from 
      APPS.FND_ATTACHED_DOCUMENTS_A       AD_D
    , APPS.FND_DOCUMENTS                  D
    , APPS.PO_HEADERS_ALL                 PO
    , APPS.PO_RELEASES_ALL                R        
    , APPS.PO_LINES_ALL                   PL
    , APPS.PO_LINE_LOCATIONS_ALL          LLA
  where 1 = 1
      and D.DOCUMENT_ID                   = AD_D.DOCUMENT_ID
      and PO.PO_HEADER_ID                 = R.PO_HEADER_ID
      and R.PO_HEADER_ID                  = PL.PO_HEADER_ID
      and PO.PO_HEADER_ID                 = LLA.PO_HEADER_ID
      and PL.PO_LINE_ID                   = LLA.PO_LINE_ID
      and R.PO_RELEASE_ID                 = LLA.PO_RELEASE_ID
      and TO_CHAR(LLA.LINE_LOCATION_ID)   = AD_D.PK1_VALUE
      and AD_D.AUDIT_TRANSACTION_TYPE     = 'D'               
union all 
   select /* FIND DELETED PO LINE ATTACHMENTS AND DOCUMENTS (BLANKET POS) */
      [TIPQA_VIEW_ORA_VERSION]  		  TIPQA_VIEW_VERSION
	, AD_D.AUDIT_TIMESTAMP                LAST_UPDATE_DATE
    , CAST(AD_D.AUDIT_TRANSACTION_TYPE
    	AS CHAR) 				 TRANS_TYPE
    , D_D.SECURITY_ID                     ORG_ID
    , PO.SEGMENT1                         PO_NUMBER
    , null                                PO_TYPE
    , null                                PO_LEVEL
    , NVL(null,0)                         RELEASE_NUM 
    , PL.LINE_NUM                         PO_LINE
    , NVL(null,0)                         SHIPMENT_NUM
    , AD_D.SEQ_NUM                        SEQ_NUM  
    , D_D.MEDIA_ID                        CLAUSE_CODE
    , CAST(null AS NUMBER)                SECURITY_ID
    , CAST(null AS NUMBER)                SECURITY_TYPE
    , CAST(null AS NUMBER)                DATA_TYPE
    , null                                DATA_TYPE_DEF   
    , CAST(null AS NUMBER)                STORAGE_TYPE
    , D_D.USAGE_TYPE                      USAGE_TYPE
    , null                                USAGE_TYPE_DEF          
    , null                                ATTACHMENT_CATEGORY
    , null                                ATTACHMENT_TITLE
    , null                                ATTACHMENT_DESC
    , null                                CLAUSE_DESC
    , NULL                                LONG_TEXT
    , null                                SHORT_TEXT
    , PO.PO_HEADER_ID                     PO_HEADER_ID
    , CAST(null AS NUMBER)                PO_LINE_ID
    , CAST(null AS NUMBER)                LINE_LOCATION_ID
    , AD_D.PK1_VALUE                      AD_PK1 
  from 
      APPS.FND_ATTACHED_DOCUMENTS_A       AD_D
    , APPS.FND_DOCUMENTS_A                D_D
    , APPS.PO_HEADERS_ALL                 PO
    , APPS.PO_LINES_ALL                   PL
  where 1 = 1
	and D_D.DOCUMENT_ID               = AD_D.DOCUMENT_ID
	and PO.PO_HEADER_ID               = PL.PO_HEADER_ID
	and TO_CHAR(PL.PO_LINE_ID)        = AD_D.PK1_VALUE
  and AD_D.AUDIT_TRANSACTION_TYPE   = 'D'   
  and D_D.AUDIT_TRANSACTION_TYPE    = 'D'   
union all
    select /* FIND DELETED PO LINE ATTACHMENTS (RELEASE POS) */
      [TIPQA_VIEW_ORA_VERSION]  		  TIPQA_VIEW_VERSION
	, AD_D.AUDIT_TIMESTAMP                LAST_UPDATE_DATE
    , CAST(AD_D.AUDIT_TRANSACTION_TYPE
    	AS CHAR)       			 TRANS_TYPE
    , D.SECURITY_ID                       ORG_ID
    , PO.SEGMENT1                         PO_NUMBER
    , null                                PO_TYPE
    , null                                PO_LEVEL
    , NVL(null,0)                         RELEASE_NUM 
    , PL.LINE_NUM                         PO_LINE
    , NVL(null,0)                         SHIPMENT_NUM
    , AD_D.SEQ_NUM                        SEQ_NUM  
    , D.MEDIA_ID                          CLAUSE_CODE
    , CAST(null AS NUMBER)                SECURITY_ID
    , CAST(null AS NUMBER)                SECURITY_TYPE
    , CAST(null AS NUMBER)                DATA_TYPE
    , null                                DATA_TYPE_DEF   
    , CAST(null AS NUMBER)                STORAGE_TYPE
    , D.USAGE_TYPE                        USAGE_TYPE
    , null                                USAGE_TYPE_DEF          
    , null                                ATTACHMENT_CATEGORY
    , null                                ATTACHMENT_TITLE
    , null                                ATTACHMENT_DESC
    , null                                CLAUSE_DESC
    , NULL                                LONG_TEXT
    , null                                SHORT_TEXT
    , PO.PO_HEADER_ID                     PO_HEADER_ID
    , CAST(null AS NUMBER)                PO_LINE_ID
    , CAST(null AS NUMBER)                LINE_LOCATION_ID
    , AD_D.PK1_VALUE                      AD_PK1 
  from 
      APPS.FND_ATTACHED_DOCUMENTS_A       AD_D
    , APPS.FND_DOCUMENTS                  D
    , APPS.PO_HEADERS_ALL                 PO
    , APPS.PO_LINES_ALL                   PL
  where 1 = 1
	and D.DOCUMENT_ID                 = AD_D.DOCUMENT_ID
	and PO.PO_HEADER_ID               = PL.PO_HEADER_ID
	and TO_CHAR(PL.PO_LINE_ID)        = AD_D.PK1_VALUE
  and AD_D.AUDIT_TRANSACTION_TYPE     = 'D'      
union all
  select /*  FIND DELETED PO LINE ITEM CLAUSES  */
      [TIPQA_VIEW_ORA_VERSION]  		  TIPQA_VIEW_VERSION
	, D_D.AUDIT_TIMESTAMP                 LAST_UPDATE_DATE
    , CAST(D_D.AUDIT_TRANSACTION_TYPE
    	AS CHAR)			       TRANS_TYPE
    , D_D.SECURITY_ID                    ORG_ID
    , PO.SEGMENT1                         PO_NUMBER
    , null                                PO_TYPE
    , null                                PO_LEVEL
    , NVL(null,0)                         RELEASE_NUM 
    , PL.LINE_NUM                         PO_LINE
    , NVL(null,0)                         SHIPMENT_NUM
    , AD.SEQ_NUM                          SEQ_NUM  
    , D_D.MEDIA_ID                        CLAUSE_CODE
    , CAST(null AS NUMBER)                SECURITY_ID
    , CAST(null AS NUMBER)                SECURITY_TYPE
    , CAST(null AS NUMBER)                DATA_TYPE
    , null                                DATA_TYPE_DEF   
    , CAST(null AS NUMBER)                STORAGE_TYPE
    , D_D.USAGE_TYPE                      USAGE_TYPE
    , null                                USAGE_TYPE_DEF          
    , null                                ATTACHMENT_CATEGORY
    , null                                ATTACHMENT_TITLE
    , null                                ATTACHMENT_DESC
    , null                                CLAUSE_DESC
    , NULL                                LONG_TEXT
    , null                                SHORT_TEXT
    , PO.PO_HEADER_ID                     PO_HEADER_ID
    , CAST(null AS NUMBER)                PO_LINE_ID
    , CAST(null AS NUMBER)                LINE_LOCATION_ID
    , AD.PK1_VALUE                        AD_PK1 
  from 
      APPS.FND_ATTACHED_DOCUMENTS         AD
    , APPS.FND_DOCUMENTS_A                D_D
    , APPS.PO_HEADERS_ALL                 PO
    , APPS.PO_LINES_ALL                   PL
  where 1 = 1
	and D_D.DOCUMENT_ID                 = AD.DOCUMENT_ID
	and PO.PO_HEADER_ID                 = PL.PO_HEADER_ID
	and TO_CHAR(PL.ITEM_ID)             = AD.PK2_VALUE
	and TO_CHAR(PL.ORG_ID)              = AD.PK1_VALUE
  and D_D.AUDIT_TRANSACTION_TYPE     = 'D';

