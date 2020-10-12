/*
  TIPQA ORACLE R12.2.5 Interface views for ORACLE database
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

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

-- Default Organization mapping view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_ORG_DEFINITIONS_V ("OPERATING_UNIT", "ORGANIZATION_ID", "ORGANIZATION_CODE", "ORGANIZATION_NAME", "BUSINESS_GROUP_ID", "USER_DEFINITION_ENABLE_DATE", "DISABLE_DATE", "SET_OF_BOOKS_ID", "CHART_OF_ACCOUNTS_ID", "INVENTORY_ENABLED_FLAG", "LEGAL_ENTITY")
AS
  SELECT OPERATING_UNIT,
    ORGANIZATION_ID,
    ORGANIZATION_CODE,
    ORGANIZATION_NAME,
    BUSINESS_GROUP_ID,
    USER_DEFINITION_ENABLE_DATE,
    DISABLE_DATE,
    SET_OF_BOOKS_ID,
    CHART_OF_ACCOUNTS_ID,
    INVENTORY_ENABLED_FLAG,
    LEGAL_ENTITY
  FROM APPS.ORG_ORGANIZATION_DEFINITIONS
  ORDER BY OPERATING_UNIT,
    ORGANIZATION_ID;

-- Default SR Valid Statuses view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_ASL_STATUSES_V ("STATUS_ID", "STATUS_CODE", "STATUS", "STATUS_DESC", "LAST_UPDATE_DATE", "R_STATUS")
AS
  SELECT STATUS_ID,
    (
    CASE STATUS
      WHEN 'Approved'
      THEN 'A'
      WHEN 'Debarred'
      THEN 'D'
      ELSE 'U'
    END) AS STATUS_CODE,
    STATUS,
    STATUS_DESCRIPTION,
    LAST_UPDATE_DATE,
    (
    CASE
      WHEN INACTIVE_DATE > SYSDATE
      THEN 'A'
      WHEN INACTIVE_DATE IS NULL
      THEN 'A'
      ELSE 'I'
    END) AS R_STATUS
  FROM APPS.PO_ASL_STATUSES STAT;

-- Default Category view --
CREATE OR REPLACE VIEW <TIPQAWEBVIEW>.TIPQA_CATEGORIES_V
AS SELECT 
  GREATEST(C.LAST_UPDATE_DATE, 
  S.LAST_UPDATE_DATE) AS LAST_UPDATE_DATE,
  C.CATEGORY_ID as CATEGORY_ID, 
  T.CATEGORY_SET_NAME as CATEGORY_SET_NAME, 
   (Case when trim(C.SEGMENT1) is null or trim(C.SEGMENT2) is null 
    then trim(C.SEGMENT1)||trim(C.SEGMENT2)
    else trim(C.SEGMENT1)||'.'||trim(C.SEGMENT2) end) as CATEGORY,
  T.DESCRIPTION AS CATEGORY_DESC,
  'F' AS USE_PROJ_MRB_APPR,
  CAST(NULL AS VARCHAR2(50)) as CONTRACT,
  CAST(NULL AS VARCHAR2(30)) as PRIORITY_RATING,
  CAST(NULL AS VARCHAR2(10))as ORGANIZATION_ID
FROM APPS.MTL_CATEGORIES_B C, APPS.MTL_CATEGORY_SETS_B S, APPS.MTL_CATEGORY_SETS_TL T 
WHERE (S.CATEGORY_SET_ID = T.CATEGORY_SET_ID)  
  AND (C.STRUCTURE_ID = S.STRUCTURE_ID)
  AND ((C.DISABLE_DATE IS NULL) OR (C.END_DATE_ACTIVE >= SYSDATE));

-- TIPWEB Default Contract view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_CONTRACT_V AS
SELECT
  (PROJ.SEGMENT1 ||
    (SELECT concatenated_segment_delimiter
     FROM APPS.fnd_id_flex_structures
     WHERE id_flex_code = 'MTLL'
      AND ROWNUM = 1) || TASK.TASK_NUMBER) as PROJECT,
  (PROJ.NAME || ' - ' || TASK.TASK_NAME) as PROJECT_DESC,
  GREATEST(PROJ.LAST_UPDATE_DATE, NVL(v.LAST_UPDATE_DATE, '01-JAN-1900')) AS LAST_UPDATE_DATE,
  PROJ.ORG_ID as ORG_ID,
  v.k_number_disp CONTRACT,
  v.priority_code PRIORITY_RATING,
  'T' AS USE_PROJ_MRB_APPR,
  PG.ORGANIZATION_ID as ORGANIZATION_ID,
  TASK.PROJECT_ID,
  PROJ.SEGMENT1,
  TASK.TASK_ID,
  TASK.TASK_NUMBER,
  TASK.TASK_NAME,
  TASK.CREATION_DATE,
  TASK.TOP_TASK_ID,
  TASK.WBS_LEVEL
FROM
  APPS.PA_TASKS TASK,
  APPS.PA_PROJECTS_ALL PROJ,
  APPS.PJM_PROJECT_PARAMETERS PG,
  (SELECT DISTINCT
     okh.project_id,
     okh.k_number_disp,
     okh.priority_code,
     okh.LAST_UPDATE_DATE
   FROM
     apps.oke_k_headers okh,
     apps.oke_k_deliverables_vl okdv
   WHERE okh.k_header_id=okdv.k_header_id(+)) v
WHERE 1=1
  AND TASK.PROJECT_ID = PROJ.PROJECT_ID
  AND PROJ.project_id = v.project_id(+)
  AND PROJ.PROJECT_ID = PG.PROJECT_ID(+);

-- TIPWEB Default Material Lot Transactions view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_LOT_TRANSACTIONS_V
AS 
SELECT 
      LAST_UPDATE_DATE      LAST_UPDATE_DATE
    , ORGANIZATION_ID       ORGANIZATION_ID
    , ORGANIZATION_CODE     WAREHOUSE
    , ITEM_NAME             PART_NUMBER
    , PRIMARY_UOM_CODE      UNIT_OF_MEASURE    
    , INVENTORY_ITEM_ID
    , DESCRIPTION           PART_DESCRIPTION
    , REVISION              PART_REVISION
    , SUBINVENTORY_CODE     SUBINVENTORY_CODE
    , LOCATOR_ID            LOCATOR_ID
    , LOC_DESC              LOCATION_DESCRIPTION
    , SEGMENT1              "ROW"
    , SEGMENT2              RACK
    , SEGMENT3              BIN
    , SEGMENT19             PROJECT_ID
    , SEGMENT20             TASK_ID
    , (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1) DELIMITER
    , SEGMENT1 ||
      (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
      || SEGMENT2 ||
      (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
      || SEGMENT3 ||   
      (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
      || SEGMENT19 ||    
      (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
      || SEGMENT20          LOCATOR
    , NULL                  SERIAL_NUMBER      
    , LOT_NUMBER
	, EXPIRATION_DATE       EXPIRATION_DATE 
    , NULL                  CURRENT_STATUS
    , NULL                  CURRENT_STATUS_DESC    
    , PLANNING_GROUP        PLANNING_GROUP
    , (APPS.OH_ATT_ATR 
		(INVENTORY_ITEM_ID,
			ORGANIZATION_ID,
			SUBINVENTORY_CODE,
			LOT_NUMBER,
			LPN_ID,
			LOCATOR_ID).AVAILABLE_TO_TRANSACT_QTY)
      TRANSACTION_QUANTITY
FROM(
  SELECT
         OH.LAST_UPDATE_DATE
       , OH.INVENTORY_ITEM_ID
       , IM.SEGMENT1 ITEM_NAME
       , IM.PRIMARY_UOM_CODE
       , OH.ORGANIZATION_ID
       , OH.SUBINVENTORY_CODE
       , OH.LOT_NUMBER
       , OH.LPN_ID
       , OH.LOCATOR_ID
       , IP.ORGANIZATION_CODE
       , IM.DESCRIPTION
       , OH.REVISION
       , LOC.DESCRIPTION LOC_DESC
       , LOC.SEGMENT1
       , LOC.SEGMENT2
       , LOC.SEGMENT3
       , LOC.SEGMENT19
       , LOC.SEGMENT20
       , LOT.EXPIRATION_DATE
       , PG.PLANNING_GROUP
  FROM   APPS.MTL_ONHAND_QUANTITIES_DETAIL   OH
       , APPS.MTL_SYSTEM_ITEMS_B             IM
       , APPS.MTL_PARAMETERS                 IP
       , APPS.MTL_ITEM_LOCATIONS             LOC
       , APPS.MTL_LOT_NUMBERS                LOT
       , APPS.PJM_PROJECT_PARAMETERS         PG
   WHERE 1=1 
     AND OH.INVENTORY_ITEM_ID  = IM.INVENTORY_ITEM_ID
     AND OH.ORGANIZATION_ID    = IM.ORGANIZATION_ID
     AND IP.ORGANIZATION_ID    = IM.ORGANIZATION_ID 
     AND IP.ORGANIZATION_ID    = OH.ORGANIZATION_ID
     AND OH.LOT_NUMBER         = LOT.LOT_NUMBER(+)
     AND OH.INVENTORY_ITEM_ID  = LOT.INVENTORY_ITEM_ID(+)
     AND OH.ORGANIZATION_ID    = LOT.ORGANIZATION_ID(+)         
     AND OH.ORGANIZATION_ID    = LOC.ORGANIZATION_ID(+)
     AND OH.LOCATOR_ID         = LOC.INVENTORY_LOCATION_ID(+)
     AND OH.ORGANIZATION_ID    = PG.ORGANIZATION_ID(+)
     AND OH.PROJECT_ID         = PG.PROJECT_ID(+)         
GROUP BY OH.LAST_UPDATE_DATE
       , OH.INVENTORY_ITEM_ID
       , OH.ORGANIZATION_ID
       , OH.SUBINVENTORY_CODE
       , OH.LOT_NUMBER
       , IM.SEGMENT1
       , IM.PRIMARY_UOM_CODE
       , OH.LPN_ID
       , OH.LOCATOR_ID
       , IP.ORGANIZATION_CODE
       , IM.DESCRIPTION
       , OH.REVISION
       , LOC.DESCRIPTION
       , LOC.SEGMENT1
       , LOC.SEGMENT2
       , LOC.SEGMENT3
       , LOC.SEGMENT19
       , LOC.SEGMENT20
       , LOT.EXPIRATION_DATE
       , PG.PLANNING_GROUP
       );

-- TIPWEB Default Material Serial Transactions view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_SN_TRANSACTIONS_V
AS
SELECT DISTINCT
  SN.LAST_UPDATE_DATE           LAST_UPDATE_DATE
, IP.ORGANIZATION_ID            ORGANIZATION_ID
, IP.ORGANIZATION_CODE          WAREHOUSE
, IM.SEGMENT1                   PART_NUMBER
, IM.PRIMARY_UOM_CODE           UNIT_OF_MEASURE
, IM.INVENTORY_ITEM_ID          INVENTORY_ITEM_ID
, IM.DESCRIPTION                PART_DESCRIPTION
, OH.REVISION                   PART_REVISION
, OH.SUBINVENTORY_CODE          SUBINVENTORY_CODE
, OH.LOCATOR_ID                 LOCATOR_ID
, LOC.DESCRIPTION               LOCATION_DESCRIPTION
, LOC.SEGMENT1                  "ROW"
, LOC.SEGMENT2                  RACK
, LOC.SEGMENT3                  BIN
, LOC.SEGMENT19                 PROJECT_ID
, LOC.SEGMENT20                 TASK_ID
, (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1) DELIMITER
, LOC.SEGMENT1 ||
  (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
  || LOC.SEGMENT2 ||
  (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
  || LOC.SEGMENT3 ||   
  (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
  || LOC.SEGMENT19 ||    
  (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
  || LOC.SEGMENT20              LOCATOR  
, SN.SERIAL_NUMBER
, SN.LOT_NUMBER
, NULL                          EXPIRATION_DATE
, SN.CURRENT_STATUS
, DECODE(SN.CURRENT_STATUS, 
    1, 'Defined but not used',
    3, 'Resides in stores',
    4, 'Issued out of stores',
    5, 'Resides in intransit',
    7, 'Resides in receiving', 
    8, 'Resides in WIP')        CURRENT_STATUS_DESC
, PG.PLANNING_GROUP             PLANNING_GROUP                           
, 1                             TRANSACTION_QUANTITY
FROM
  APPS.MTL_SERIAL_NUMBERS            SN
, APPS.MTL_SYSTEM_ITEMS_B            IM
, APPS.MTL_PARAMETERS                IP
, APPS.MTL_ONHAND_QUANTITIES_DETAIL  OH
, APPS.MTL_ITEM_LOCATIONS            LOC  
, APPS.PJM_PROJECT_PARAMETERS        PG
WHERE 1 = 1 
  AND SN.INVENTORY_ITEM_ID          = IM.INVENTORY_ITEM_ID
  AND SN.CURRENT_ORGANIZATION_ID    = IM.ORGANIZATION_ID
  AND IP.ORGANIZATION_ID            = IM.ORGANIZATION_ID 
  AND IP.ORGANIZATION_ID            = OH.ORGANIZATION_ID   
  AND OH.INVENTORY_ITEM_ID          = IM.INVENTORY_ITEM_ID
  AND OH.LOCATOR_ID                 = SN.CURRENT_LOCATOR_ID
  AND OH.SUBINVENTORY_CODE          = SN.CURRENT_SUBINVENTORY_CODE
  AND LOC.ORGANIZATION_ID           = PG.ORGANIZATION_ID(+)
  AND LOC.SEGMENT19                 = PG.PROJECT_ID(+)   
  AND OH.ORGANIZATION_ID            = LOC.ORGANIZATION_ID(+)
  AND OH.LOCATOR_ID                 = LOC.INVENTORY_LOCATION_ID(+);

-- Default Customer Site Contacts view --
CREATE OR REPLACE VIEW <TIPQAWEBVIEW>.TIPQA_CUSTOMER_SITE_CONTACTS_V
(
  CONTACT_LAST_UPDATE_DATE,
  PHONE_LAST_UPDATE_DATE,
  ORG_ID,
  HOST_CONTACT_ID,
  CUSTOMER_ID,
  CUSTOMER_NUMBER,
  HOST_ADDRESS_ID,
  STATUS,
  LAST_NAME,
  FIRST_NAME,
  EMAIL_ADDRESS, 
  PHONE_NUMBER,
  PHONE_TYPE,
  PRIMARY_FLAG
)
AS SELECT
  GREATEST(HP.LAST_UPDATE_DATE, REL_HP.LAST_UPDATE_DATE, CP.LAST_UPDATE_DATE) AS C_LAST_UPDATE_DATE,
  CP.LAST_UPDATE_DATE,
  CA.ORG_ID,
  CC.CUST_ACCOUNT_ROLE_ID,
  CC.CUST_ACCOUNT_ID,
  CU.ACCOUNT_NUMBER,
  CC.CUST_ACCT_SITE_ID,
  CC.STATUS,
  SUBSTRB(HP.PERSON_LAST_NAME, 1, 50),
  SUBSTRB(HP.PERSON_FIRST_NAME, 1, 50),
  REL_HP.EMAIL_ADDRESS,
  nullif(trim(CP.PHONE_AREA_CODE)||'-','-')||trim(CP.PHONE_NUMBER)||nullif('x'||trim(CP.PHONE_EXTENSION),'x'), 
  NVL(CP.PHONE_LINE_TYPE, CP.CONTACT_POINT_TYPE),
  CP.PRIMARY_FLAG
FROM APPS.HZ_CUST_ACCOUNT_ROLES CC
left outer join APPS.HZ_CONTACT_POINTS CP on CP.OWNER_TABLE_ID = CC.PARTY_ID AND CP.STATUS = 'A' AND CP.OWNER_TABLE_NAME = 'HZ_PARTIES' AND CP.CONTACT_POINT_TYPE NOT IN ('EDI', 'EMAIL', 'WEB'),
APPS.HZ_PARTIES HP, APPS.HZ_CUST_ACCT_SITES_ALL CA, APPS.HZ_CUST_ACCOUNTS CU, APPS.HZ_RELATIONSHIPS REL, APPS.HZ_ORG_CONTACTS OC, APPS.HZ_PARTIES REL_HP
WHERE CC.PARTY_ID = REL.PARTY_ID
AND CC.ROLE_TYPE = 'CONTACT'
AND OC.PARTY_RELATIONSHIP_ID = REL.RELATIONSHIP_ID
AND REL.SUBJECT_ID = HP.PARTY_ID
AND REL.PARTY_ID = REL_HP.PARTY_ID
AND REL.SUBJECT_TABLE_NAME = 'HZ_PARTIES'
AND REL.OBJECT_TABLE_NAME = 'HZ_PARTIES'
AND CC.CUST_ACCOUNT_ID = CU.CUST_ACCOUNT_ID
AND CU.PARTY_ID = REL.OBJECT_ID
AND CC.CUST_ACCOUNT_ID = CA.CUST_ACCOUNT_ID 
AND CC.CUST_ACCT_SITE_ID = CA.CUST_ACCT_SITE_ID
ORDER BY C_LAST_UPDATE_DATE;

-- Default Customer Site Phone view --
CREATE OR REPLACE VIEW <TIPQAWEBVIEW>.TIPQA_CUSTOMER_SITE_PHONE_V
( 
  CUSTOMER_ID,
  ADDRESS_ID,
  PHONE_TYPE,
  PHONE_NUMBER,
  LAST_UPDATE_DATE,
  ORG_ID,
  CUSTOMER_NUMBER
)
AS SELECT
 CA.CUST_ACCOUNT_ID,
 CA.CUST_ACCT_SITE_ID,
 CP.PHONE_LINE_TYPE,
 nullif(trim(CP.PHONE_AREA_CODE)||'-','-')||trim(CP.PHONE_NUMBER),
 CP.LAST_UPDATE_DATE,
 CA.ORG_ID,
 CU.ACCOUNT_NUMBER
FROM APPS.HZ_CONTACT_POINTS CP, APPS.HZ_CUST_ACCT_SITES_ALL CA, APPS.HZ_CUST_ACCOUNTS CU
WHERE CP.OWNER_TABLE_NAME = 'HZ_PARTY_SITES'
AND CP.OWNER_TABLE_ID = CA.PARTY_SITE_ID 
AND CP.CONTACT_POINT_TYPE NOT IN ('EDI','EMAIL','WEB')
AND CU.CUST_ACCOUNT_ID = CA.CUST_ACCOUNT_ID;

-- Default Customer Sites view --
CREATE OR REPLACE VIEW <TIPQAWEBVIEW>.TIPQA_CUSTOMER_SITES_V 
(
  CUSTOMER_ID,
  ORG_ID,
  CUSTOMER_NUMBER,
  HOST_ADDRESS_ID,
  ADDRESS1,
  ADDRESS2,
  ADDRESS3,
  ADDRESS4,
  CITY,
  STATE,
  COUNTY,
  PROVINCE,
  COUNTRY,
  POSTAL_CODE,
  LOCATION,
  PHONE_NUMBER,
  FAX_NUMBER,
  EMAIL_ADDRESS,
  INSTITUTION,
  STATUS,
  LAST_UPDATE_DATE 
) AS SELECT distinct
  CA.CUST_ACCOUNT_ID,
  CA.ORG_ID,
  CU.ACCOUNT_NUMBER,
  CA.CUST_ACCT_SITE_ID,
  HL.ADDRESS1,
  HL.ADDRESS2,
  HL.ADDRESS3, 
  HL.ADDRESS4,
  HL.CITY,
  HL.STATE,
  HL.COUNTY,
  HL.PROVINCE,
  HL.COUNTRY,
  HL.POSTAL_CODE,
  CAST(NULL AS VARCHAR2(20)), 
  CAST(NULL AS VARCHAR2(25)),
  CAST(NULL AS VARCHAR2(25)),
  CAST(NULL AS VARCHAR2(240)),
  CAST(NULL AS VARCHAR2(40)), 
  CA.STATUS,
  HL.LAST_UPDATE_DATE
FROM APPS.HZ_CUST_ACCOUNTS CU, APPS.HZ_CUST_ACCT_SITES_ALL CA, APPS.HZ_LOCATIONS HL, APPS.HZ_PARTY_SITES PS
WHERE CU.CUST_ACCOUNT_ID = CA.CUST_ACCOUNT_ID 
AND CA.PARTY_SITE_ID = PS.PARTY_SITE_ID
AND HL.LOCATION_ID = PS.LOCATION_ID
ORDER BY HL.LAST_UPDATE_DATE;

-- Default Customer view --
CREATE OR REPLACE VIEW <TIPQAWEBVIEW>.TIPQA_CUSTOMER_V
(
  ORG_ID,
  CUSTOMER_NUMBER,
  HOST_CUSTOMER_ID,
  CUSTOMER_NAME,
  APPLIES_TO_FRACAS,
  STATUS,
  LAST_UPDATE_DATE
) AS
SELECT DISTINCT 
  CA.ORG_ID,
  CU.ACCOUNT_NUMBER,
  CU.CUST_ACCOUNT_ID, 
  SUBSTRB(HP.PARTY_NAME, 1, 50),
  'F',
  CU.STATUS,
  HP.LAST_UPDATE_DATE
FROM APPS.HZ_CUST_ACCOUNTS CU, APPS.HZ_CUST_ACCT_SITES_ALL CA, APPS.HZ_PARTIES HP, APPS.HZ_PARTY_SITES PS
WHERE CU.PARTY_ID = HP.PARTY_ID
AND HP.PARTY_ID = PS.PARTY_ID
AND CA.PARTY_SITE_ID = PS.PARTY_SITE_ID
ORDER BY HP.LAST_UPDATE_DATE;

-- Deafult view for Item Category --
CREATE OR REPLACE VIEW <TIPQAWEBVIEW>.TIPQA_ITEM_CATEGORY_V
as   select 
 ITEM.INVENTORY_ITEM_ID, 
 ITEM.ORGANIZATION_ID,
 ITEM.CATEGORY_ID, 
 CAT.CATEGORY_SET_ID,
 CAT.LANGUAGE,
 CAT.SOURCE_LANG,
 CAT.CATEGORY_SET_NAME,
 CAT.DESCRIPTION,
 GREATEST(CAT.LAST_UPDATE_DATE,ITEM.LAST_UPDATE_DATE) as LAST_UPDATE_DATE,
 CAT.LAST_UPDATED_BY,
 CAT.CREATION_DATE,
 CAT.CREATED_BY,
 CAT.LAST_UPDATE_LOGIN 
from APPS.MTL_CATEGORY_SETS_TL CAT, APPS.MTL_ITEM_CATEGORIES ITEM
where CAT.CATEGORY_SET_ID = ITEM.CATEGORY_SET_ID;

-- Default Item Cost view with Cost Type of FROZEN --
CREATE OR REPLACE VIEW <TIPQAWEBVIEW>.TIPQA_ITEM_COST_V
(
 ORGANIZATION_ID,
 INVENTORY_ITEM_ID,
 COST_TYPE_ID,
 PART_STD_COST
)
AS 
SELECT 
  C.ORGANIZATION_ID, 
  C.INVENTORY_ITEM_ID, 
  C.COST_TYPE_ID, 
  ROUND(C.ITEM_COST,2) 
FROM APPS.CST_ITEM_COSTS C, APPS.CST_COST_TYPES T 
WHERE C.COST_TYPE_ID = T.COST_TYPE_ID 
  AND UPPER(T.COST_TYPE) = 'FROZEN';

-- TIPWEB Default Item Master view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_ITEM_MASTER_V AS
SELECT
    S.ORGANIZATION_ID                                   AS ORGANIZATION_ID
  , IP.ORGANIZATION_CODE                                AS WAREHOUSE
  , S.INVENTORY_ITEM_ID                                 AS INVENTORY_ITEM_ID
  , GREATEST(S.LAST_UPDATE_DATE, R.LAST_UPDATE_DATE)    AS LAST_UPDATE_DATE
  , UPPER(S.SEGMENT1)                                   AS PART_NUMBER
  , S.PLANNER_CODE                                      AS PART_PLANNER
  , CAST(NULL AS VARCHAR2(6))                           AS CLASS_CODE
  , R.REVISION                                          AS PART_REVISION
  , L.DESCRIPTION                                       AS PART_DESC
  , S.BUYER_ID                                          AS PART_BUYER
  , CAST(NULL AS VARCHAR2(16))                          AS PROD_GROUP
  , CAST(NULL AS VARCHAR2(20))                          AS COMM_REF_NUM
  , S.ITEM_TYPE                                         AS INV_CODE
  , CAST(NULL AS VARCHAR2(10))                          AS FACTORY_CODE
  , S.SHELF_LIFE_DAYS                                   AS SHELF_LIFE
  , S.SERIAL_NUMBER_CONTROL_CODE                        AS SERIAL_NUMBER_CONTROL_CODE
  , DECODE(S.SERIAL_NUMBER_CONTROL_CODE,'1','F','T')    AS TRACE_BY_SERIAL_NUMBER
  , DECODE(S.LOT_CONTROL_CODE,'1','F','T')              AS TRACE_BY_LOT_CODE
  , 'F'                                                 AS TRACE_BY_DATE_CODE
  , DECODE(S.SHELF_LIFE_CODE,'1','F','T')               AS TRACE_BY_SHELF_LIFE
  , 'F'                                                 AS TRACE_BY_RECEIVER_NUMBER
  , S.PRIMARY_UOM_CODE                                  AS UNIT_OF_MEASURE
  , CAST(NULL AS VARCHAR2(40))                          AS MODEL_NUMBER
  , DECODE(S.PLANNING_MAKE_BUY_CODE,'1','T','F')        AS ITEM_MAKE
  , DECODE(S.PLANNING_MAKE_BUY_CODE,'1','F','T')        AS ITEM_BUY
  , 'T'                                                 AS INSP_REQUIRED
  , 'F'                                                 AS RI_PLANNING_REQUIRED
  , DECODE(S.INVENTORY_ITEM_STATUS_CODE,
     'Inactive', 'D', 'A')                               AS TRANS_TYPE
FROM
  APPS.MTL_ITEM_REVISIONS_B                R
  , APPS.MTL_SYSTEM_ITEMS_B                S
  LEFT OUTER JOIN APPS.MTL_SYSTEM_ITEMS_TL L
  ON L.INVENTORY_ITEM_ID        = S.INVENTORY_ITEM_ID
    AND L.ORGANIZATION_ID       = S.ORGANIZATION_ID
  INNER JOIN APPS.MTL_PARAMETERS           IP
   ON IP.ORGANIZATION_ID        = S.ORGANIZATION_ID
WHERE R.ORGANIZATION_ID         = S.ORGANIZATION_ID
  AND R.INVENTORY_ITEM_ID       = S.INVENTORY_ITEM_ID
  AND R.REVISION_ID             = (SELECT MAX(REVISION_ID)
                                   FROM APPS.MTL_ITEM_REVISIONS_B R2
                                   WHERE R2.ORGANIZATION_ID   = S.ORGANIZATION_ID
                                     AND R2.INVENTORY_ITEM_ID = S.INVENTORY_ITEM_ID);

-- Default Location Code lookup --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_LOCATION_CODE_V
(  
  LAST_UPDATE_DATE,
  INVENTORY_ORGANIZATION_ID,
  LOCATION_CODE,
  LOCATION_DESCRIPTION,
  LOCATION_ID
)
AS 
Select DISTINCT LAST_UPDATE_DATE,
  INVENTORY_ORGANIZATION_ID,
  UPPER(LOCATION_CODE),
  DESCRIPTION,
  LOCATION_ID
FROM APPS.HR_LOCATIONS_ALL
WHERE INVENTORY_ORGANIZATION_ID IS NOT NULL;

-- Default Manufacturing BOM view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_MBOM_V
AS 
SELECT 
      GREATEST(BOM.LAST_UPDATE_DATE,
      BC.LAST_UPDATE_DATE)                LAST_UPDATE_DATE
    , 'A'                                 TRANS_TYPE
    , CASE
      WHEN BC.COMPONENT_SEQUENCE_ID IS NULL
      THEN 'BILL'
      ELSE 'COMP'
      END AS                              TYPE_RECORD
    , BOM.BILL_SEQUENCE_ID                BOM_CONFIG_ID
    , 'N/A'                               WORK_ORDER
    , BOM.ORGANIZATION_ID                 ORGANIZATION_ID
    , BOM.ASSEMBLY_ITEM_ID                ASSEMBLY_ITEM_ID
    , BOM.ALTERNATE_BOM_DESIGNATOR        ALTERNATE  
    , UPPER(IMA.SEGMENT1)                 UL_PART_NUMBER
    , IMA.DESCRIPTION                     UL_PART_DESC
    , AREV.REVISION_LABEL                 UL_PART_REV
    , BC.COMPONENT_SEQUENCE_ID            COMPONENT_CONFIG_ID
    , BC.COMPONENT_ITEM_ID                COMPONENT_ITEM_ID
    , UPPER(IMC.SEGMENT1)                 LL_PART_NUMBER
    , IMC.DESCRIPTION                     LL_PART_DESC
    , CREV.REVISION_LABEL                 LL_PART_REV
    , BC.ITEM_NUM                         LL_COMPONENT_FIND_NUMBER
    , NVL(BC.OPERATION_SEQ_NUM, 1)        STEP_ORDER
    , BC.COMPONENT_QUANTITY               LL_QUANTITY
    , BC.COMPONENT_REMARKS                LL_COMMENTS
    , BC.IMPLEMENTATION_DATE              LL_COMPONENT_RELEASE_DATE
    , BC.EFFECTIVITY_DATE                 LL_EFFECT_START_DATE  
    , BC.DISABLE_DATE                     LL_EFFECT_END_DATE
    , NULL				        LL_REF_DESIGNATOR
    , CASE
        WHEN BC.BASIS_TYPE = 2 THEN 'L'
        ELSE 'I'
      END AS QTY_TYPE        
FROM  APPS.BOM_STRUCTURES_B               BOM
    , APPS.BOM_COMPONENTS_B               BC
    , APPS.MTL_SYSTEM_ITEMS_B             IMA
    , APPS.MTL_SYSTEM_ITEMS_B             IMC  
    , APPS.MTL_ITEM_REVISIONS_B           AREV 
    , APPS.MTL_ITEM_REVISIONS_B           CREV
WHERE 1 = 1
  AND BOM.ASSEMBLY_ITEM_ID              = IMA.INVENTORY_ITEM_ID  
  AND BOM.ORGANIZATION_ID               = IMA.ORGANIZATION_ID  
  AND BC.COMPONENT_ITEM_ID              = IMC.INVENTORY_ITEM_ID
  AND IMA.ORGANIZATION_ID               = IMC.ORGANIZATION_ID  
  AND BOM.BILL_SEQUENCE_ID              = BC.BILL_SEQUENCE_ID
  AND AREV.REVISION_ID                  = (SELECT MAX(AMREV.REVISION_ID)  /* GET CURRENT ASSEMBLY PN REVISION. */
                                           FROM APPS.MTL_ITEM_REVISIONS_B   AMREV
                                          WHERE AMREV.ORGANIZATION_ID       = IMA.ORGANIZATION_ID
                                            AND AMREV.INVENTORY_ITEM_ID     = IMA.INVENTORY_ITEM_ID
                                            AND AMREV.EFFECTIVITY_DATE      <= SYSDATE
                                            AND (AMREV.IMPLEMENTATION_DATE  IS NOT NULL
                                             OR AMREV.IMPLEMENTATION_DATE   <= SYSDATE))   
  AND CREV.REVISION_ID                  = (SELECT MAX(CMREV.REVISION_ID)  /* GET CURRENT COMPONENT PN REVISION. */
                                           FROM APPS.MTL_ITEM_REVISIONS_B   CMREV
                                          WHERE CMREV.ORGANIZATION_ID       = IMC.ORGANIZATION_ID
                                            AND CMREV.INVENTORY_ITEM_ID     = IMC.INVENTORY_ITEM_ID
                                            AND (CMREV.IMPLEMENTATION_DATE  IS NOT NULL
                                             OR CMREV.IMPLEMENTATION_DATE   <= SYSDATE))   
 AND (BC.DISABLE_DATE IS NULL OR BC.DISABLE_DATE >= SYSDATE);

