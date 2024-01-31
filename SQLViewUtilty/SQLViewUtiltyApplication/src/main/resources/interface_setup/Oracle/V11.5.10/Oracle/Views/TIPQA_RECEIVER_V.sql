-- Default Receiver view. (Receiver Number with PO Release) --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_RECEIVER_V
select 
    RCV.LAST_UPDATE_DATE      			  LAST_UPDATE_DATE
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
  , nvl(RCV.WIP_OPERATION_SEQ_NUM, 0)     STEP_ORDER
  , (SELECT DESCRIPTION
     FROM APPS.WIP_OPERATIONS WOP
     WHERE WOP.WIP_ENTITY_ID     = RCV.WIP_ENTITY_ID
       AND WOP.OPERATION_SEQ_NUM = RCV.WIP_OPERATION_SEQ_NUM
       AND WOP.ORGANIZATION_ID   = RCV.ORGANIZATION_ID
    )                                     STEP_ORDER_DESC
  , RCV.UNIT_OF_MEASURE UNIT_OF_MEASURE	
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
  , APPS.PO_VENDORS                       S
  , APPS.PO_VENDOR_SITES_ALL              SS
  , APPS.MTL_PARAMETERS                   P
  , APPS.WIP_ENTITIES                     WO
where 1 = 1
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
  and IM.INVENTORY_ITEM_ID            = RL.ITEM_ID
  and IM.ORGANIZATION_ID              = RL.TO_ORGANIZATION_ID
  and RH.VENDOR_ID                    = S.VENDOR_ID
  and PO.VENDOR_SITE_ID               = SS.VENDOR_SITE_ID
  and P.ORGANIZATION_ID               = RCV.ORGANIZATION_ID
  and LV.LOOKUP_CODE                  = RL.ROUTING_HEADER_ID
  and LV.LOOKUP_TYPE                  = 'RCV_ROUTING_HEADERS'
  and ((RCV.TRANSACTION_TYPE in ('RECEIVE', 'CORRECT', 'TRANSFER', 'RETURN TO RECEIVING')
         and RCV.INSPECTION_STATUS_CODE = 'NOT INSPECTED')
       or (RCV.TRANSACTION_TYPE = 'RETURN TO RECEIVING'
         and RCV.INSPECTION_STATUS_CODE in ('ACCEPTED', 'REJECTED'))
	   or (RCV.TRANSACTION_TYPE = 'CORRECT'
         and RCV.INSPECTION_STATUS_CODE in ('ACCEPTED', 'REJECTED')
         and RCV.DESTINATION_TYPE_CODE = 'INVENTORY'))
  and RCV.INSPECTION_STATUS_CODE      = 'NOT INSPECTED'
  and RCV.WIP_ENTITY_ID               = WO.WIP_ENTITY_ID (+)
  and RCV.ORGANIZATION_ID             = WO.ORGANIZATION_ID (+);