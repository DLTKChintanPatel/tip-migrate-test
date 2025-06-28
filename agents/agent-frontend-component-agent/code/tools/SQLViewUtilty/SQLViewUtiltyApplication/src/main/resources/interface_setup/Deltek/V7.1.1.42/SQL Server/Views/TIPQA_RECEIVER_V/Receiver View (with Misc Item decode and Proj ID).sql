-- Receiver view (With Proj ID) --
-- With Misc Part option loading as a Part Number --
GO
IF OBJECT_ID ('TIPQAVIEWPROFILE.TIPQA_RECEIVER_V', 'View') IS NOT NULL 
DROP VIEW TIPQAVIEWPROFILE.TIPQA_RECEIVER_V;
GO
create view TIPQAVIEWPROFILE.TIPQA_RECEIVER_V as
select 
   [TIPQA_VIEW_CP_VERSION] as TIPQA_VIEW_VERSION,
   RCT.TIME_STAMP as RECPT_HDR_TIME_STAMP, 
   RL.TIME_STAMP as RECPT_LN_TIME_STAMP, 
   PL.TIME_STAMP as PO_LN_TIME_STAMP, 
   RCT.RECPT_KEY, 
   RL.PO_LN_KEY,
   RL.SUB_LN_KEY as RECEIPT_LINE,
   cast(RCT.WHSE_ID as varchar(8))
       + '-' + cast(RCT.RECPT_ID as varchar(10))
       + '-' + cast(PL.PO_LN_NO as varchar(8))
       + '-' + cast(RL.SUB_LN_KEY as varchar(8)) as RECEIVER_NUM,
   cast(RCT.WHSE_ID as varchar(8))
       + '-' + cast(RCT.RECPT_ID as varchar(10))
       + '-' + cast(PL.PO_LN_NO as varchar(8)) as RECEIVER_NUM_OLD,
   CASE PL.S_PO_LN_TYPE WHEN 'M' THEN (CONCAT(PL.PO_ID,'-',CAST(RCT.PO_RLSE_NO AS VARCHAR(6)),'-',CAST(PL.PO_LN_NO AS VARCHAR(8)))) ELSE RL.ITEM_ID END as PART_NUMBER, 
   RL.USER_RVSN_FLD as PART_REVISION, 
   PO.VEND_ID as SUPPLIER, 
   PO.ADDR_DC as SITE_CODE, 
   PL.MANUF_ID as MANUFACTURER, 
   ACCT.PROJ_ID as PROJECT, 
   PL.PO_ID as PO_NUMBER, 
   PL.PO_LN_NO as LINE_NUMBER,
   RCT.PO_RLSE_NO as RELEASE_NUM, 
   (case	
	 when RSHP.SCH_LN_KEY IS NULL then '1'
	 else RSHP.SCH_LN_KEY 
    end) as SHIPMENT_NUM, 
   (case 
	  when RSHP.RECV_QTY IS NULL then RL.RECV_QTY
	  else RSHP.RECV_QTY 
    end) as SHIPMENT_QTY,
	(case
	  when RSHP.DUE_DT is null then RL.PO_DUE_DT
	  else RSHP.DUE_DT 
    end) as SCHEDULE_DATE,
    (case
	  when SHP.ORIG_DUE_DT is null then RL.PO_ORIG_DUE_DT
	  else SHP.ORIG_DUE_DT 
    end) as DATE_ORG_PROMISED,
   (select <TIPQAWEBTBL>.ITEM.COMM_CD
  	from <TIPQAWEBTBL>.ITEM
  	join <TIPQAWEBTBL>.PO_LN
  	on <TIPQAWEBTBL>.ITEM.ITEM_KEY = <TIPQAWEBTBL>.PO_LN.ITEM_KEY
  	where
     	<TIPQAWEBTBL>.PO_LN.PO_LN_KEY = RL.PO_LN_KEY
     	and <TIPQAWEBTBL>.PO_LN.PO_ID = PO.PO_ID
     	and <TIPQAWEBTBL>.PO_LN.PO_RLSE_NO = PO.PO_RLSE_NO) as COMM_REF_NUM, 
   RCT.RECPT_ID as HOST_ORDER_NUMBER, 
   (case PL.QC_REQD_FL when 'Y' then 'T' when 'N' then 'F' end) as INSP_REQUIRED, 
   RL.RECV_QTY as LOT_QTY, 
   /* EXPANDED CASE STATEMENT TO COVER:                     */
   /* 1) THE DIFFERENT CONVERSION METHODS OFFERED           */
   /*   S_DIR_IND_CD = M WHEN IT IS M THEN MULTIPLICATION   */
   /*   S_DIR_IND_CD = D WHEN IT IS D THEN DIVISION         */
   /* 2) THE DIFFERENT ROUNDING RULES ALLOWED BY COSTPOINT  */
   /*   S_ROUND_TYPE = N THEN NORMAL ROUNDING               */
   /*   S_ROUND_TYPE = U THEN ROUNDING UP IS ENFORCED       */
   /*   S_ROUND_TYPE = D THEN ROUNDING DOWN IS ENFORCED     */
   (case 
         /*NORMAL ROUNDING*/
         when (UOM.CONV_FACT_RT is not null) 
                     and (UOM.CONV_FACT_RT > 0) 
                     and (UOM.S_DIR_IND_CD='M') 
                     and (UOM.S_ROUND_TYPE='N')
               then RL.RECV_QTY * UOM.CONV_FACT_RT 
         when (UOM.CONV_FACT_RT is not null) 
                     and (UOM.CONV_FACT_RT > 0) 
                     and (UOM.S_DIR_IND_CD='D') 
                     and (UOM.S_ROUND_TYPE='N')
               then RL.RECV_QTY / UOM.CONV_FACT_RT     
         /*ROUNDING UP*/
         when (UOM.CONV_FACT_RT is not null) 
                     and (UOM.CONV_FACT_RT > 0) 
                     and (UOM.S_DIR_IND_CD='M') 
                     and (UOM.S_ROUND_TYPE='U')
               then ROUND((RL.RECV_QTY * UOM.CONV_FACT_RT),0)
         when (UOM.CONV_FACT_RT IS NOT NULL) 
                     and (UOM.CONV_FACT_RT > 0) 
                     and (UOM.S_DIR_IND_CD='D') 
                     and (UOM.S_ROUND_TYPE='U')
               then ROUND((RL.RECV_QTY / UOM.CONV_FACT_RT),0)
         /*ROUNDING DOWN*/
         when (UOM.CONV_FACT_RT is not null) 
                     and (UOM.CONV_FACT_RT > 0) 
                     and (UOM.S_DIR_IND_CD='M') 
                     and (UOM.S_ROUND_TYPE='D')
               then ROUND((RL.RECV_QTY * UOM.CONV_FACT_RT),1)
         when (UOM.CONV_FACT_RT is not null) 
                     and (UOM.CONV_FACT_RT > 0) 
                     and (UOM.S_DIR_IND_CD='D') 
                     and (UOM.S_ROUND_TYPE='D')
               then ROUND((RL.RECV_QTY / UOM.CONV_FACT_RT),1)
         /*CATCH WHERE NO UOM SPECIFIED*/
         ELSE RL.RECV_QTY END) as LOT_QTY_UOM, 
   (case when (RL.INVT_ABBRV_CD is not null) or
   (RL.INVT_ABBRV_CD <> '') then 'T' else 'F' end) as USE_INVT_ABBRV, 
   RCT.RECPT_DT as DATE_REC, 
   RL.PO_DESIRED_DT as DUE_DATE, 
   cast(null as datetime) as SHELF_LIFE_EXPIRE, 
   RL.RECV_AMT as PURCH_PRICE, 
   cast(null as varchar(10)) as FACTORY_CODE, 
   RL.RECV_LOC_ID as LOCATION,
   'F' as IS_SERIALIZED, 
   RCT.WHSE_ID as WAREHOUSE, 
   cast(null as datetime) as DATE_COMPLETED, 
   PO.BUYER_ID as PART_BUYER, 
   RL.ITEM_RVSN_ID as PART_REVISION_CTRLD, 
   PL.S_PO_LN_TYPE as PO_LINE_TYPE, 
   RCT.COMPANY_ID as HOST_ORGANIZATION, 
      /* THE UOM TO USE ON THE RECEIVER */
      coalesce(UOM.UM_CD_TO, RL.RECV_UM_CD ) as UNIT_OF_MEASURE,
      /* THIS IS THE PURCHASING UNIT OF MEASURE */
      RL.RECV_UM_CD as PURCHASING_UOM,
      /* THIS IS THE INVENTORY UNIT OF MEASURE */
      UOM.UM_CD_TO as INVENTORY_UOM, 
      /* THE CONVERSION FACTOR FROM PURCHASING UOM TO INVENTORY UOM */
      UOM.CONV_FACT_RT as PTI_UOM_CONV_FACTOR, 
      /* THE CONVERSION METHOD M=MULTIPLY AND D=DIVIDE */
      UOM.S_DIR_IND_CD as PTI_UOM_CONV_METHOD, 
      /* THE ROUNDING METHOD N=NORMAL, U=UP, AND D=DOWN */
   UOM.S_ROUND_TYPE as PTI_INV_UOM_CONV_ROUNDING,
   RCT.WHSE_ID,
   (case
     when PO.S_PO_TYPE = 'G' then 'GFE'
     else ACCT.ORG_ID
   end) as ORG_ID