-- Default Manufacturing BOM Reference Designator view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_MBOM_RDES_V
/* 
VIEW RETURNS ONLY BOM COMPONENTS WITH REFERENCE DESIGNATORS. 
ONE LINE PER REFERENCE DESIGNATOR
*/
AS 
SELECT 
      DES.LAST_UPDATE_DATE                LAST_UPDATE_DATE
    , 'A'                                 TRANS_TYPE
    , 'RDES'                              TYPE_RECORD
    , BOM.BILL_SEQUENCE_ID                BOM_CONFIG_ID
    , 'N/A'                               WORK_ORDER
    , BOM.ORGANIZATION_ID                 ORGANIZATION_ID
    , BOM.ASSEMBLY_ITEM_ID                ASSEMBLY_ITEM_ID
    , BOM.ALTERNATE_BOM_DESIGNATOR        ALTERNATE  
    , UPPER(IMA.SEGMENT1)                 UL_PART_NUMBER
    , IMA.DESCRIPTION                     UL_PART_DESC
    , AREV.REVISION_LABEL                 UL_PART_REV
    , BC.COMPONENT_SEQUENCE_ID            COMPONENT_CONFIG_ID
    , BC.COMPONENT_ITEM_ID                COMPONENT_ITEM_ID
    , UPPER(IMC.SEGMENT1)                 LL_PART_NUMBER
    , IMC.DESCRIPTION                     LL_PART_DESC
    , CREV.REVISION_LABEL                 LL_PART_REV
    , BC.ITEM_NUM                         LL_COMPONENT_FIND_NUMBER
    , NVL(BC.OPERATION_SEQ_NUM, 1)        STEP_ORDER
    , BC.COMPONENT_QUANTITY               LL_QUANTITY
    , BC.COMPONENT_REMARKS                LL_COMMENTS
    , BC.IMPLEMENTATION_DATE              LL_COMPONENT_RELEASE_DATE
    , BC.EFFECTIVITY_DATE                 LL_EFFECT_START_DATE  
    , BC.DISABLE_DATE                     LL_EFFECT_END_DATE
    , DES.COMPONENT_REFERENCE_DESIGNATOR  LL_REF_DESIGNATOR
    , CASE
        WHEN BC.BASIS_TYPE = 2 THEN 'L'
        ELSE 'I'
      END AS QTY_TYPE  
