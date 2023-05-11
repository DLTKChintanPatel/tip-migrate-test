-- Default Distribution view with Project and Task information --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_PO_DISTRIBUTIONS_V
AS select /* FIND STANDARD PO PROJECT DISTRIBUTIONS */
      [TIPQA_VIEW_ORA_VERSION] 		  TIPQA_VIEW_VERSION
	, PDA.LAST_UPDATE_DATE            LAST_UPDATE_DATE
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
    [TIPQA_VIEW_ORA_VERSION] 		  TIPQA_VIEW_VERSION
  , PDA.LAST_UPDATE_DATE              LAST_UPDATE_DATE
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