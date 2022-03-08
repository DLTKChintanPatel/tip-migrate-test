-- Default PO Line Item view --
GO
IF OBJECT_ID ('TIPQA_PO_LINE_ITEM_V', 'View') IS NOT NULL 
DROP VIEW TIPQA_PO_LINE_ITEM_V;
GO
create view TIPQA_PO_LINE_ITEM_V
as
select 
  PL.TIME_STAMP as PO_LN_TIME_STAMP,
  PO_NOTES.TIME_STAMP as PO_HDR_NOTES_TIME_STAMP,
  PL_NOTES.TIME_STAMP as PO_LN_NOTES_TIME_STAMP,
  PL.PO_ID as PO_NUMBER,
  PO.PO_RLSE_NO as RELEASE_NUM,
  PL.PO_LN_NO as PO_LINE, 
  (case	
	when SHP.SCH_LN_KEY is null then 1
	else SHP.SCH_LN_KEY 
  end) as SHIPMENT_NUM, 
  (case 
	when SHP.ORD_QTY is null then PL.ORD_QTY
	else SHP.ORD_QTY 
  end) as SHIPMENT_QTY, 
  (case
	when SHP.DUE_DT is null then PL.DUE_DT
	else SHP.DUE_DT 
  end) as SCHEDULE_DATE, 
  (case
	when SHP.DESIRED_DT is null then PL.DESIRED_DT
	else SHP.DESIRED_DT 
  end) as DATE_MRP_NEEDED, 
  (case
	when SHP.ORIG_DUE_DT is null then PL.ORIG_DUE_DT
	else SHP.ORIG_DUE_DT 
  end) as DATE_ORG_PROMISED,
  PL.ITEM_ID as PART_NUMBER,
  PL.USER_RVSN_FLD as PART_REVISION,
  PO.VEND_ID as SUPPLIER,
  (case PL.S_LN_STATUS_TYPE
    when 'V' then 'V'
    when 'P' then 'O'
    when 'C' then 'C'
    when 'O' then 'O'
    when 'S' then 'C'
  end) as PO_LINE_STATUS,
  (case PL.QC_REQD_FL
    when 'Y' then 'T'
    when 'N' then 'F'
  end) as INSP_REQUIRED,
  cast(PO_NOTES.PO_HDR_TX as text) as PURCHASE_HEADER_TEXT,
  cast(PL_NOTES.PO_LN_TX as text) as PURCHASE_TEXT,
 (case
 	when PO.S_PO_TYPE = 'P' then 'O'  -- PURCHASE ORDER
 	when PO.S_PO_TYPE = 'G' then 'O'  -- GFM/GFE ORDER
    when PO.S_PO_TYPE = 'B' then 'O'  -- BLANKET ORDER -- NOTE: RELEASE NUMBER =0 AS WELL
    when PO.S_PO_TYPE = 'A' then 'O'  -- SUBCONTRACTOR AGREEMENT
    when PO.S_PO_TYPE = 'S' then 'O'  -- SUBCONTRACTOR RETAINAGE PO
    when PO.S_PO_TYPE = 'L' then 'S'  -- SUBCONTRACTOR AGREEMENT RELEASE -- NOTE: RELEASE NUMBER >0 AS WELL
    when PO.S_PO_TYPE = 'R' then 'S'  -- RELEASE ORDER -- NOTE: RELEASE NUMBER >0 AS WELL
    when PO.S_PO_TYPE = 'K' then 'S'  -- SUBCRONTRACTOR AGREEMENT BLANKET -- NOTE: RELEASE NUMBER =0 AS WELL
  end) as PURCHASE_TYPE,
  cast(null as varchar(40)) as CONTRACT_HEADER,
  cast(null as numeric(10,0)) as CONTRACT_LINE_ITEM,
  cast(null as varchar(30)) as PRIORITY_RATING,
  PL.S_PO_LN_TYPE as PO_LINE_TYPE,
  PO.COMPANY_ID as HOST_ORGANIZATION,
  PL.MANUF_PART_ID as MFG_PART_NUMBER,
  PL.VEND_PART_ID as SUPPLIER_PART_NUMBER,
  PL.WHSE_ID,
  PO.ADDR_DC AS SITE_CODE
from PO_HDR PO
  left join PO_LN PL ON PL.PO_ID = PO.PO_ID AND PL.PO_RLSE_NO = PO.PO_RLSE_NO
  left join PO_HDR_NOTES PO_NOTES ON PO_NOTES.PO_ID = PO.PO_ID AND PO_NOTES.PO_RLSE_NO = PO.PO_RLSE_NO
  left join PO_LN_NOTES PL_NOTES ON PL_NOTES.PO_ID = PL.PO_ID AND PL_NOTES.PO_RLSE_NO = PL.PO_RLSE_NO AND PL_NOTES.PO_LN_KEY = PL.PO_LN_KEY
  left join PO_LN_DEL_SCH SHP ON SHP.PO_ID = PL.PO_ID AND SHP.PO_RLSE_NO = PL.PO_RLSE_NO AND SHP.PO_LN_KEY = PL.PO_LN_KEY;
--where PO.S_PO_TYPE in ('P', 'R', 'G');