FROM  APPS.BOM_STRUCTURES_B               BOM
    , APPS.BOM_COMPONENTS_B               BC
    , APPS.MTL_SYSTEM_ITEMS_B             IMA
    , APPS.MTL_SYSTEM_ITEMS_B             IMC  
    , APPS.BOM_REFERENCE_DESIGNATORS      DES     /* ENABLE ORACLE AUDIT TABLE */
    , APPS.MTL_ITEM_REVISIONS_B           AREV
    , APPS.MTL_ITEM_REVISIONS_B           CREV
WHERE 1 = 1
  AND BOM.ASSEMBLY_ITEM_ID              = IMA.INVENTORY_ITEM_ID  
  AND BOM.ORGANIZATION_ID               = IMA.ORGANIZATION_ID  
  AND BC.COMPONENT_ITEM_ID              = IMC.INVENTORY_ITEM_ID
  AND IMA.ORGANIZATION_ID               = IMC.ORGANIZATION_ID  
  AND BOM.BILL_SEQUENCE_ID              = BC.BILL_SEQUENCE_ID
  AND BC.COMPONENT_SEQUENCE_ID          = DES.COMPONENT_SEQUENCE_ID
  AND AREV.REVISION_ID                  = (SELECT MAX(AMREV.REVISION_ID)  /* GET CURRENT ASSEMBLY PN REVISION. */
                                           FROM APPS.MTL_ITEM_REVISIONS_B   AMREV
                                           WHERE AMREV.ORGANIZATION_ID      = IMA.ORGANIZATION_ID
                                            AND AMREV.INVENTORY_ITEM_ID     = IMA.INVENTORY_ITEM_ID
                                            AND AMREV.EFFECTIVITY_DATE      <= SYSDATE
                                            AND (AMREV.IMPLEMENTATION_DATE  IS NOT NULL
                                             OR AMREV.IMPLEMENTATION_DATE   <= SYSDATE))   
  AND CREV.REVISION_ID                  = (SELECT MAX(CMREV.REVISION_ID)  /* GET CURRENT COMPONENT PN REVISION. */
                                           FROM APPS.MTL_ITEM_REVISIONS_B   CMREV
                                           WHERE CMREV.ORGANIZATION_ID      = IMC.ORGANIZATION_ID
                                            AND CMREV.INVENTORY_ITEM_ID     = IMC.INVENTORY_ITEM_ID
                                            AND (CMREV.IMPLEMENTATION_DATE  IS NOT NULL
                                             OR CMREV.IMPLEMENTATION_DATE   <= SYSDATE));

-- Default Distribution view with Project and Task information --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_PO_DISTRIBUTIONS_V
AS select /* FIND STANDARD PO PROJECT DISTRIBUTIONS */
      PDA.LAST_UPDATE_DATE            LAST_UPDATE_DATE
    , PDA.DESTINATION_ORGANIZATION_ID ORGANIZATION_ID
    , PO.SEGMENT1                     PO_NUMBER
    , NVL(null, 0)                    RELEASE_NUM
    , PL.LINE_NUM                     PO_LINE
    , LLA.SHIPMENT_NUM                SHIPMENT_NUM
    , LLA.QUANTITY                    SHIPMENT_QTY
    , PDA.DISTRIBUTION_NUM            DISTRIBUTION_NUM
    , PDA.QUANTITY_ORDERED            DISTRIBUTION_QTY
    , PDA.QUANTITY_DELIVERED          QUANTITY_DELIVERED 
    , PROJ.SEGMENT1                   PROJECT_NAME
    , TASK.TASK_NUMBER                TASK_NUMBER
    , PROJ.SEGMENT1 || 
       (SELECT concatenated_segment_delimiter
        FROM APPS.fnd_id_flex_structures
        WHERE id_flex_code = 'MTLL'
          AND ROWNUM = 1) || 
       TASK.TASK_NUMBER               PROJECT
    , PDA.TASK_ID                     TASK_ID
    , PDA.PROJECT_ID                  PROJECT_ID
    , PO.PO_HEADER_ID                 PO_HEADER_ID
    , PL.PO_LINE_ID                   PO_LINE_ID
    , PDA.LINE_LOCATION_ID            PO_LINE_LOCATION_ID
    , PDA.PO_DISTRIBUTION_ID          PO_DISTRIBUTION_ID
    , nvl((select CU.ACCOUNT_NUMBER
           from APPS.OE_ORDER_LINES_ALL OL, APPS.HZ_CUST_ACCOUNTS CU, APPS.OE_ORDER_HEADERS_ALL OLH
           where PDA.TASK_ID = OL.TASK_ID
             and PDA.PROJECT_ID = OL.PROJECT_ID
             and OL.END_CUSTOMER_ID = CU.CUST_ACCOUNT_ID
             and OL.HEADER_ID = OLH.HEADER_ID
             and OL.ORG_ID = OLH.ORG_ID
        ), NULL) as CUSTOMER_NUMBER    
from 
      APPS.PO_HEADERS_ALL             PO
    , APPS.PO_LINES_ALL               PL
    , APPS.PO_LINE_LOCATIONS_ALL      LLA
    , APPS.PO_DISTRIBUTIONS_ALL       PDA
    , APPS.PA_TASKS                   TASK
    , APPS.PA_PROJECTS_ALL            PROJ
where 1 = 1
  and PO.PO_HEADER_ID               = PL.PO_HEADER_ID
  and PO.ORG_ID                     = PL.ORG_ID
  and PL.PO_HEADER_ID               = LLA.PO_HEADER_ID
  and PL.PO_LINE_ID                 = LLA.PO_LINE_ID
  and PL.ORG_ID                     = LLA.ORG_ID
  and LLA.PO_HEADER_ID              = PDA.PO_HEADER_ID
  and LLA.PO_LINE_ID                = PDA.PO_LINE_ID
  and LLA.LINE_LOCATION_ID          = PDA.LINE_LOCATION_ID
  and LLA.ORG_ID                    = PDA.ORG_ID
  and PDA.PROJECT_ID                = TASK.PROJECT_ID
  and PDA.TASK_ID                   = TASK.TASK_ID
  and TASK.PROJECT_ID               = PROJ.PROJECT_ID
union all
select /* FIND BLANKET PO RELEASES PROJECT DISTRIBUTIONS */
    PDA.LAST_UPDATE_DATE              LAST_UPDATE_DATE
  , PDA.DESTINATION_ORGANIZATION_ID   ORGANIZATION_ID
  , PO.SEGMENT1                       PO_NUMBER
  , R.RELEASE_NUM                     RELEASE_NUM
  , PL.LINE_NUM                       PO_LINE
  , LLA.SHIPMENT_NUM                  SHIPMENT_NUM
  , LLA.QUANTITY                      SHIPMENT_QTY
  , PDA.DISTRIBUTION_NUM              DISTRIBUTION_NUM
  , PDA.QUANTITY_ORDERED              DISTRIBUTION_QTY
  , PDA.QUANTITY_DELIVERED            QUANTITY_DELIVERED   
  , PROJ.SEGMENT1                     PROJECT_NAME
  , TASK.TASK_NUMBER                  TASK_NUMBER
  , PROJ.SEGMENT1 ||
     (SELECT concatenated_segment_delimiter
        FROM APPS.fnd_id_flex_structures
        WHERE id_flex_code = 'MTLL'
          AND ROWNUM = 1) || 
      TASK.TASK_NUMBER                PROJECT
  , PDA.TASK_ID                       TASK_ID
  , PDA.PROJECT_ID                    PROJECT_ID
  , PO.PO_HEADER_ID                   PO_HEADER_ID
  , PL.PO_LINE_ID                     PO_LINE_ID
  , PDA.LINE_LOCATION_ID              PO_LINE_LOCATION_ID
  , PDA.PO_DISTRIBUTION_ID            PO_DISTRIBUTION_ID
  , nvl((select CU.ACCOUNT_NUMBER
         from APPS.OE_ORDER_LINES_ALL OL, APPS.HZ_CUST_ACCOUNTS CU, APPS.OE_ORDER_HEADERS_ALL OLH
         where PDA.TASK_ID = OL.TASK_ID
           and PDA.PROJECT_ID = OL.PROJECT_ID
           and OL.END_CUSTOMER_ID = CU.CUST_ACCOUNT_ID
           and OL.HEADER_ID = OLH.HEADER_ID
           and OL.ORG_ID = OLH.ORG_ID
       ), NULL) as CUSTOMER_NUMBER    
from 
    APPS.PO_HEADERS_ALL               PO
  , APPS.PO_RELEASES_ALL              R
  , APPS.PO_LINES_ALL                 PL
  , APPS.PO_LINE_LOCATIONS_ALL        LLA
  , APPS.PO_DISTRIBUTIONS_ALL         PDA
  , APPS.PA_TASKS                     TASK
  , APPS.PA_PROJECTS_ALL              PROJ
where 1 = 1
  and PO.PO_HEADER_ID               = R.PO_HEADER_ID
  and PO.ORG_ID                     = R.ORG_ID
  and PO.PO_HEADER_ID               = PL.PO_HEADER_ID
  and PO.ORG_ID                     = PL.ORG_ID
  and R.PO_RELEASE_ID               = LLA.PO_RELEASE_ID
  and R.PO_RELEASE_ID               = PDA.PO_RELEASE_ID
  and PL.PO_HEADER_ID               = LLA.PO_HEADER_ID
  and PL.PO_LINE_ID                 = LLA.PO_LINE_ID
  and PL.ORG_ID                     = LLA.ORG_ID
  and LLA.PO_HEADER_ID              = PDA.PO_HEADER_ID
  and LLA.PO_LINE_ID                = PDA.PO_LINE_ID
  and LLA.LINE_LOCATION_ID          = PDA.LINE_LOCATION_ID
  and LLA.ORG_ID                    = PDA.ORG_ID
  and PDA.PROJECT_ID                = TASK.PROJECT_ID
  and PDA.TASK_ID                   = TASK.TASK_ID
  and TASK.PROJECT_ID               = PROJ.PROJECT_ID;

-- Default PO Attachments view --
create or replace view <TIPQAWEBVIEW>.TIPQA_PO_ATTACHMENTS_V
as
  select /*GET PO HEADER ATTACHMENTS */
	  AD.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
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
	  AD.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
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
	  AD.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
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
	  PL.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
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
	  AD.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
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
	  AD.LAST_UPDATE_DATE                 LAST_UPDATE_DATE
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

-- Default PO Line Items --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_PO_LINE_ITEM_V ("LAST_UPDATE_DATE", "ORG_ID", "PO_TYPE", "PO_NUMBER", 
  "RELEASE_NUM", "PO_LINE", "SHIPMENT_NUM", "SHIPMENT_QTY", "SCHEDULE_DATE", "DATE_MRP_NEEDED", "DATE_ORG_PROMISED", 
  "PART_NUMBER", "PART_REVISION", "VENDOR_ID", "SUPPLIER", "SITE_CODE", "SUPPLIER_PART_NUMBER", "SHIP_TO_ORGANIZATION_ID", 
  "PO_LINE_STATUS", "INSP_REQUIRED", "PROCESS_DATE", "PURCHASE_TYPE", "PURCH_NOTES", "PO_HEADER_ID", "PO_LINE_ID", "LINE_LOCATION_ID") 