from 
   <TIPQAWEBTBL>.RECPT_HDR RCT
   left outer join <TIPQAWEBTBL>.PO_LN PL
   left outer join <TIPQAWEBTBL>.RECPT_LN RL 
		on PL.PO_LN_KEY = RL.PO_LN_KEY
   left outer join <TIPQAWEBTBL>.PO_HDR PO 
		on PL.PO_ID = PO.PO_ID AND PL.PO_RLSE_NO = PO.PO_RLSE_NO
   left outer join <TIPQAWEBTBL>.ITEM_UM_CONV UOM 
		on RL.ITEM_KEY = UOM.ITEM_KEY and RL.RECV_UM_CD = UOM.UM_CD_FR
        on RCT.PO_RLSE_NO = PO.PO_RLSE_NO and RCT.PO_ID = PO.PO_ID and RCT.RECPT_KEY = RL.RECPT_KEY
   left outer join <TIPQAWEBTBL>.PO_LN_ACCT ACCT 
		on ACCT.PO_ID = RL.PO_ID and ACCT.PO_RLSE_NO = RL.PO_RLSE_NO and ACCT.PO_LN_KEY = RL.PO_LN_KEY
   left outer join <TIPQAWEBTBL>.INVT_TRN_LN INV 
		on INV.RECPT_KEY = RL.RECPT_KEY and INV.PO_LN_KEY = RL.PO_LN_KEY and INV.SUB_LN_KEY = RL.SUB_LN_KEY and INV.S_INVT_TRN_TYPE = 'R'
   left join <TIPQAWEBTBL>.RECPT_LN_DEL_SCH RSHP 
		on RSHP.PO_ID = RL.PO_ID and RSHP.PO_RLSE_NO = RL.PO_RLSE_NO and RSHP.PO_LN_KEY = RL.PO_LN_KEY and RSHP.SUB_LN_KEY = RL.SUB_LN_KEY and RSHP.RECPT_KEY = RL.RECPT_KEY
   left join <TIPQAWEBTBL>.PO_LN_DEL_SCH SHP 
		on SHP.PO_ID = PL.PO_ID AND SHP.PO_RLSE_NO = PL.PO_RLSE_NO AND SHP.PO_LN_KEY = PL.PO_LN_KEY and SHP.SCH_LN_KEY = RSHP.SCH_LN_KEY
	LEFT OUTER JOIN <TIPQAWEBTBL>.INSP_HDR IH
		ON RL.RECPT_KEY = IH.RECPT_KEY AND RL.PO_ID = IH.PO_ID AND RL.PO_RLSE_NO = IH.PO_RLSE_NO
	LEFT OUTER JOIN <TIPQAWEBTBL>.INSP_LN IL
		ON IH.INSP_KEY = IL.INSP_KEY AND RL.PO_LN_KEY = IL.PO_LN_KEY
	WHERE
		IH.INSP_ID IS NULL
		OR (RL.RECV_QTY - (IL.ACCPT_QTY + IL.REJ_QTY + IL.MRB_QTY)) > 0;