AS 
SELECT /* FIND STANDARD PO LINE SHIPMENTS*/
    GREATEST(PO.LAST_UPDATE_DATE, 
      L.LAST_UPDATE_DATE, 
      LL.LAST_UPDATE_DATE)            LAST_UPDATE_DATE
  , PO.ORG_ID                         ORG_ID
  , PO.TYPE_LOOKUP_CODE               PO_TYPE
  , PO.SEGMENT1                       PO_NUMBER
  , NVL(NULL, 0)                      RELEASE_NUM
  , L.LINE_NUM                        PO_LINE
  , LL.SHIPMENT_NUM                   SHIPMENT_NUM
  , LL.QUANTITY                       SHIPMENT_QTY
  , LL.PROMISED_DATE                  SCHEDULE_DATE
  , LL.NEED_BY_DATE                   DATE_MRP_NEEDED
  , LLAA.PROMISED_DATE                DATE_ORG_PROMISED
  , IM.SEGMENT1                       PART_NUMBER
  , L.ITEM_REVISION                   PART_REVISION
  , S.VENDOR_ID                       VENDOR_ID
  , S.SEGMENT1                        SUPPLIER
  , SS.VENDOR_SITE_CODE               SITE_CODE
  , L.VENDOR_PRODUCT_NUM              SUPPLIER_PART_NUMBER
  , LL.SHIP_TO_ORGANIZATION_ID        SHIP_TO_ORGANIZATION_ID
  , (CASE
      WHEN (UPPER(L.CLOSED_CODE) = 'OPEN') 
      OR (L.CLOSED_CODE IS NULL)
      THEN 'O'
      ELSE 'C'
     END
    ) AS PO_LINE_STATUS
  , DECODE(LV.LOOKUP_CODE, 0, 'F', 1, 'F', 2, 'T', 3, 'F', 'T') INSP_REQUIRED
  , PO.SUBMIT_DATE                    PROCESS_DATE
  , CASE WHEN UPPER(PO.TYPE_LOOKUP_CODE) = 'STANDARD' THEN 'O' WHEN UPPER(PO.TYPE_LOOKUP_CODE) = 'BLANKET' THEN 'S' ELSE PO.TYPE_LOOKUP_CODE END AS PURCHASE_TYPE
  , ('NOTE TO SUPPLIER: ' || CHR(13) || PO.NOTE_TO_VENDOR || CHR(13) || 'NOTE TO RECEIVER: ' || CHR(13) || LL.NOTE_TO_RECEIVER) PURCH_NOTES
  , PO.PO_HEADER_ID                   PO_HEADER_ID
  , L.PO_LINE_ID                      PO_LINE_ID
  , LL.LINE_LOCATION_ID               LINE_LOCATION_ID
FROM 
    APPS.PO_HEADERS_ALL                 PO
  , APPS.PO_LINES_ALL                   L
  , APPS.PO_LINE_LOCATIONS_ALL          LL
  , APPS.MTL_SYSTEM_ITEMS_B             IM
  , APPS.AP_SUPPLIERS                   S
  , APPS.AP_SUPPLIER_SITES_ALL          SS
  , APPS.FND_LOOKUP_VALUES              LV
  , APPS.PO_LINE_LOCATIONS_ARCHIVE_ALL  LLAA
WHERE 1 = 1
  AND PO.PO_HEADER_ID               = L.PO_HEADER_ID
  AND PO.ORG_ID                     = L.ORG_ID
  AND L.PO_HEADER_ID                = LL.PO_HEADER_ID
  AND L.PO_LINE_ID                  = LL.PO_LINE_ID
  AND L.ITEM_ID                     = IM.INVENTORY_ITEM_ID(+)
  AND LL.SHIP_TO_ORGANIZATION_ID    = IM.ORGANIZATION_ID
  AND PO.VENDOR_ID                  = S.VENDOR_ID
  AND PO.VENDOR_ID                  = SS.VENDOR_ID
  AND PO.VENDOR_SITE_ID             = SS.VENDOR_SITE_ID
  AND PO.ORG_ID                     = SS.ORG_ID
  AND LLAA.LINE_LOCATION_ID         = LL.LINE_LOCATION_ID
  AND LLAA.REVISION_NUM = (
    SELECT MIN(LLAA.REVISION_NUM)
      FROM APPS.PO_LINE_LOCATIONS_ARCHIVE_ALL  LLAA
     WHERE LLAA.LINE_LOCATION_ID    = LL.LINE_LOCATION_ID
       AND LLAA.PO_HEADER_ID        = L.PO_HEADER_ID
       AND LLAA.PO_LINE_ID          = L.PO_LINE_ID
       AND LLAA.ORG_ID              = LL.ORG_ID
    )
  AND LV.LOOKUP_CODE                = LL.RECEIVING_ROUTING_ID
  AND LV.LOOKUP_TYPE                = 'RCV_ROUTING_HEADERS'
  AND PO.TYPE_LOOKUP_CODE           = 'STANDARD'
UNION ALL
SELECT /* FIND BLANKET PO RELEASE SHIPMENTS */
    GREATEST(PO.LAST_UPDATE_DATE, 
      L.LAST_UPDATE_DATE, 
      LL.LAST_UPDATE_DATE)            LAST_UPDATE_DATE
  , PO.ORG_ID                         ORG_ID
  , PO.TYPE_LOOKUP_CODE               PO_TYPE
  , PO.SEGMENT1                       PO_NUMBER
  , R.RELEASE_NUM                     RELEASE_NUM
  , L.LINE_NUM                        PO_LINE
  , LL.SHIPMENT_NUM                   SHIPMENT_NUM
  , LL.QUANTITY                       SHIPMENT_QTY
  , LL.PROMISED_DATE                  SCHEDULE_DATE
  , LL.NEED_BY_DATE                   DATE_MRP_NEEDED
  , LLAA.PROMISED_DATE                DATE_ORG_PROMISED
  , IM.SEGMENT1                       PART_NUMBER
  , L.ITEM_REVISION                   PART_REVISION
  , S.VENDOR_ID                       VENDOR_ID
  , S.SEGMENT1                        SUPPLIER
  , SS.VENDOR_SITE_CODE               SITE_CODE
  , L.VENDOR_PRODUCT_NUM              SUPPLIER_PART_NUMBER
  , LL.SHIP_TO_ORGANIZATION_ID        SHIP_TO_ORGANIZATION_ID
  , (CASE
      WHEN (UPPER(L.CLOSED_CODE) = 'OPEN') 
      OR (L.CLOSED_CODE IS NULL)
      THEN 'O'
      ELSE 'C'
     END
    ) AS PO_LINE_STATUS
   ,DECODE(LV.LOOKUP_CODE, 0, 'F', 1, 'F', 2, 'T', 3, 'F', 'T') INSP_REQUIRED
   ,PO.SUBMIT_DATE                    PROCESS_DATE
  , CASE WHEN UPPER(PO.TYPE_LOOKUP_CODE) = 'STANDARD' THEN 'O' WHEN UPPER(PO.TYPE_LOOKUP_CODE) = 'BLANKET' THEN 'S' ELSE PO.TYPE_LOOKUP_CODE END AS PURCHASE_TYPE
  , ('NOTE TO SUPPLIER: ' || CHR(13) || PO.NOTE_TO_VENDOR || CHR(13) || 'NOTE TO RECEIVER: ' || CHR(13) || LL.NOTE_TO_RECEIVER) PURCH_NOTES
  , PO.PO_HEADER_ID                   PO_HEADER_ID
  , L.PO_LINE_ID                      PO_LINE_ID
  , LL.LINE_LOCATION_ID               LINE_LOCATION_ID
FROM 
    APPS.PO_HEADERS_ALL                 PO
  , APPS.PO_LINES_ALL                   L
  , APPS.PO_LINE_LOCATIONS_ALL          LL
  , APPS.MTL_SYSTEM_ITEMS_B             IM
  , APPS.AP_SUPPLIERS                   S
  , APPS.AP_SUPPLIER_SITES_ALL          SS
  , APPS.FND_LOOKUP_VALUES              LV
  , APPS.PO_RELEASES_ALL                R
  , APPS.PO_LINE_LOCATIONS_ARCHIVE_ALL  LLAA
WHERE 1 = 1
  AND PO.PO_HEADER_ID               = L.PO_HEADER_ID
  AND PO.ORG_ID                     = L.ORG_ID
  AND L.PO_HEADER_ID                = LL.PO_HEADER_ID
  AND L.PO_LINE_ID                  = LL.PO_LINE_ID
  AND L.ITEM_ID                     = IM.INVENTORY_ITEM_ID(+)
  AND LL.SHIP_TO_ORGANIZATION_ID    = IM.ORGANIZATION_ID
  AND PO.VENDOR_ID                  = S.VENDOR_ID
  AND PO.VENDOR_ID                  = SS.VENDOR_ID
  AND PO.VENDOR_SITE_ID             = SS.VENDOR_SITE_ID
  AND PO.ORG_ID                     = SS.ORG_ID
  AND LLAA.LINE_LOCATION_ID         = LL.LINE_LOCATION_ID
  AND LLAA.REVISION_NUM = (
    SELECT MIN(LLAA.REVISION_NUM)
      FROM APPS.PO_LINE_LOCATIONS_ARCHIVE_ALL LLAA
     WHERE LLAA.LINE_LOCATION_ID    = LL.LINE_LOCATION_ID
       AND LLAA.PO_HEADER_ID        = L.PO_HEADER_ID
       AND LLAA.PO_RELEASE_ID       = LL.PO_RELEASE_ID
       AND LLAA.PO_LINE_ID          = L.PO_LINE_ID
       AND LLAA.ORG_ID              = LL.ORG_ID
    )
  AND LV.LOOKUP_CODE                = LL.RECEIVING_ROUTING_ID
  AND PO.PO_HEADER_ID               = R.PO_HEADER_ID
  AND LL.PO_RELEASE_ID              = R.PO_RELEASE_ID
  AND PO.ORG_ID                     = R.ORG_ID
  AND LV.LOOKUP_TYPE                = 'RCV_ROUTING_HEADERS'
  AND PO.TYPE_LOOKUP_CODE           = 'BLANKET';

-- TIPWEB Default Project ID view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_PROJECT_V AS 
select
    GREATEST(PROJ.LAST_UPDATE_DATE
  , TASK.LAST_UPDATE_DATE)                LAST_UPDATE_DATE
  , PROJ.CARRYING_OUT_ORGANIZATION_ID     ORGANIZATION_ID
  , PROJ.PROJECT_ID                       PROJECT_ID
  , PROJ.SEGMENT1 ||
    (SELECT concatenated_segment_delimiter
     FROM APPS.fnd_id_flex_structures
     WHERE id_flex_code = 'MTLL'
     AND ROWNUM = 1) || 
	TASK.TASK_NUMBER                   PROJECT
  , PROJ.DESCRIPTION                      PROJECT_DESCRIPTION
  , TASK.TASK_ID                          TASK_ID
  , TASK.TASK_NUMBER                      TASK_NUMBER
  , TASK.DESCRIPTION                      TASK_NAME
  , V.K_NUMBER_DISP                       CONTRACT
  , V.PRIORITY_CODE                       PRIORITY_RATING
  , 'F'                                   USE_PROJ_MRB_APPR
  , PG.PLANNING_GROUP                     PLANNING_GROUP
from
    APPS.PA_TASKS                         TASK
  , APPS.PA_PROJECTS_ALL                  PROJ
  , APPS.PJM_PROJECT_PARAMETERS           PG
  , (SELECT DISTINCT
        OKH.PROJECT_ID
      , OKH.K_NUMBER_DISP
      , OKH.priority_code
      , OKH.LAST_UPDATE_DATE
     from
        APPS.OKE_K_HEADERS                OKH
      , APPS.OKE_K_DELIVERABLES_VL        OKDV
     where OKH.K_HEADER_ID                = OKDV.K_HEADER_ID(+)) V
where 1 = 1
  and PROJ.PROJECT_ID                     = TASK.PROJECT_ID
  and PROJ.PROJECT_ID = V.PROJECT_ID(+)
  AND PROJ.CARRYING_OUT_ORGANIZATION_ID   = PG.ORGANIZATION_ID(+)
  AND PROJ.PROJECT_ID                     = PG.PROJECT_ID(+);

-- Default quality clause view --
CREATE OR REPLACE VIEW <TIPQAWEBVIEW>.TIPQA_QUALITY_CLAUSE_V
	(LAST_UPDATE_DATE, CLAUSE_CODE, CLAUSE_DESC, DATATYPE, ATTACHMENT_TITLE, 
	 ATTACHMENT_CATEGORY, SHORT_TEXT, LONG_TEXT, ATTACHMENT_FILE_NAME, FILE_ATTACHMENT, 
	 DOCUMENT_ID, TITLE, USAGE_TYPE, USAGE_TYPE_DESCRIPTION, START_DATE_ACTIVE,
	 END_DATE_ACTIVE, ORGANIZATION_ID
	)
AS 
SELECT DOC.LAST_UPDATE_DATE as LAST_UPDATE_DATE,
	DOC.MEDIA_ID as CLAUSE_CODE,
	DOC.DESCRIPTION as CLAUSE_DESC,
	DOC.DATATYPE_NAME as DATATYPE,
	(case 
	  when trim(DOC.TITLE) is null then
	    trim(DOC.DESCRIPTION) 
	  else 
	    DOC.TITLE||'-'||DOC.DESCRIPTION end
	) as ATTACHMENT_TITLE,
	DOC.CATEGORY_DESCRIPTION as ATTACHMENT_CATEGORY,
	SDOC.SHORT_TEXT as SHORT_TEXT,
	LDOC.LONG_TEXT as LONG_TEXT,
	DOC.FILE_NAME as ATTACHMENT_FILE_NAME,
	LOBS.FILE_DATA as FILE_ATTACHMENT,
	DOC.DOCUMENT_ID as DOCUMENT_ID,
	DOC.TITLE as TITLE,
	DOC.USAGE_TYPE as USAGE_TYPE,
	DOC.USAGE_TYPE_DESCR as USAGE_TYPE_DESCR,
	DOC.START_DATE_ACTIVE as START_DATE_ACTIVE,
	DOC.END_DATE_ACTIVE as END_DATE_ACTIVE,
	DOC.SECURITY_ID as ORGANIZATION_ID
FROM APPS.FND_DOCUMENTS_VL DOC, APPS.FND_DOCUMENTS_SHORT_TEXT SDOC,
	APPS.FND_DOCUMENTS_LONG_TEXT LDOC, APPS.FND_LOBS LOBS
WHERE DOC.MEDIA_ID = SDOC.MEDIA_ID(+) 
	AND DOC.MEDIA_ID = LDOC.MEDIA_ID(+) 
	AND DOC.MEDIA_ID = LOBS.FILE_ID(+) 
	AND DOC.USAGE_TYPE IN ('S','T','O')
	AND DOC.DATATYPE_NAME IN ('Short Text', 'Long Text', 'File');

-- Default Internal Receiver Sales Order view --
create or replace view <TIPQAWEBVIEW>.TIPQA_INTERNAL_RECEIVER_V 
as
select RCV.LAST_UPDATE_DATE LAST_UPDATE_DATE,
  RH.RECEIPT_NUM RECEIPT_NUM,
  RH.RECEIPT_NUM || '-' || RL.LINE_NUM RECEIVER_NUM,
  OHA.ORDER_NUMBER ORDER_NUMBER,
  PRLA.LINE_NUM ORDER_LINE,
  PRHA.SEGMENT1 REQUISITION_NUM,
  RCV.QUANTITY LOT_QTY,
  RCV.TRANSACTION_ID HOST_ORDER_NUMBER,
  RCV.PARENT_TRANSACTION_ID PARENT_TRANSACTION_ID,
  RCV.TRANSACTION_DATE DATE_REC,
  RCV.TRANSACTION_TYPE TRANSACTION_TYPE,
  RCV.ORGANIZATION_ID ORGANIZATION_ID,
  RCV.INSPECTION_STATUS_CODE INSPECTION_STATUS_CODE,
  RH.SHIP_TO_LOCATION_ID HEADER_SHIP_TO_LOCATION_ID,
  RL.DELIVER_TO_LOCATION_ID LINE_SHIP_TO_LOCATION_ID,
  IM.BUYER_ID PART_BUYER,
  RL.ITEM_ID ITEM_ID,
  RL.CATEGORY_ID CATEGORY_ID,
  UPPER(IM.SEGMENT1) PART_NUMBER,
  PRLA.ITEM_REVISION PART_REVISION,
  DECODE(LV.LOOKUP_CODE, 0, 'F', 1, 'F', 2, 'T', 3, 'F', 'T') INSP_REQUIRED,
  RL.SHIPMENT_UNIT_PRICE PURCH_PRICE,
  PRLA.SOURCE_ORGANIZATION_ID SUPPLIER,
  'N/A' SITE_CODE,
  HR.LOCATION_CODE LOCATION_CODE,
  OHA.HEADER_ID SO_HEADER_ID,
  PRHA.REQUISITION_HEADER_ID REQUISITION_HEADER_ID,
  PRLA.REQUISITION_LINE_ID REQUISITION_LINE_ID,
  RCV.REQ_DISTRIBUTION_ID REQ_DISTRIBUTION_ID,
  NULL LOT_NUMBER
from APPS.RCV_TRANSACTIONS         RCV,
  APPS.RCV_SHIPMENT_HEADERS        RH,
  APPS.RCV_SHIPMENT_LINES          RL,
  APPS.OE_ORDER_HEADERS_ALL        OHA,
  APPS.PO_REQUISITION_HEADERS_ALL  PRHA,
  APPS.PO_REQUISITION_LINES_ALL    PRLA,
  APPS.MTL_SYSTEM_ITEMS_B          IM,
  APPS.FND_LOOKUP_VALUES           LV,
  APPS.MTL_PARAMETERS              P,
  APPS.HR_LOCATIONS_ALL            HR
where 1 = 1
  and RCV.SHIPMENT_HEADER_ID = RH.SHIPMENT_HEADER_ID
  and RH.SHIPMENT_HEADER_ID = RL.SHIPMENT_HEADER_ID
  and RCV.SHIPMENT_LINE_ID = RL.SHIPMENT_LINE_ID
  and PRHA.REQUISITION_HEADER_ID = PRLA.REQUISITION_HEADER_ID
  and PRHA.REQUISITION_HEADER_ID = OHA.SOURCE_DOCUMENT_ID
  and RL.REQUISITION_LINE_ID = PRLA.REQUISITION_LINE_ID
  and PRLA.DELIVER_TO_LOCATION_ID = HR.LOCATION_ID
  and IM.INVENTORY_ITEM_ID = RL.ITEM_ID
  and IM.ORGANIZATION_ID = RL.TO_ORGANIZATION_ID
  and P.ORGANIZATION_ID = RCV.ORGANIZATION_ID
  and LV.LOOKUP_CODE = RL.ROUTING_HEADER_ID
  and LV.LOOKUP_TYPE = 'RCV_ROUTING_HEADERS'
  and RCV.TRANSACTION_TYPE in ('RECEIVE', 'CORRECT', 'TRANSFER')
  and RCV.INSPECTION_STATUS_CODE = 'NOT INSPECTED';

-- Default view to bring in Internal Receiver serial and lot numbers --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_INTERNAL_RCVR_TRANSACT_V
AS SELECT
  RSH.RECEIPT_NUM,
  RCV.TRANSACTION_TYPE,
  RSL.TO_ORGANIZATION_ID as ORGANIZATION_ID, 
  RCV.TRANSACTION_ID as HOST_ORDER_NUMBER,
  GREATEST(RCV.LAST_UPDATE_DATE, RSL.LAST_UPDATE_DATE, RSH.LAST_UPDATE_DATE, MUT.LAST_UPDATE_DATE) as LAST_UPDATE_DATE,
  RSL.SHIPMENT_LINE_ID,
  MTLN.LOT_NUMBER as LOT_NUM,
  MUT.SERIAL_NUMBER as SERIAL_NUM,
  RSL.VENDOR_LOT_NUM,
  MLN.EXPIRATION_DATE as EXPIRATION_DATE
FROM 
  APPS.MTL_MATERIAL_TRANSACTIONS    MMT,
  APPS.MTL_TRANSACTION_LOT_NUMBERS  MTLN,
  APPS.MTL_UNIT_TRANSACTIONS        MUT,
  APPS.RCV_SHIPMENT_LINES           RSL,
  APPS.RCV_TRANSACTIONS             RCV,
  APPS.RCV_SHIPMENT_HEADERS         RSH,
  APPS.MTL_LOT_NUMBERS              MLN
WHERE
  MMT.TRANSACTION_ID         = MTLN.TRANSACTION_ID
  AND MUT.TRANSACTION_ID     = MTLN.SERIAL_TRANSACTION_ID(+)
  AND MMT.TRANSACTION_ID     = RSL.MMT_TRANSACTION_ID
  AND RCV.SHIPMENT_HEADER_ID = RSL.SHIPMENT_HEADER_ID
  AND RCV.SHIPMENT_LINE_ID   = RSL.SHIPMENT_LINE_ID  
  AND RSH.SHIPMENT_HEADER_ID = RSL.SHIPMENT_HEADER_ID
  AND RCV.TRANSACTION_TYPE   = 'RECEIVE'
  AND MLN.LOT_NUMBER         = MTLN.LOT_NUMBER;


-- Default Receiver view. (Receiver Number with PO Release) --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_RECEIVER_V ("LAST_UPDATE_DATE", 
  "RECEIPT_NUM", "RECEIVER_NUM", "ORDER_NUMBER", "ORDER_LINE", "SHIPMENT_NUM", 
  "RELEASE_NUM", "LOT_QTY", "HOST_ORDER_NUMBER", "PARENT_TRANSACTION_ID", 
  "DATE_REC", "TRANSACTION_TYPE", "ORGANIZATION_ID", "INSPECTION_STATUS_CODE", 
  "HEADER_SHIP_TO_LOCATION_ID", "LINE_SHIP_TO_LOCATION_ID", "PART_BUYER", 
  "ITEM_ID", "CATEGORY_ID", "PART_NUMBER", "PART_REVISION", "LOT_NUMBER", "INSP_REQUIRED", 
  "PURCH_PRICE", "SUPPLIER", "SITE_CODE", "WAREHOUSE", "PO_HEADER_ID", "PO_LINE_ID", 
  "PO_LINE_LOCATION_ID", "WORK_ORDER", "STEP_ORDER", "STEP_ORDER_DESC") 
AS 
select 
    RCV.LAST_UPDATE_DATE                  LAST_UPDATE_DATE
  , RH.RECEIPT_NUM                        RECEIPT_NUM
  , RH.RECEIPT_NUM || '-' ||              RL.LINE_NUM RECEIVER_NUM
  , PO.SEGMENT1                           ORDER_NUMBER
  , PL.LINE_NUM                           ORDER_LINE
  , LLA.SHIPMENT_NUM                      SHIPMENT_NUM
  , NVL(R.RELEASE_NUM, 0)                 RELEASE_NUM
  , RCV.QUANTITY                          LOT_QTY
  , RCV.TRANSACTION_ID                    HOST_ORDER_NUMBER
  , RCV.PARENT_TRANSACTION_ID             PARENT_TRANSACTION_ID
  , RCV.TRANSACTION_DATE                  DATE_REC
  , RCV.TRANSACTION_TYPE                  TRANSACTION_TYPE
  , RCV.ORGANIZATION_ID                   ORGANIZATION_ID
  , RCV.INSPECTION_STATUS_CODE            INSPECTION_STATUS_CODE
  , PO.SHIP_TO_LOCATION_ID                HEADER_SHIP_TO_LOCATION_ID
  , LLA.SHIP_TO_LOCATION_ID               LINE_SHIP_TO_LOCATION_ID
  , IM.BUYER_ID                           PART_BUYER
  , RL.ITEM_ID                            ITEM_ID
  , RL.CATEGORY_ID                        CATEGORY_ID
  , UPPER(IM.SEGMENT1)                    PART_NUMBER
  , RL.ITEM_REVISION                      PART_REVISION
  , RCV.VENDOR_LOT_NUM                    LOT_NUMBER
  , DECODE(LV.LOOKUP_CODE, 0, 'F', 1, 'F', 2, 'T', 3, 'F', 'T') INSP_REQUIRED
  , PL.UNIT_PRICE                         PURCH_PRICE
  , S.SEGMENT1                            SUPPLIER
  , SS.VENDOR_SITE_CODE                   SITE_CODE
  , P.ORGANIZATION_CODE                   WAREHOUSE
  , RL.PO_HEADER_ID                       PO_HEADER_ID
  , RL.PO_LINE_ID                         PO_LINE_ID
  , RL.PO_LINE_LOCATION_ID                PO_LINE_LOCATION_ID
  , WO.WIP_ENTITY_NAME                    WORK_ORDER
  , RCV.WIP_OPERATION_SEQ_NUM             STEP_ORDER
  , (SELECT DESCRIPTION
       FROM APPS.WIP_OPERATIONS WOP
       WHERE WOP.WIP_ENTITY_ID    = RCV.WIP_ENTITY_ID
        AND WOP.OPERATION_SEQ_NUM = RCV.WIP_OPERATION_SEQ_NUM
       AND WOP.ORGANIZATION_ID    = RCV.ORGANIZATION_ID
    )                                     STEP_ORDER_DESC
from
    APPS.RCV_TRANSACTIONS                 RCV
  , APPS.RCV_SHIPMENT_HEADERS             RH
  , APPS.RCV_SHIPMENT_LINES               RL
  , APPS.PO_HEADERS_ALL                   PO
  , APPS.PO_RELEASES_ALL                  R
  , APPS.PO_LINES_ALL                     PL
  , APPS.PO_LINE_LOCATIONS_ALL            LLA
  , APPS.MTL_SYSTEM_ITEMS_B               IM
  , APPS.FND_LOOKUP_VALUES                LV
  , APPS.AP_SUPPLIERS                     S
  , APPS.AP_SUPPLIER_SITES_ALL            SS
  , APPS.MTL_PARAMETERS                   P
  , APPS.WIP_ENTITIES                     WO
where 1=1
  and RCV.SHIPMENT_HEADER_ID          = RH.SHIPMENT_HEADER_ID
  and RH.SHIPMENT_HEADER_ID           = RL.SHIPMENT_HEADER_ID
  and RCV.SHIPMENT_LINE_ID            = RL.SHIPMENT_LINE_ID
  and PO.PO_HEADER_ID                 = RCV.PO_HEADER_ID
  and PO.PO_HEADER_ID                 = PL.PO_HEADER_ID
  and RCV.PO_RELEASE_ID               = R.PO_RELEASE_ID(+)
  and PO.ORG_ID                       = PL.ORG_ID
  and PL.PO_HEADER_ID                 = LLA.PO_HEADER_ID
  and PL.PO_LINE_ID                   = LLA.PO_LINE_ID
  and PL.PO_LINE_ID                   = RL.PO_LINE_ID
  and LLA.LINE_LOCATION_ID            = RL.PO_LINE_LOCATION_ID
  and (IM.INVENTORY_ITEM_ID(+)        = RL.ITEM_ID
  and IM.ORGANIZATION_ID(+)           = RL.TO_ORGANIZATION_ID)
  and RH.VENDOR_ID                    = S.VENDOR_ID
  and PO.VENDOR_SITE_ID               = SS.VENDOR_SITE_ID
  and P.ORGANIZATION_ID               = RCV.ORGANIZATION_ID
  and LV.LOOKUP_CODE                  = RL.ROUTING_HEADER_ID
  and RCV.WIP_ENTITY_ID               = WO.WIP_ENTITY_ID (+)
  and RCV.ORGANIZATION_ID             = WO.ORGANIZATION_ID (+) 
  and LV.LOOKUP_TYPE                  = 'RCV_ROUTING_HEADERS'
  and ((RCV.TRANSACTION_TYPE in ('RECEIVE', 'CORRECT', 'TRANSFER', 'RETURN TO RECEIVING')
         and RCV.INSPECTION_STATUS_CODE = 'NOT INSPECTED')
       or (RCV.TRANSACTION_TYPE = 'RETURN TO RECEIVING'
         and RCV.INSPECTION_STATUS_CODE in ('ACCEPTED', 'REJECTED')));

-- TIPWEB Default Receiver Project view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_RI_PROJECT_V
AS 
SELECT 
  DIST.PROJECT_ID, 
  RCV.ORGANIZATION_ID,
  RCV.PO_DISTRIBUTION_ID,
  RCV.TRANSACTION_ID,
  nvl((select CU.ACCOUNT_NUMBER
    FROM APPS.OE_ORDER_LINES_ALL OL, APPS.HZ_CUST_ACCOUNTS CU, APPS.OE_ORDER_HEADERS_ALL OLH
    where DIST.TASK_ID = OL.TASK_ID
    and DIST.PROJECT_ID = OL.PROJECT_ID
    AND OL.END_CUSTOMER_ID = CU.CUST_ACCOUNT_ID
    AND OL.HEADER_ID = OLH.HEADER_ID
    AND OL.ORG_ID = OLH.ORG_ID
    ), NULL) as CUSTOMER_NUMBER,
  DIST.TASK_ID
FROM APPS.RCV_TRANSACTIONS RCV,
  APPS.PO_DISTRIBUTIONS_ALL DIST
WHERE RCV.PO_HEADER_ID = DIST.PO_HEADER_ID
  AND RCV.PO_LINE_ID = DIST.PO_LINE_ID
  AND RCV.PO_LINE_LOCATION_ID = DIST.LINE_LOCATION_ID
  AND DIST.PROJECT_ID is not null;

-- Default Receiver Transactions view --
create or replace view <TIPQAWEBVIEW>.TIPQA_RECEIVER_TRANSACT_V
as
select SER.LAST_UPDATE_DATE LAST_UPDATE_DATE,
  RSH.RECEIPT_NUM RECEIPT_NUM,
  RCV.ORGANIZATION_ID ORGANIZATION_ID,
  RCV.TRANSACTION_ID HOST_ORDER_NUMBER,
  SER.LOT_NUM LOT_NUM,
  SER.SERIAL_NUM SERIAL_NUM,
  SER.VENDOR_LOT_NUM VENDOR_LOT_NUM,
  SER.VENDOR_SERIAL_NUM VENDOR_SERIAL_NUM
from APPS.RCV_SERIAL_TRANSACTIONS SER,
  APPS.RCV_TRANSACTIONS RCV,
  APPS.RCV_SHIPMENT_HEADERS RSH
where SER.SHIPMENT_LINE_ID = RCV.SHIPMENT_LINE_ID
  and RCV.TRANSACTION_ID = SER.TRANSACTION_ID
  and RCV.SHIPMENT_HEADER_ID = RSH.SHIPMENT_HEADER_ID
  and RCV.TRANSACTION_TYPE = 'RECEIVE';

-- Default Repair Order view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_REPAIR_ORDER_V
AS
SELECT
    GREATEST(R.LAST_UPDATE_DATE, 
    E.LAST_UPDATE_DATE)         LAST_UPDATE_DATE
  , R.REPAIR_NUMBER             REPAIR_NUMBER
  , INC.ORG_ID                  ORG_ID
  , J.WIP_ENTITY_ID             WIP_ENTITY_ID
  , E.WIP_ENTITY_NAME           WORK_ORDER
  , INC.INV_ORGANIZATION_ID     INV_ORGANIZATION_ID
  , UPPER(ITEM.SEGMENT1)        PART_NUMBER
  , R.ITEM_REVISION             PART_REVISION
  , R.SERIAL_NUMBER             SERIAL_NUMBER
  , R.PROBLEM_DESCRIPTION       PROBLEM_DESCRIPTION
  , CU.ACCOUNT_NUMBER           CUSTOMER_NUMBER
  , INC.INCIDENT_NUMBER         SERVICE_REQUEST_NUMBER
  , IT.NAME                     REQUEST_TYPE
  , R.CREATION_DATE             DATE_CREATED
  , R.DATE_CLOSED               DATE_CLOSED
  , R.RESOLVE_BY_DATE           RESOLVE_BY_DATE
  , R.PROMISE_DATE              PROMISE_DATE
  , R.QUANTITY                  QUANTITY
  , R.UNIT_OF_MEASURE           UNIT_OF_MEASURE
  , R.QUANTITY_RCVD             QUANTITY_RCVD
  , R.QUANTITY_SHIPPED          QUANTITY_SHIPPED
  , R.QUANTITY_IN_WIP           QUANTITY_IN_WIP
FROM 
    APPS.CSD_REPAIRS            R
  , APPS.CS_INCIDENTS_ALL_B     INC
  , APPS.CS_INCIDENT_TYPES_TL   IT 
  , APPS.HZ_CUST_ACCOUNTS       CU
  , APPS.MTL_SYSTEM_ITEMS_B     ITEM
  , APPS.CSD_REPAIR_JOB_XREF    J
  , APPS.WIP_ENTITIES           E  
WHERE 1 = 1 
  AND R.INCIDENT_ID           = INC.INCIDENT_ID
  AND ITEM.INVENTORY_ITEM_ID  = R.INVENTORY_ITEM_ID
  AND ITEM.ORGANIZATION_ID    = INC.ORG_ID
  AND R.REPAIR_LINE_ID        = J.REPAIR_LINE_ID(+)
  AND J.WIP_ENTITY_ID         = E.WIP_ENTITY_ID(+)
  AND INC.ACCOUNT_ID          = CU.CUST_ACCOUNT_ID(+)
  AND INC.INCIDENT_TYPE_ID    = IT.INCIDENT_TYPE_ID(+)
  AND E.LAST_UPDATE_DATE      IS NOT NULL;

-- Default Operation view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_OPERATION_V 
AS SELECT 
   GREATEST(BSO.LAST_UPDATE_DATE,
   BD.LAST_UPDATE_DATE)           LAST_UPDATE_DATE
 , BSO.ORGANIZATION_ID            ORGANIZATION_ID
 , BSO.OPERATION_CODE             OPERATION_CODE   
 , BSO.OPERATION_DESCRIPTION      OPERATION_DESC
 , BD.DEPARTMENT_CODE             DEPARTMENT_CODE
 , BSO.DEPARTMENT_ID              DEPARTMENT_ID
 , BSO.STANDARD_OPERATION_ID      STANDARD_OPERATION_ID
FROM 
   APPS.BOM_STANDARD_OPERATIONS   BSO
 , APPS.BOM_DEPARTMENTS           BD
WHERE 1 = 1
  AND BSO.DEPARTMENT_ID         = BD.DEPARTMENT_ID;

-- TIPWEB Default Routing view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_ROUTING_V
AS
SELECT 
     GREATEST(R.LAST_UPDATE_DATE,
      OP.LAST_UPDATE_DATE,
      AMREV.EFFECTIVITY_DATE)             LAST_UPDATE_DATE
    , 'A'                                 TRANS_TYPE
    , 'OPER'                              TYPE_RECORD
    , R.ORGANIZATION_ID                   ORGANIZATION_ID
    , IM.SEGMENT1                         ROUTE_CODE
    , IM.DESCRIPTION                      ROUTE_DESCRIPTION
    , AMREV.PROCESS_REVISION              ROUTE_REVISION
    , OP.OPERATION_SEQ_NUM                STEP_ORDER
    , DECODE(SOP.OPERATION_CODE,NULL,'N/A',SOP.OPERATION_CODE) OPERATION_CODE
    , OP.OPERATION_DESCRIPTION            STEP_ORDER_DESCRIPTION 
    , BD.DEPARTMENT_CODE                  DEPT_CODE
    , R.ROUTING_SEQUENCE_ID               ROUTING_SEQUENCE_ID
    , R.ASSEMBLY_ITEM_ID                  ASSEMBLY_ITEM_ID
    , R.ALTERNATE_ROUTING_DESIGNATOR      ROUTING_DESIGNATOR
FROM
      APPS.BOM_OPERATIONAL_ROUTINGS       R
    , APPS.BOM_OPERATION_SEQUENCES        OP
    , APPS.BOM_STANDARD_OPERATIONS        SOP
    , APPS.BOM_DEPARTMENTS                BD 
    , APPS.MTL_SYSTEM_ITEMS_B             IM
    , APPS.MTL_RTG_ITEM_REVISIONS         AMREV
WHERE 1 = 1
  AND R.ROUTING_SEQUENCE_ID               = OP.ROUTING_SEQUENCE_ID
  AND OP.STANDARD_OPERATION_ID            = SOP.STANDARD_OPERATION_ID(+)
  AND R.ORGANIZATION_ID                   = IM.ORGANIZATION_ID
  AND R.ASSEMBLY_ITEM_ID                  = IM.INVENTORY_ITEM_ID
  AND OP.DEPARTMENT_ID                    = BD.DEPARTMENT_ID
  AND AMREV.ORGANIZATION_ID               = IM.ORGANIZATION_ID
  AND AMREV.INVENTORY_ITEM_ID             = IM.INVENTORY_ITEM_ID
  AND AMREV.EFFECTIVITY_DATE              <= SYSDATE
  AND ( OP.EFFECTIVITY_DATE   <=
    (SELECT MIN(EFFECTIVITY_DATE)
    FROM INV.MTL_RTG_ITEM_REVISIONS
    WHERE INVENTORY_ITEM_ID = IM.INVENTORY_ITEM_ID
    AND ORGANIZATION_ID     = IM.ORGANIZATION_ID
    AND EFFECTIVITY_DATE    > AMREV.EFFECTIVITY_DATE
    )
  OR AMREV.PROCESS_REVISION =
    (SELECT MAX(PROCESS_REVISION)
    FROM INV.MTL_RTG_ITEM_REVISIONS
    WHERE INVENTORY_ITEM_ID = IM.INVENTORY_ITEM_ID
    AND ORGANIZATION_ID     = IM.ORGANIZATION_ID
    ))
  AND (OP.DISABLE_DATE       IS NULL
  OR (OP.DISABLE_DATE        >= AMREV.EFFECTIVITY_DATE
  AND AMREV.PROCESS_REVISION <>
    (SELECT MAX(PROCESS_REVISION)
    FROM INV.MTL_RTG_ITEM_REVISIONS
    WHERE INVENTORY_ITEM_ID = IM.INVENTORY_ITEM_ID
    AND ORGANIZATION_ID     = IM.ORGANIZATION_ID
    ) ))
  AND (AMREV.IMPLEMENTATION_DATE IS NOT NULL OR AMREV.IMPLEMENTATION_DATE   <= SYSDATE);

-- TIPWEB Default Work Order view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_WORK_ORDER_V AS 
SELECT
    GREATEST(D.LAST_UPDATE_DATE,
      E.LAST_UPDATE_DATE)         LAST_UPDATE_DATE
  , E.ORGANIZATION_ID             ORGANIZATION_ID
  , D.WIP_ENTITY_ID               WIP_ENTITY_ID
  , E.WIP_ENTITY_NAME             WORK_ORDER
  , D.PRIMARY_ITEM_ID             PRIMARY_ITEM_ID
  , D.START_QUANTITY              ORDER_QTY
  , D.SCHEDULED_START_DATE        JOB_DATE
  , D.SCHEDULED_COMPLETION_DATE   SCH_COMPLETE_DATE
  , D.DATE_RELEASED               DATE_RELEASED
  , D.PROJECT_ID                  PROJECT_ID
  , D.TASK_ID                     TASK_ID
  , UPPER(I.SEGMENT1)             PART_NUMBER
  , I.PLANNER_CODE                PLANNER
  , D.BOM_REVISION                PART_REVISION
  , D.JOB_TYPE                    WORK_ORDER_TYPE
  , DECODE(D.STATUS_TYPE, 
      3, 'REL', 'CLS')            WO_STATUS
  , D.CLASS_CODE                  ACCT_CLASS_CODE
  , IP.ORGANIZATION_CODE          WAREHOUSE
  , PG.PLANNING_GROUP             PLANNING_GROUP
  , D.COMPLETION_SUBINVENTORY     COMPLETION_SUBINVENTORY
  , D.ROUTING_REVISION
  , D.ALTERNATE_ROUTING_DESIGNATOR
  , D.LOT_NUMBER
  , D.PRIORITY                    WO_PRIORITY
FROM
    APPS.WIP_ENTITIES             E
  , APPS.WIP_DISCRETE_JOBS        D
  , APPS.MTL_SYSTEM_ITEMS_B       I
  , APPS.MTL_PARAMETERS           IP
  , APPS.PJM_PROJECT_PARAMETERS   PG
WHERE 1 = 1
  AND E.WIP_ENTITY_ID           = D.WIP_ENTITY_ID
  AND E.ORGANIZATION_ID         = D.ORGANIZATION_ID
  AND I.INVENTORY_ITEM_ID       = D.PRIMARY_ITEM_ID
  AND I.ORGANIZATION_ID         = D.ORGANIZATION_ID
  AND D.ORGANIZATION_ID         = IP.ORGANIZATION_ID
  AND D.ORGANIZATION_ID         = PG.ORGANIZATION_ID(+)
  AND D.PROJECT_ID              = PG.PROJECT_ID(+)
  AND D.DATE_RELEASED             IS NOT NULL;

-- TIPWEB Default Work Order Pick Lists view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_WO_PICK_LIST_V AS 
  SELECT /* ISSUED LOT OR SERIAL NUMBER */
        (CASE
            WHEN LOT.LAST_UPDATE_DATE IS NULL THEN
              SN.LAST_UPDATE_DATE
            ELSE
              LOT.LAST_UPDATE_DATE
        END) AS                         LAST_UPDATE_DATE
      , E.WIP_ENTITY_NAME               WORK_ORDER
      , E.WIP_ENTITY_ID                 WIP_ENTITY_ID
      , E.ORGANIZATION_ID               ORGANIZATION_ID
      , MT.INVENTORY_ITEM_ID            INVENTORY_ITEM_ID
      , MT.TRANSACTION_ID               TRANSACTION_ID
      , MT.LOCATOR_ID
      , MT.PROJECT_ID
      , MT.TASK_ID
      , PG.PLANNING_GROUP
      , UPPER(IM.SEGMENT1)              COMPONENT_PART_NUMBER
      , IM.DESCRIPTION                  COMPONENT_DESC
      , MT.REVISION                     COMPONENT_REVISION
      , MT.OPERATION_SEQ_NUM            OPERATION_SEQ_NUM
      , WRO.REQUIRED_QUANTITY           QTY_REQUIRED
      , ABS(MT.TRANSACTION_QUANTITY)    QTY_ISSUED
      , MT.TRANSACTION_QUANTITY         TRANSACTION_QUANTITY
      , T.TRANSACTION_TYPE_NAME         WIP_TRANS_TYPE
      , LOT.LOT_NUMBER                  LOT_NUMBER
      , SN.SERIAL_NUMBER                SERIAL_NUMBER
      , NVL(WRO.COMPONENT_SEQUENCE_ID,
          WRO.INVENTORY_ITEM_ID)        LL_BOM_CONFIG_ID
  FROM
        APPS.MTL_MATERIAL_TRANSACTIONS   MT
      , APPS.MTL_TRANSACTION_LOT_NUMBERS LOT
      , APPS.MTL_UNIT_TRANSACTIONS       SN
      , APPS.WIP_ENTITIES                E
      , APPS.MTL_SYSTEM_ITEMS_B          IM
      , APPS.MTL_TRANSACTION_TYPES       T
      , APPS.WIP_REQUIREMENT_OPERATIONS  WRO
      , APPS.PJM_PROJECT_PARAMETERS      PG
  WHERE 1 = 1
    AND MT.TRANSACTION_SOURCE_ID      = E.WIP_ENTITY_ID
    AND MT.ORGANIZATION_ID            = E.ORGANIZATION_ID
    AND MT.TRANSACTION_ID             = LOT.TRANSACTION_ID
    AND MT.ORGANIZATION_ID            = LOT.ORGANIZATION_ID
    AND MT.INVENTORY_ITEM_ID          = IM.INVENTORY_ITEM_ID
    AND MT.ORGANIZATION_ID            = IM.ORGANIZATION_ID
    AND T.TRANSACTION_TYPE_ID         = MT.TRANSACTION_TYPE_ID
    AND LOT.TRANSACTION_SOURCE_ID     = MT.TRANSACTION_SOURCE_ID
    AND LOT.INVENTORY_ITEM_ID         = MT.INVENTORY_ITEM_ID
    AND LOT.SERIAL_TRANSACTION_ID     = SN.TRANSACTION_ID(+)
    AND MT.TRANSACTION_SOURCE_ID      = WRO.WIP_ENTITY_ID(+)
    AND MT.INVENTORY_ITEM_ID          = WRO.INVENTORY_ITEM_ID(+)
    AND MT.OPERATION_SEQ_NUM          = WRO.OPERATION_SEQ_NUM(+)
    AND MT.ORGANIZATION_ID            = PG.ORGANIZATION_ID(+)
    AND MT.PROJECT_ID                 = PG.PROJECT_ID(+)
    AND T.TRANSACTION_TYPE_ID         IN ('35','38')
UNION ALL
  SELECT /* ISSUED SERIAL NUMBER */
        SN.LAST_UPDATE_DATE             LAST_UPDATE_DATE
      , E.WIP_ENTITY_NAME               WORK_ORDER
      , E.WIP_ENTITY_ID                 WIP_ENTITY_ID
      , E.ORGANIZATION_ID               ORGANIZATION_ID
      , MT.INVENTORY_ITEM_ID            INVENTORY_ITEM_ID
      , MT.TRANSACTION_ID               TRANSACTION_ID
      , MT.LOCATOR_ID
      , MT.PROJECT_ID
      , MT.TASK_ID
      , PG.PLANNING_GROUP
      , UPPER(IM.SEGMENT1)              COMPONENT_PART_NUMBER
      , IM.DESCRIPTION                  COMPONENT_DESC
      , MT.REVISION                     COMPONENT_REVISION
      , MT.OPERATION_SEQ_NUM            OPERATION_SEQ_NUM
      , WRO.REQUIRED_QUANTITY           QTY_REQUIRED
      , ABS(MT.TRANSACTION_QUANTITY)    QTY_ISSUED
      , MT.TRANSACTION_QUANTITY         TRANSACTION_QUANTITY
      , T.TRANSACTION_TYPE_NAME         WIP_TRANS_TYPE
      , NULL                            LOT_NUMBER
      , SN.SERIAL_NUMBER                SERIAL_NUMBER
      , NVL(WRO.COMPONENT_SEQUENCE_ID,
          WRO.INVENTORY_ITEM_ID)        LL_BOM_CONFIG_ID
  FROM
        APPS.MTL_MATERIAL_TRANSACTIONS  MT
      , APPS.MTL_UNIT_TRANSACTIONS      SN
      , APPS.WIP_ENTITIES               E
      , APPS.MTL_SYSTEM_ITEMS_B         IM
      , APPS.MTL_TRANSACTION_TYPES      T
      , APPS.WIP_REQUIREMENT_OPERATIONS WRO
      , APPS.PJM_PROJECT_PARAMETERS     PG
  WHERE 1 = 1
    AND MT.TRANSACTION_SOURCE_ID      = E.WIP_ENTITY_ID
    AND MT.ORGANIZATION_ID            = E.ORGANIZATION_ID
    AND MT.TRANSACTION_ID             = SN.TRANSACTION_ID
    AND MT.ORGANIZATION_ID            = SN.ORGANIZATION_ID
    AND MT.INVENTORY_ITEM_ID          = IM.INVENTORY_ITEM_ID
    AND MT.ORGANIZATION_ID            = IM.ORGANIZATION_ID
    AND T.TRANSACTION_TYPE_ID         = MT.TRANSACTION_TYPE_ID
    AND MT.TRANSACTION_SOURCE_ID      = WRO.WIP_ENTITY_ID(+)
    AND MT.INVENTORY_ITEM_ID          = WRO.INVENTORY_ITEM_ID(+)
    AND MT.OPERATION_SEQ_NUM          = WRO.OPERATION_SEQ_NUM(+)
    AND MT.ORGANIZATION_ID            = PG.ORGANIZATION_ID(+)
    AND MT.PROJECT_ID                 = PG.PROJECT_ID(+)
    AND T.TRANSACTION_TYPE_ID         IN ('35','38');

-- Default WO Routing view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_WO_ROUTING_V 
AS 
SELECT
      GREATEST(WO.LAST_UPDATE_DATE           
      ,  D.LAST_UPDATE_DATE)          LAST_UPDATE_DATE
    , 'A'                           TRANS_TYPE
    , E.ORGANIZATION_ID             ORGANIZATION_ID
    , WO.WIP_ENTITY_ID              WIP_ENTITY_ID
    , UPPER(IM.SEGMENT1)            ROUTE_CODE    
    , E.WIP_ENTITY_NAME             WORK_ORDER
    , WO.OPERATION_SEQ_NUM          STEP_ORDER
    , WO.DESCRIPTION                STEP_ORDER_DESC
    , DECODE(BSO.OPERATION_CODE,NULL,'N/A',BSO.OPERATION_CODE) OPERATION_CODE  
    , WO.OPERATION_SEQUENCE_ID      OPERATION_SEQUENCE_ID
    , WO.STANDARD_OPERATION_ID      STANDARD_OPERATION_ID
    , BD.DEPARTMENT_CODE            DEPT_CODE
    , D.ALTERNATE_ROUTING_DESIGNATOR
FROM  
      APPS.WIP_OPERATIONS           WO 
    , APPS.WIP_ENTITIES             E
    , APPS.WIP_DISCRETE_JOBS        D     
    , APPS.BOM_STANDARD_OPERATIONS  BSO
    , APPS.BOM_DEPARTMENTS          BD
    , APPS.MTL_SYSTEM_ITEMS_B       IM    
WHERE 1 = 1 
  AND E.WIP_ENTITY_ID             = D.WIP_ENTITY_ID 
  AND E.ORGANIZATION_ID           = D.ORGANIZATION_ID   
  AND WO.WIP_ENTITY_ID            = E.WIP_ENTITY_ID
  AND E.ORGANIZATION_ID           = IM.ORGANIZATION_ID
  AND E.PRIMARY_ITEM_ID           = IM.INVENTORY_ITEM_ID
  AND WO.STANDARD_OPERATION_ID    = BSO.STANDARD_OPERATION_ID(+)
  AND WO.ORGANIZATION_ID          = BSO.ORGANIZATION_ID(+)
  AND WO.DEPARTMENT_ID            = BD.DEPARTMENT_ID
  AND D.DATE_RELEASED               IS NOT NULL;

-- Default Work Order BOM view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_WOBOM_V
AS 
SELECT
      GREATEST(WRL.LAST_UPDATE_DATE              
      , D.LAST_UPDATE_DATE)             LAST_UPDATE_DATE
    , 'A'                               TRANS_TYPE
    , 'COMP'                            TYPE_RECORD
    , D.ORGANIZATION_ID                 ORGANIZATION_ID
    , E.WIP_ENTITY_ID                   BOM_CONFIG_ID
    , E.WIP_ENTITY_NAME                 WORK_ORDER
    , UPPER(IMA.SEGMENT1)               UL_PART_NUMBER   
    , IMA.DESCRIPTION                   UL_PART_DESC
    , D.BOM_REVISION                    UL_PART_REV  /*THIS IS EBS BOM REVISION FOR THE PRIMARY ASSEMBLY */
    , NVL(B.ITEM_NUM,
       WRL.OPERATION_SEQ_NUM)           LL_COMPONENT_FIND_NUMBER
    , NVL(B.OPERATION_SEQ_NUM, 1)       STEP_ORDER
    , UPPER(IMC.SEGMENT1)               LL_PART_NUMBER
    , CREV.REVISION_LABEL               LL_PART_REV    
    , WRL.QUANTITY_PER_ASSEMBLY         LL_QUANTITY
    , D.START_QUANTITY                  ORDER_QTY
    , NVL(WRL.COMPONENT_SEQUENCE_ID, 
       WRL.INVENTORY_ITEM_ID)           COMPONENT_CONFIG_ID
    , B.EFFECTIVITY_DATE                LL_EFFECT_START_DATE
    , B.IMPLEMENTATION_DATE             LL_COMPONENT_RELEASE_DATE
    , B.DISABLE_DATE                    LL_EFFECT_END_DATE
    , B.COMPONENT_REMARKS               LL_COMMENTS
    , NULL				      LL_REF_DESIGNATOR
    , CASE
        WHEN B.BASIS_TYPE = 2 THEN 'L'
        ELSE 'I'
      END AS QTY_TYPE  
FROM
      APPS.WIP_DISCRETE_JOBS            D
    , APPS.WIP_ENTITIES                 E
    , APPS.MTL_SYSTEM_ITEMS_B           IMA
    , APPS.MTL_SYSTEM_ITEMS_B           IMC    
    , APPS.WIP_REQUIREMENT_OPERATIONS   WRL
    , APPS.MTL_ITEM_REVISIONS_B         CREV
    , APPS.BOM_COMPONENTS_B             B
WHERE 1 = 1 
  AND D.WIP_ENTITY_ID                 = E.WIP_ENTITY_ID
  AND D.ORGANIZATION_ID               = E.ORGANIZATION_ID
  AND D.ORGANIZATION_ID               = IMA.ORGANIZATION_ID
  AND D.PRIMARY_ITEM_ID               = IMA.INVENTORY_ITEM_ID
  AND D.ORGANIZATION_ID               = IMC.ORGANIZATION_ID
  AND WRL.INVENTORY_ITEM_ID           = IMC.INVENTORY_ITEM_ID
  AND WRL.WIP_ENTITY_ID               = E.WIP_ENTITY_ID
  AND WRL.COMPONENT_SEQUENCE_ID       = B.COMPONENT_SEQUENCE_ID(+)
  AND WRL.INVENTORY_ITEM_ID           = B.COMPONENT_ITEM_ID(+)
  AND D.DATE_RELEASED                   IS NOT NULL  
  AND CREV.REVISION_ID                = (SELECT MAX(CMREV.REVISION_ID)  /* GET CURRENT COMPONENT PN REVISION. */
                                         FROM APPS.MTL_ITEM_REVISIONS_B   CMREV
                                        WHERE CMREV.ORGANIZATION_ID       = WRL.ORGANIZATION_ID
                                          AND CMREV.INVENTORY_ITEM_ID     = WRL.INVENTORY_ITEM_ID
                                          AND (CMREV.IMPLEMENTATION_DATE  IS NOT NULL
                                           OR CMREV.IMPLEMENTATION_DATE   <= SYSDATE));

-- Default Work Order BOM Reference Designator view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_WOBOM_RDES_V
AS
SELECT
      GREATEST(DES.LAST_UPDATE_DATE                
      , D.LAST_UPDATE_DATE)               LAST_UPDATE_DATE  
    , 'A'                                 TRANS_TYPE
    , 'RDES'                              TYPE_RECORD
    , D.ORGANIZATION_ID                   ORGANIZATION_ID
    , E.WIP_ENTITY_ID                     BOM_CONFIG_ID
    , E.WIP_ENTITY_NAME                   WORK_ORDER
    , UPPER(IMA.SEGMENT1)                 UL_PART_NUMBER    
    , IMA.DESCRIPTION                     UL_PART_DESC
    , D.BOM_REVISION                      UL_PART_REV  /* THIS IS EBS BOM REVISION FOR THE PRIMARY ASSEMBLY */
    , B.ITEM_NUM                          LL_COMPONENT_FIND_NUMBER
    , NVL(B.OPERATION_SEQ_NUM, 1)         STEP_ORDER
    , UPPER(IMC.SEGMENT1)                 LL_PART_NUMBER
    , CREV.REVISION_LABEL                 LL_PART_REV
    , WRL.QUANTITY_PER_ASSEMBLY           LL_QUANTITY 
    , D.START_QUANTITY                    ORDER_QTY   
    , NVL(WRL.COMPONENT_SEQUENCE_ID, 
       WRL.INVENTORY_ITEM_ID)             COMPONENT_CONFIG_ID    
    , B.EFFECTIVITY_DATE                  LL_EFFECT_START_DATE
    , B.IMPLEMENTATION_DATE               LL_COMPONENT_RELEASE_DATE
    , B.DISABLE_DATE                      LL_EFFECT_END_DATE
    , B.COMPONENT_REMARKS                 LL_COMMENTS
    , DES.COMPONENT_REFERENCE_DESIGNATOR  LL_REF_DESIGNATOR 
    , CASE
        WHEN B.BASIS_TYPE = 2 THEN 'L'
        ELSE 'I'
      END AS QTY_TYPE  
FROM
      APPS.WIP_DISCRETE_JOBS              D
    , APPS.WIP_ENTITIES                   E
    , APPS.MTL_SYSTEM_ITEMS_B             IMA
    , APPS.MTL_SYSTEM_ITEMS_B             IMC
    , APPS.WIP_REQUIREMENT_OPERATIONS     WRL
    , APPS.BOM_COMPONENTS_B               B
    , APPS.BOM_REFERENCE_DESIGNATORS      DES
    , APPS.MTL_ITEM_REVISIONS_B           CREV
WHERE 1 = 1 
  AND D.WIP_ENTITY_ID                   = E.WIP_ENTITY_ID
  AND D.ORGANIZATION_ID                 = E.ORGANIZATION_ID
  AND D.ORGANIZATION_ID                 = IMA.ORGANIZATION_ID
  AND D.ORGANIZATION_ID                 = IMC.ORGANIZATION_ID
  AND WRL.INVENTORY_ITEM_ID             = IMC.INVENTORY_ITEM_ID  
  AND D.PRIMARY_ITEM_ID                 = IMA.INVENTORY_ITEM_ID
  AND WRL.WIP_ENTITY_ID                 = E.WIP_ENTITY_ID
  AND WRL.COMPONENT_SEQUENCE_ID         = DES.COMPONENT_SEQUENCE_ID  
  AND WRL.COMPONENT_SEQUENCE_ID         = B.COMPONENT_SEQUENCE_ID
  AND WRL.INVENTORY_ITEM_ID             = B.COMPONENT_ITEM_ID
  AND NVL(DES.ACD_TYPE, 1) != 3
  AND D.DATE_RELEASED                   IS NOT NULL
  AND CREV.REVISION_ID                  = (SELECT MAX(CMREV.REVISION_ID)  /* GET CURRENT COMPONENT PN REVISION. */
                                           FROM APPS.MTL_ITEM_REVISIONS_B   CMREV
                                           WHERE CMREV.ORGANIZATION_ID      = WRL.ORGANIZATION_ID
                                            AND CMREV.INVENTORY_ITEM_ID     = WRL.INVENTORY_ITEM_ID
                                            AND (CMREV.IMPLEMENTATION_DATE  IS NOT NULL
                                             OR CMREV.IMPLEMENTATION_DATE   <= SYSDATE));

-- Serial Number view with SNs from WIP Operations --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_SN_ASSIGN_OP_V
AS
SELECT 
    MUT.LAST_UPDATE_DATE           LAST_UPDATE_DATE
  , E.ORGANIZATION_ID              ORGANIZATION_ID
  , E.WIP_ENTITY_NAME              WORK_ORDER
  , IM.SEGMENT1                    WO_PART_NUMBER
  , MMT.OPERATION_SEQ_NUM          WIP_OPERATION
  , TR.TRANSACTION_TYPE_NAME       WIP_TRANS_TYPE
  , CIM.SEGMENT1                   PART_NUMBER
  , MUT.SERIAL_NUMBER              SERIAL_NUMBER
  , MUT.INVENTORY_ITEM_ID          INVENTORY_ITEM_ID
  , E.WIP_ENTITY_ID                WIP_ENTITY_ID
  , MUT.LAST_UPDATE_DATE           OP_DATETIME
FROM
    APPS.MTL_MATERIAL_TRANSACTIONS MMT
  , APPS.MTL_UNIT_TRANSACTIONS     MUT
  , APPS.WIP_ENTITIES              E
  , APPS.MTL_SYSTEM_ITEMS_B        IM
  , APPS.MTL_SYSTEM_ITEMS_B        CIM
  , APPS.MTL_TRANSACTION_TYPES     TR
WHERE 1 = 1   
  AND MMT.ORGANIZATION_ID          = MUT.ORGANIZATION_ID
  AND MMT.TRANSACTION_ID           = MUT.TRANSACTION_ID
  AND MMT.TRANSACTION_SOURCE_ID    = E.WIP_ENTITY_ID
  AND MMT.ORGANIZATION_ID          = E.ORGANIZATION_ID
  AND MUT.INVENTORY_ITEM_ID        = CIM.INVENTORY_ITEM_ID
  AND E.PRIMARY_ITEM_ID            = IM.INVENTORY_ITEM_ID
  AND E.ORGANIZATION_ID            = IM.ORGANIZATION_ID    
  AND MMT.TRANSACTION_TYPE_ID      = TR.TRANSACTION_TYPE_ID
  AND MUT.ORGANIZATION_ID          = CIM.ORGANIZATION_ID
  AND MMT.OPERATION_SEQ_NUM        IS NOT NULL;

-- Default Serial Number view with SNs from Discrete Jobs --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_SN_ASSIGN_DJ_V
AS
SELECT
    SN.LAST_UPDATE_DATE             LAST_UPDATE_DATE
  , SN.INVENTORY_ITEM_ID            INVENTORY_ITEM_ID
  , IM.SEGMENT1                     WO_PART_NUMBER
  , IM.SEGMENT1                     PART_NUMBER
  , SN.SERIAL_NUMBER                SERIAL_NUMBER
  , SN.CURRENT_ORGANIZATION_ID      ORGANIZATION_ID
  , SN.WIP_ENTITY_ID                WIP_ENTITY_ID
  , E.WIP_ENTITY_NAME               WORK_ORDER
  , SN.LAST_UPDATE_DATE             OP_DATETIME
FROM
    APPS.MTL_SERIAL_NUMBERS         SN
  , APPS.WIP_ENTITIES               E
  , APPS.MTL_SYSTEM_ITEMS_B         IM
WHERE 1 = 1
  AND SN.WIP_ENTITY_ID              = E.WIP_ENTITY_ID
  AND SN.INVENTORY_ITEM_ID          = E.PRIMARY_ITEM_ID
  AND SN.CURRENT_ORGANIZATION_ID    = E.ORGANIZATION_ID
  AND SN.INVENTORY_ITEM_ID          = IM.INVENTORY_ITEM_ID
  AND SN.CURRENT_ORGANIZATION_ID    = IM.ORGANIZATION_ID;

-- Default WO Customer view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_WO_CUSTOMER_V AS
  SELECT  /* TOP CASE STATEMENT FROM DEFAULT  WO VIEW */
        CU.LAST_UPDATE_DATE       LAST_UPDATE_DATE
      , E.ORGANIZATION_ID         ORGANIZATION_ID
      , E.WIP_ENTITY_NAME         WORK_ORDER
      , CU.ACCOUNT_NUMBER         CUSTOMER_NUMBER
      , D.WIP_ENTITY_ID           WIP_ENTITY_ID
      , D.JOB_TYPE                JOB_TYPE
      , D.PRIMARY_ITEM_ID         PRIMARY_ITEM_ID      
  FROM
        APPS.CSD_REPAIRS          R 
      , APPS.CSD_REPAIR_JOB_XREF  J
      , APPS.CS_INCIDENTS_ALL_B   INC
      , APPS.HZ_CUST_ACCOUNTS     CU
      , APPS.WIP_ENTITIES         E
      , APPS.WIP_DISCRETE_JOBS    D
  WHERE 1 = 1
    AND R.REPAIR_LINE_ID        = J.REPAIR_LINE_ID
    AND R.INCIDENT_ID           = INC.INCIDENT_ID
    AND J.WIP_ENTITY_ID         = E.WIP_ENTITY_ID
    AND J.ORGANIZATION_ID       = E.ORGANIZATION_ID
    AND E.WIP_ENTITY_ID         = D.WIP_ENTITY_ID 
    AND E.ORGANIZATION_ID       = D.ORGANIZATION_ID
    AND INC.ACCOUNT_ID          = CU.CUST_ACCOUNT_ID(+)
UNION ALL
  SELECT  /* BOTTOM CASE STATEMENT FROM DEFAULT  WO VIEW */
        OL.LAST_UPDATE_DATE       LAST_UPDATE_DATE
      , E.ORGANIZATION_ID         ORGANIZATION_ID        
      , E.WIP_ENTITY_NAME         WORK_ORDER
      , CU.ACCOUNT_NUMBER         CUSTOMER_NUMBER
      , D.WIP_ENTITY_ID           WIP_ENTITY_ID
      , D.JOB_TYPE                JOB_TYPE
      , D.PRIMARY_ITEM_ID         PRIMARY_ITEM_ID
  FROM
        APPS.OE_ORDER_LINES_ALL   OL 
      , APPS.OE_ORDER_HEADERS_ALL OH
      , APPS.WIP_DISCRETE_JOBS    D
      , APPS.WIP_ENTITIES         E    
      , APPS.HZ_CUST_ACCOUNTS     CU  
  WHERE 1 = 1
    AND OH.HEADER_ID            = OL.HEADER_ID
    AND D.PRIMARY_ITEM_ID       = OL.INVENTORY_ITEM_ID
    AND E.WIP_ENTITY_ID         = D.WIP_ENTITY_ID 
    AND E.ORGANIZATION_ID       = D.ORGANIZATION_ID  
    AND OL.END_CUSTOMER_ID      = CU.CUST_ACCOUNT_ID(+)
    AND D.SOURCE_LINE_ID        = OL.LINE_ID;

-- Default Vendor view --
CREATE OR REPLACE VIEW <TIPQAWEBVIEW>.TIPQA_VENDOR_V
(
  ORG_ID,
  VENDOR_ID,
  LAST_UPDATE_DATE,
  PURCHASING_SITE_FLAG,
  V_NUMBER,
  V_NAME,
  V_TYPE,
  END_DATE_ACTIVE 
)
AS 
SELECT DISTINCT
    S.ORG_ID,
    V.VENDOR_ID, 
    V.LAST_UPDATE_DATE,
    S.PURCHASING_SITE_FLAG,
    UPPER(V.SEGMENT1),
    V.VENDOR_NAME,
    V.VENDOR_TYPE_LOOKUP_CODE,
    V.END_DATE_ACTIVE
FROM APPS.AP_SUPPLIERS V, APPS.AP_SUPPLIER_SITES_ALL S
WHERE V.VENDOR_ID = S.VENDOR_ID
ORDER BY V.LAST_UPDATE_DATE;

-- Default Vendor Sites view --
CREATE OR REPLACE VIEW <TIPQAWEBVIEW>.TIPQA_VENDOR_SITES_V
(
  ORG_ID,
  VENDOR_ID,
  LAST_UPDATE_DATE,
  V_NUMBER,
  V_NAME_2,
  V_TYPE,
  VENDOR_SITE_ID,
  SITE_CODE,
  ADD1,
  ADD2,
  ADD3,
  ADD4,
  CITY,
  STATE,
  ZIP,
  PROVINCE,
  COUNTY,
  COUNTRY,
  PHONE,
  FAX,
  WWW,
  PURCHASING_SITE_FLAG,
  END_DATE_ACTIVE
) 
AS
SELECT 
  S.ORG_ID,
  V.VENDOR_ID,
  GREATEST(V.LAST_UPDATE_DATE, S.LAST_UPDATE_DATE) LAST_UPDATE_DATE,
  UPPER(V.SEGMENT1),
  V.VENDOR_NAME_ALT,
  V.VENDOR_TYPE_LOOKUP_CODE,
  S.VENDOR_SITE_ID,
  S.VENDOR_SITE_CODE,
  HL.ADDRESS1, 
  HL.ADDRESS2,
  HL.ADDRESS3, 
  HL.ADDRESS4, 
  HL.CITY, 
  HL.STATE, 
  HL.POSTAL_CODE, 
  HL.PROVINCE, 
  HL.COUNTY, 
  HL.COUNTRY,
  nullif(trim(S.AREA_CODE)||' ',' ')||trim(S.PHONE),  
  nullif(trim(S.FAX_AREA_CODE)||' ',' ')||trim(S.FAX),  
  S.ATTRIBUTE14,
  S. PURCHASING_SITE_FLAG,
  S.INACTIVE_DATE as END_DATE_ACTIVE
FROM APPS.AP_SUPPLIERS V, APPS.AP_SUPPLIER_SITES_ALL S, APPS.HZ_LOCATIONS HL
WHERE V.VENDOR_ID = S.VENDOR_ID
AND S.LOCATION_ID = HL.LOCATION_ID(+)
ORDER BY S.LAST_UPDATE_DATE;

-- Default Vendor Contacts view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_VENDOR_CONTACTS_V 
(
  VENDOR_SITE_ID,
  ORG_ID,
  V_NUMBER,
  SITE_CODE,
  CONTACT_NAME,
  CONTACT_PHONE,
  CONTACT_EMAIL,
  INACTIVE_DATE,
  LAST_UPDATE_DATE
)
AS
SELECT
  C.VENDOR_SITE_ID,
  S.ORG_ID,
  UPPER(V.SEGMENT1),
  S.VENDOR_SITE_CODE,
  nullif(trim(C.FIRST_NAME)||' ',' ')||nullif(trim(C.MIDDLE_NAME)||' ',' ')||trim(C.LAST_NAME),  
  nullif(trim(C.AREA_CODE)||' ',' ')||trim(C.PHONE),   
  C.EMAIL_ADDRESS,
  C.INACTIVE_DATE,
  C.LAST_UPDATE_DATE
FROM AP.AP_SUPPLIERS V, AP.AP_SUPPLIER_SITES_ALL S, AP.AP_SUPPLIER_CONTACTS C
WHERE V.VENDOR_ID = S.VENDOR_ID
  AND S.VENDOR_SITE_ID = C.VENDOR_SITE_ID
  AND C.INACTIVE_DATE IS NULL
ORDER BY C.VENDOR_CONTACT_ID;

-- Default ASL view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_APPROVED_SUPPLIER_LIST_V ("ASL_ID", "OPERATING_UNIT", "OWNING_ORGANIZATION_ID", "USING_ORGANIZATION_ID", "LAST_UPDATE_DATE", "VENDOR_ID", "VENDOR_SITE_ID", "CATEGORY_ID", "ITEM_ID", "ASL_STATUS_ID", "STATUS", "VENDOR_NUMBER", "SITE_CODE", "PART_NUMBER", "ITEM_ORGANIZATION_ID", "COMMODITY")
AS
SELECT ASL.ASL_ID,
    (SELECT OU.OPERATING_UNIT
    FROM APPS.ORG_ORGANIZATION_DEFINITIONS OU
    WHERE ASL.OWNING_ORGANIZATION_ID = OU.ORGANIZATION_ID
    ) AS OPERATING_UNIT,
    ASL.OWNING_ORGANIZATION_ID,
    ASL.USING_ORGANIZATION_ID,
    ASL.LAST_UPDATE_DATE,
    ASL.VENDOR_ID,
    ASL.VENDOR_SITE_ID,
    ASL.CATEGORY_ID,
    ASL.ITEM_ID,
    ASL.ASL_STATUS_ID,
    (SELECT STAT.STATUS
    FROM APPS.PO_ASL_STATUSES STAT
    WHERE ASL.ASL_STATUS_ID = STAT.STATUS_ID
    ) AS STATUS,
    (SELECT DISTINCT VEND.V_NUMBER
    FROM <TIPQAWEBVIEW>.TIPQA_VENDOR_V VEND
    WHERE ASL.VENDOR_ID = VEND.VENDOR_ID
    ) AS VENDOR_NUMBER,
    (SELECT DISTINCT SITES.SITE_CODE
    FROM <TIPQAWEBVIEW>.TIPQA_VENDOR_SITES_V SITES
    WHERE ASL.VENDOR_ID    = SITES.VENDOR_ID
    AND ASL.VENDOR_SITE_ID = SITES.VENDOR_SITE_ID
    )                    AS SITE_CODE,
    UPPER(ITEM.SEGMENT1)        AS PART_NUMBER,
    ITEM.ORGANIZATION_ID AS ITEM_ORGANIZATION_ID,
    NULL                 AS COMMODITY_CODE
  FROM APPS.PO_APPROVED_SUPPLIER_LIST ASL,
    APPS.MTL_SYSTEM_ITEMS_B ITEM
  WHERE ((ASL.DISABLE_FLAG       = 'N')
  OR (ASL.DISABLE_FLAG          IS NULL))
  AND VENDOR_ID                 IS NOT NULL
  AND VENDOR_SITE_ID            IS NOT NULL
  AND ASL.ITEM_ID                = ITEM.INVENTORY_ITEM_ID (+)
  AND ASL.OWNING_ORGANIZATION_ID = ITEM.ORGANIZATION_ID (+)
  UNION
  SELECT ASL.ASL_ID,
    OU.OPERATING_UNIT,
    ASL.OWNING_ORGANIZATION_ID,
    ASL.USING_ORGANIZATION_ID,
    greatest(ASL.LAST_UPDATE_DATE, ITEM.CREATION_DATE) AS LAST_UPDATE_DATE,
    ASL.VENDOR_ID,
    ASL.VENDOR_SITE_ID,
    ASL.CATEGORY_ID,
    ASL.ITEM_ID,
    ASL.ASL_STATUS_ID,
    (SELECT STAT.STATUS
    FROM APPS.PO_ASL_STATUSES STAT
    WHERE ASL.ASL_STATUS_ID = STAT.STATUS_ID
    ) AS STATUS,
    (SELECT DISTINCT VEND.V_NUMBER
    FROM <TIPQAWEBVIEW>.TIPQA_VENDOR_V VEND
    WHERE ASL.VENDOR_ID = VEND.VENDOR_ID
    ) AS VENDOR_NUMBER,
    (SELECT DISTINCT SITES.SITE_CODE
    FROM <TIPQAWEBVIEW>.TIPQA_VENDOR_SITES_V SITES
    WHERE ASL.VENDOR_ID    = SITES.VENDOR_ID
    AND ASL.VENDOR_SITE_ID = SITES.VENDOR_SITE_ID
    )                    AS SITE_CODE,
    UPPER(ITEM.SEGMENT1)        AS PART_NUMBER,
    ITEM.ORGANIZATION_ID AS ITEM_ORGANIZATION_ID,
    NULL                 AS COMMODITY_CODE
  FROM APPS.PO_APPROVED_SUPPLIER_LIST ASL,
    APPS.ORG_ORGANIZATION_DEFINITIONS OU,
    (SELECT MTL.*,
      (SELECT ORG.OPERATING_UNIT
      FROM APPS.ORG_ORGANIZATION_DEFINITIONS ORG
      WHERE MTL.ORGANIZATION_ID = ORG.ORGANIZATION_ID
      ) AS OPERATING_UNIT
    FROM APPS.MTL_SYSTEM_ITEMS_B MTL
    ) ITEM
  WHERE ((ASL.DISABLE_FLAG       = 'N')
  OR (ASL.DISABLE_FLAG          IS NULL))
  AND VENDOR_ID                 IS NOT NULL
  AND VENDOR_SITE_ID            IS NOT NULL
  AND USING_ORGANIZATION_ID      = -1
  AND ASL.OWNING_ORGANIZATION_ID = OU.ORGANIZATION_ID
  AND ASL.ITEM_ID                = ITEM.INVENTORY_ITEM_ID (+)
  AND OU.OPERATING_UNIT          = ITEM.OPERATING_UNIT;

