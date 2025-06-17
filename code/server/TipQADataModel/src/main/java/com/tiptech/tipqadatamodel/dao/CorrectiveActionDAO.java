// LINT_TAG 9BCE8121EC190E1BBF51929DED662F1411B9D53C83ED1AF0BBD150771791ACAF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CAtoNCRelationDTO;
import com.tiptech.tipqadatamodel.domain.Ca6MPopup;
import com.tiptech.tipqadatamodel.domain.Ca6MPopupCodesRel;
import com.tiptech.tipqadatamodel.domain.CaAging;
import com.tiptech.tipqadatamodel.domain.CaAppr;
import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.domain.CaAssociatedParts;
import com.tiptech.tipqadatamodel.domain.CaCategory;
import com.tiptech.tipqadatamodel.domain.CaLetter;
import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;
import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopDetail;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopDetailAudit;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopHeader;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopHeaderAudit;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineCaCoHist;
import com.tiptech.tipqadatamodel.domain.CalineCls;
import com.tiptech.tipqadatamodel.domain.CalineClsHist;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.CalineDHist;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.CorrectHist;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BetterQueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.CAListResultDTO;
import com.tiptech.tipqadatamodel.dto.CAResponsePendingRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAToAMRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAToCHRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAToNCRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.Ca6MPopupDTO;
import com.tiptech.tipqadatamodel.dto.CaActionPendingReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.CaAgingGroupDTO;
import com.tiptech.tipqadatamodel.dto.CaAgingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaAgingSubgroupDTO;
import com.tiptech.tipqadatamodel.dto.CaHistoryReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.CaHistoryReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLateLetterRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLetterDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentInsertRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLinkedDocumentInsertResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaListingCaStatusDTO;
import com.tiptech.tipqadatamodel.dto.CaListingCaTypeDTO;
import com.tiptech.tipqadatamodel.dto.CaListingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaParetoCountDTO;
import com.tiptech.tipqadatamodel.dto.CaParetoDTO;
import com.tiptech.tipqadatamodel.dto.CaParetoListDTO;
import com.tiptech.tipqadatamodel.dto.CaParetoRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.CaReportsActionPendingRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaResponsePendingResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaSuprecPopDetailDTO;
import com.tiptech.tipqadatamodel.dto.CaToAmRelationDTO;
import com.tiptech.tipqadatamodel.dto.CaToChRelationDTO;
import com.tiptech.tipqadatamodel.dto.CaTypesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaVoidDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionVerifyRequestDTO;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionVerifyResponseDTO;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.FindFormCorrectiveActionRequestDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProcessAgentEscalationCaDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.RiSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.enums.CARecordColumns;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static org.springframework.beans.BeanUtils.copyProperties;

/**
 *
 * @author lgh
 */

@Repository(value = "CorrectiveActionDAO")
@Transactional
public class CorrectiveActionDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(CorrectiveActionDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private PaginationUtilDAO paginationUtilDAO;

    @Autowired
    private ExportLicenseDAO exportLicenseDAO;
    
//    @Autowired
//    private UtilDAO utilDAO;
    
    public String getCaToAmRelationListSql(CAToAMRelationRequestDTO req, boolean activeBySiteCode) {
        StringBuilder sb = new StringBuilder( 2048 );
        
        sb.append(" SELECT CORRECT.CASN,CORRECT.CANUMBER,CORRECT.BUSINESS_UNIT,AM_RECORD.AMSN,AM_RECORD.SCHEDULED_DATE, \n"
                + " AM_RECORD.AUDIT_STATUS,AM_RECORD.ASSIGNED_TO \n"
                + "FROM CORRECT,AM_RECORD,AM_RESULT \n" +
                " WHERE AM_RECORD.AMSN = AM_RESULT.AMSN\n" +
                " AND AM_RECORD.BUSINESS_UNIT = AM_RESULT.BUSINESS_UNIT AND AM_RESULT.CA_NUMBER = CORRECT.CANUMBER \n" +
                " AND AM_RESULT.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n" +
                " AND (CORRECT.BUSINESS_UNIT = :businessUnit) ");
        sb.append(" AND (CORRECT.CA_TYPE IN (:caTypes)) \n");
        if(req.getCaNumber() != null && !req.getCaNumber().isEmpty()){
            if(req.getCaNumber().contains("%") || req.getCaNumber().contains("_")){
                sb.append(" AND (CORRECT.CANUMBER Like :caNumber) \n");
            } else {
                sb.append("  AND (CORRECT.CANUMBER = :caNumber) \n");
            }
        }
        
        if(req.getCaLocation() != null && !req.getCaLocation().isEmpty()){
            if(req.getCaLocation().contains("%") || req.getCaLocation().contains("_")){
                sb.append(" AND (CORRECT.CA_LOCATION Like :caLocation) \n");
            } else {
                sb.append(" AND (CORRECT.CA_LOCATION = :caLocation) \n");
            }
        }
        
        if(req.getCaPartNumber() != null && !req.getCaPartNumber().isEmpty()){
            if(req.getCaPartNumber().contains("%") || req.getCaPartNumber().contains("_")){
                sb.append(" AND (CORRECT.CA_PN Like :caPartNumber) \n");
            } else {
                sb.append(" AND (CORRECT.CA_PN = :caPartNumber) \n");
            }
        }

        sb.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "CORRECT", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));
        sb.append(" ORDER BY CORRECT.CASN ASC \n");
        
        return sb.toString();
    }
    
    public List<CaToAmRelationDTO> caToAmRelationList(CAToAMRelationRequestDTO req, List<String> caTypes, boolean activeBySiteCode){
        List<CaToAmRelationDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();

        if (caTypes.size() == 0) {
            caTypes.add("");
        }
        
        String sql = getCaToAmRelationListSql(req, activeBySiteCode);
        
        NativeQuery query = session.createNativeQuery( sql );
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameterList("caTypes", caTypes);

        if(req.getCaNumber() != null && !req.getCaNumber().isEmpty()){           
            query.setParameter("caNumber", req.getCaNumber());
        }
        
        if(req.getCaLocation() != null && !req.getCaLocation().isEmpty()){           
            query.setParameter("caLocation", req.getCaLocation());
        }
        
        if(req.getCaPartNumber() != null && !req.getCaPartNumber().isEmpty()){           
            query.setParameter("caPartNumber", req.getCaPartNumber());
        }
        
        List<Object[]> queryData = query.list();
        
        for ( Object item[] : queryData ) {
            CaToAmRelationDTO dto = new CaToAmRelationDTO();
            dto.setCasn(((Number) item[0]).longValue());
            dto.setCaNumber((String) item[1]);
            dto.setBusinessUnit((String) item[2]);
            dto.setAmsn(((Number)item[3]).longValue());
            dto.setScheduleDate((Date)item[4]);
            dto.setAuditStatus((String)item[5]);
            dto.setAssignTo((String)item[6]);
            response.add(dto);
        }
        return response;
    } 
    public List<Correct> getPortalCorrectiveActions(PortalRequestDTO aRequest, List<String> allowedTypes) {
        try {
            StringBuilder sql = new StringBuilder(2048);
            //Base query:
            sql.append("SELECT distinct c.CASN, c.CANUMBER, c.CA_STATUS, c.CA_PN, "
                    + "c.CA_SUPPLIER, c.CA_WHO_RESP, c.CA_DEPT_RESP, c.CA_SUMMARY, c.CA_PN_COST, "
                    + "c.CA_QTY_NC, c.CA_LOT_QTY, c.CA_QTY_INSP, c.CA_DATE_CREAT, c.CA_PO, c.CA_LN, "
                    + "c.CA_REC_NUM, c.CA_INSPECTOR, c.CA_SUP_PN, c.CA_DRAW_NUM, c.CA_DRAW_REV, "
                    + "COALESCE(c.CA_EXTENSION, c.CA_DATE_REQ) as CA_DATE_REQ, c.CA_DATE_EFF, c.CA_D_ANSWER, "
                    + "c.CA_FLW_ACTION_DUE, c.CA_TYPE, c.CA_ACTION_REQ, c.CA_BUYER, c.CA_COMMODITY, "
                    + "c.CA_CONTRACT, c.CA_PROJECT, c.CA_PRIORITY, c.CA_PO_OR_MO, c.CA_REV, c.CA_REF_NCR, "
                    + "c.CA_ACTION_BY, c.CA_EFFECTIVITY, c.CA_EFFECT_UNIT, c.CA_EFFECT_QTY, c.CA_REIN_OH, c.CA_REIN_ACC, "
                    + "c.CA_REIN_DISCR, c.CA_FLW_OK, c.CA_FLW_DATE, c.CA_FLW_WHO, c.FOLLOWUP_MTSN, c.CA_EXTENSION, c.CA_NCR_FLAG, "
                    + "c.CA_NCNUMBER, c.FACTORY_CODE, c.CA_FACTORY_CODE, c.CA_LOCATION, c.CA_PN_REV, c.CA_PROGRAMCODE, c.TYPE_REV, "
                    + "c.WHO_MODIFIED, c.DATE_MODIFIED, c.FLW_WHO_MODIFIED, c.FLW_DATE_MODIFIED, c.PROCESS_DATE_DIS, "
                    + "c.PROCESS_DATE_CCA, c.PROCESS_DATE_APPR, c.PROCESS_DATE_FLW, c.PROCESS_DATE_CLS, c.MOD_LINK_FROM, "
                    + "c.MOD_LINK_SN, c.NEXT_ESC_DATE, c.LAST_ESC_LOGINID, c.PLANNER, c.ATTACH_GRP_FLW, c.POPUP_COMPLETE_IDN, "
                    + "c.POPUP_COMPLETE_FLW, c.DATE_IDENTIFIED, c.BUSINESS_UNIT, c.REVISION, c.IS_FOLLOWUP_TEXT_REVISED, "
                    + "c.CA_END_ITEM_SN, c.CUSTOMER_NUMBER, c.APPROVAL_MTSN, c.ATTACH_GRP_APPR, c.LOT_NUMBER, c.TASK_PLAN_COMPLETE, "
                    + "c.WORK_ORDER, c.CA_MODEL_NUMBER, c.WORK_CENTER, c.FRACAS_IDENTIFIER, c.DATE_RESPONSE_RECEIVED, "
                    + "c.IS_IDENT_POPUP_REVISED, c.IS_FOLLOWUP_POPUP_REVISED, c.IS_FOLLOWUP_ATTACHMENT_REVISED, c.IS_APPROVAL_TEXT_REVISED, "
                    + "c.IS_APPROVAL_ATTACHMENT_REVISED, c.PCA_VERIFIED_BY, c.DATE_PCA_VERIFIED, c.EFFECT_VERIFIED, c.EFFECT_VERIFIED_BY, "
                    + "c.DATE_EFFECT_VERIFIED, c.EFFECT_MTSN, c.EFFECT_ATTACHMENT_GRP, c.IS_EFFECT_TEXT_REVISED, "
                    + "c.IS_EFFECT_ATTACHMENT_REVISED, c.PCA_EFFECTIVITY_VERIFIED, c.SITE_CODE, c.REPEAT_DISCREPANCY, c.CUSTOMER_CANUMBER, "
                    + "c.CA_PART_CRITICALITY, c.MFG_PART_NUMBER, c.CUSTOMER_DUE_DATE, c.DATE_SUBMIT_TO_CUST, c.PRODUCT_GROUP, "
                    + "c.PRODUCT_SUBGROUP, c.ESCSN, c.FIRST_PASS_YIELD, c.FIRST_PASS_APPROVAL_DATE, c.WORK_SUPERVISOR, c.CA_DOCUMENT_PRIORITY, "
                    + "c.SALES_ORDER_NUMBER, c.SALES_ORDER_LINE_NUMBER, c.CORRECT_PK ");
//            sql.append("FROM CORRECT c, CALINE_CA_CO, CA_TYPE_HIST ");
//            sql.append("WHERE (c.CA_TYPE=CA_TYPE_HIST.TYPE (+)) ");
//            sql.append("AND (c.TYPE_REV=CA_TYPE_HIST.TYPE_REV (+)) ");
//            sql.append("AND (c.BUSINESS_UNIT=CA_TYPE_HIST.BUSINESS_UNIT (+)) ");
//            sql.append("AND (c.CASN=CALINE_CA_CO.CASN (+)) ");
//            sql.append("AND (c.BUSINESS_UNIT=CALINE_CA_CO.BUSINESS_UNIT(+)) ");

            sql.append(" FROM CORRECT c ");
            sql.append(" join CA_TYPE_HIST on c.CA_TYPE = CA_TYPE_HIST.TYPE ");
            sql.append(" AND c.TYPE_REV = CA_TYPE_HIST.TYPE_REV ");
            sql.append(" AND c.BUSINESS_UNIT = CA_TYPE_HIST.BUSINESS_UNIT ");
            sql.append(" join CALINE_CA_CO on c.CASN = CALINE_CA_CO.CASN ");
            sql.append(" AND c.BUSINESS_UNIT = CALINE_CA_CO.BUSINESS_UNIT ");
            sql.append(" AND (c.BUSINESS_UNIT = :BUSINESS_UNIT) ");
            //Now we append additional filters based on session information:
            if (aRequest.getCustomer() != null) {
                sql.append(" where (c.CUSTOMER_NUMBER = :CUST_NUM)");
            }
            if (aRequest.getSupplier() != null) {
                sql.append(" AND (c.CA_SUPPLIER = :SUPPLIER)");

                if (aRequest.getActivateSupplierBySiteCode() && aRequest.getSiteCode() != null) {
                    sql.append(" AND (c.SITE_CODE = :SUPPLIER_SITE) ");
                }

                sql.append(" AND (c.CA_WHO_RESP = :CA_WHO_RESP ");
                sql.append(" OR CA_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T' ");
                sql.append(" OR (CALINE_CA_CO.CAUSE_CODE IN ");
                sql.append(" (SELECT CAUSE_CODE FROM G_CAUSE_CODES ");
                sql.append(" WHERE ALLOW_PORTAL_VIEW = 'T' ");
                sql.append(" OR CHARGE_V = 'T'))) ");
            }
            if (allowedTypes != null && !allowedTypes.isEmpty()) {
                sql.append(" AND (c.CA_TYPE in (:CA_TYPES)) ");
            } else {
                sql.append(" AND (c.CA_TYPE = '999') ");
            }

            switch (aRequest.getRecordStatus()) {
                case Open:
                    sql.append(" AND (NOT(c.CA_STATUS IN ('CLS','VD'))) ");
                    break;
                case ClosedInLast365:
                    sql.append(" AND (c.CA_STATUS = 'CLS') AND (PROCESS_DATE_CLS >= :DATE) ");
                    break;
                case All:
                    sql.append(" AND (NOT c.CA_STATUS = 'VD') ");
                    break;
                default://Do nothing.
            }
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.addEntity(Correct.class);
            //Set up the sql bindings:
            query.setParameter("BUSINESS_UNIT", aRequest.getBusinessUnit());

            if (aRequest.getCustomer() != null) {
                query.setParameter("CUST_NUM", aRequest.getCustomer());
            }

            if (aRequest.getSupplier() != null) {
                query.setParameter("SUPPLIER", aRequest.getSupplier());
                query.setParameter("CA_WHO_RESP", aRequest.getLoginId());

                if (aRequest.getSiteCode() != null) {
                    query.setParameter("SUPPLIER_SITE", aRequest.getSiteCode());
                }
            }

            if (allowedTypes != null && !allowedTypes.isEmpty()) {
                query.setParameterList("CA_TYPES", allowedTypes);
            }

            if (aRequest.getRecordStatus().toString().compareToIgnoreCase("ClosedInLast365") == 0) {
                Calendar calendar = Calendar.getInstance(); // this would default to now
                calendar.add(Calendar.DAY_OF_YEAR, -365);
                query.setParameter("DATE", calendar.getTime());
            }

            List correctiveActions = query.list();
            return correctiveActions;
        } catch (Exception e) {
            throw e;
        }
    }
    
    public List<Correct> getCorrectiveActionList(FindFormCorrectiveActionRequestDTO req) {
        
        List<Correct> queryResponse = new ArrayList<>();

        if(req.getBusinessUnit() != null) {
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT CORRECT.* ");
            sql.append("FROM CORRECT CORRECT ");
            sql.append("WHERE CORRECT.BUSINESS_UNIT = :businessUnit ");
            if(req.getNcTypeToLimitTo() != null) {
                sql.append("AND CORRECT.CA_TYPE IN (SELECT REL.CA_TYPE ");
                sql.append("FROM NC_TYPE_CA_TYPE_REL REL ");
                sql.append("WHERE REL.BUSINESS_UNIT = :businessUnit ");
                sql.append("AND REL.NC_TYPE = :ncTypeToLimitTo) ");
            }
            if(req.getCaNumber() != null) {
                sql.append("AND CORRECT.CANUMBER like :caNumber ");
            }
            if(req.getPartNumber() != null) {
                sql.append("AND CORRECT.CA_PN like :partNumber ");
            }
            if(req.getReceiverNumber() != null) {
                sql.append("AND CORRECT.CA_REC_NUM like :receiverNumber ");
            }
            if(req.getWorkOrder() != null) {
                sql.append("AND CORRECT.WORK_ORDER like :workOrder ");
            }
            if(req.getSupplier() != null) {
                sql.append("AND CORRECT.CA_SUPPLIER like :supplier ");
            }
            if(req.getSummary() != null) {
                sql.append("AND CORRECT.CA_SUMMARY like :summary ");
            }
            if(req.getCommodityCode() != null) {
                sql.append("AND CORRECT.CA_COMMODITY like :commodityCode ");
            }
            if(req.getFactoryCode() != null) {
                sql.append("AND CORRECT.CA_FACTORY_CODE like :factoryCode ");
            }
            if(req.getLocationCode() != null) {
                sql.append("AND CORRECT.CA_LOCATION like :locationCode ");
            }
            if(req.getCustomer() != null) {
                sql.append("AND CORRECT.CUSTOMER_NUMBER like :customer ");
            }
            if(req.getDateCreated() != null) {
                sql.append("AND CAST(CORRECT.CA_DATE_CREAT AS DATE) = :dateCreated ");
            }
            if(req.getDateClosed() != null) {
                sql.append("AND CAST(CORRECT.PROCESS_DATE_CLS AS DATE) = :dateClosed ");
            }
            if(req.getDateModified() != null) {
                sql.append("AND CAST(CORRECT.DATE_MODIFIED AS DATE) = :dateModified ");
            }
            if(req.getProject() != null) {
                sql.append("AND CORRECT.CA_PROJECT like :project ");
            }
            if(req.getProgramCode() != null) {
                sql.append("AND CORRECT.CA_PROGRAMCODE like :programCode ");
            }
            if(req.getPartCriticalityCode() != null) {
                sql.append("AND CORRECT.CA_PART_CRITICALITY like :partCriticalityCode ");
            }
            if(req.getProductGroup() != null) {
                sql.append("AND CORRECT.PRODUCT_GROUP like :productGroup ");
            }
                
            sql.append("ORDER BY CORRECT.CASN, CORRECT.CANUMBER \n");

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            
            query.setParameter("businessUnit", req.getBusinessUnit());
            if(req.getNcTypeToLimitTo() != null) {
                query.setParameter("ncTypeToLimitTo", req.getNcTypeToLimitTo());
            }
            if(req.getCaNumber() != null) {
                query.setParameter("caNumber", req.getCaNumber());
            }
            if(req.getPartNumber() != null) {
                query.setParameter("partNumber", req.getPartNumber());
            }
            if(req.getReceiverNumber() != null) {
                query.setParameter("receiverNumber", req.getReceiverNumber());
            }
            if(req.getWorkOrder() != null) {
                query.setParameter("workOrder", req.getWorkOrder());
            }
            if(req.getSupplier() != null) {
                query.setParameter("supplier", req.getSupplier());
            }
            if(req.getSummary() != null) {
                query.setParameter("summary", req.getSummary());
            }
            if(req.getCommodityCode() != null) {
                query.setParameter("commodityCode", req.getCommodityCode());
            }
            if(req.getFactoryCode() != null) {
                query.setParameter("factoryCode", req.getFactoryCode());
            }
            if(req.getLocationCode() != null) {
                query.setParameter("locationCode", req.getLocationCode());
            }
            if(req.getCustomer() != null) {
                query.setParameter("customer", req.getCustomer());
            }
            if(req.getDateCreated() != null) {
                query.setParameter("dateCreated", req.getDateCreated());
            }
            if(req.getDateClosed() != null) {
                query.setParameter("dateClosed", req.getDateClosed());
            }
            if(req.getDateModified() != null) {
                query.setParameter("dateModified", req.getDateModified());
            }
            if(req.getProject() != null) {
                query.setParameter("project", req.getProject());
            }
            if(req.getProgramCode() != null) {
                query.setParameter("programCode", req.getProgramCode());
            }
            if(req.getPartCriticalityCode() != null) {
                query.setParameter("partCriticalityCode", req.getPartCriticalityCode());
            }
            if(req.getProductGroup() != null) {
                query.setParameter("productGroup", req.getProductGroup());
            }
            query.addEntity(Correct.class);
            queryResponse = query.list();
        }
        return queryResponse;
    }
    
    public CorrectiveActionVerifyResponseDTO verifyCorrectiveAction(CorrectiveActionVerifyRequestDTO req) {
        CorrectiveActionVerifyResponseDTO response = new CorrectiveActionVerifyResponseDTO();
        
        if(req.getBusinessUnit() != null) {
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT CORRECT.CANUMBER \n");
            if(req.getNcTypeToLimitTo() != null) {
                sql.append(", (SELECT (CASE COUNT(REL.CA_TYPE) WHEN 0 THEN 'F' ELSE 'T' END) AS COL ");
                sql.append("FROM NC_TYPE_CA_TYPE_REL REL ");
                sql.append("WHERE REL.BUSINESS_UNIT = :businessUnit ");
                sql.append("AND REL.CA_TYPE = CORRECT.CA_TYPE ");
                sql.append("AND REL.NC_TYPE = :ncTypeToLimitTo) AS IN_NC_TYPE_TO_CA_TYPE_RELATION ");
            }
            sql.append("FROM CORRECT CORRECT ");
            sql.append("WHERE CORRECT.BUSINESS_UNIT = :businessUnit ");
            sql.append("AND CORRECT.CA_STATUS <> 'VD' ");
            sql.append("AND CORRECT.CANUMBER = :caNumber ");
            sql.append("ORDER BY CORRECT.CASN \n");

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            
            query.setParameter("businessUnit", req.getBusinessUnit());
            if(req.getNcTypeToLimitTo() != null) {
                query.setParameter("ncTypeToLimitTo", req.getNcTypeToLimitTo());
            }
            query.setParameter("caNumber", req.getCaNumber());
            
            List<Object[]> queryResponse = query.list();
            
            response.setFound(queryResponse.size() > 0);
            response.setInNcTypeToCaTypeRelation(req.getNcTypeToLimitTo() == null);
            
            if(req.getNcTypeToLimitTo() != null){
                for (Object[] item : queryResponse) {
                    if(req.getNcTypeToLimitTo() != null && item[1] != null && "T".equals(item[1].toString())) {
                        response.setInNcTypeToCaTypeRelation(true);
                        break;
                    }
                }
            }
        }
        
        return response;
    }
    
    public CaLinkedDocumentInsertResponseDTO insertCaLinkedDocument(CaLinkedDocumentInsertRequestDTO req) {
        CaLinkedDocumentInsertResponseDTO response = new CaLinkedDocumentInsertResponseDTO();
        
        if(req.getBusinessUnit() != null && req.getModLinkFrom() != null && req.getModLinkSn() != null && req.getModLinkNum() != null && req.getIsMaster() != null) {
            StringBuilder sql;
            NativeQuery query;
            
            Session session = sessionFactory.getCurrentSession();

            BigDecimal caSn;

            if (req.getCaNumber() != null) {
                sql = new StringBuilder(512);
                sql.append("SELECT CASN FROM CORRECT WHERE CANUMBER = :caNumber");
                query = session.createNativeQuery(sql.toString());
                query.setParameter("caNumber", req.getCaNumber());
                List<Object> queryResponse = query.list();
                if (queryResponse.size() > 0) {
                    caSn = (BigDecimal) (queryResponse.get(0));
                } else {
                    caSn = null;
                }
            } else {
                caSn = req.getCaSn();
            }
            
            BigDecimal oldCaSn;
            
            if(req.getOldCaNumber() != null) {
                sql = new StringBuilder(512);
                sql.append("SELECT CASN FROM CORRECT WHERE CANUMBER = :oldCaNumber");
                query = session.createNativeQuery(sql.toString());
                query.setParameter("oldCaNumber", req.getOldCaNumber());
                List<Object> queryResponse = query.list();
                if (queryResponse.size() > 0) {
                    oldCaSn = (BigDecimal) (queryResponse.get(0));
                } else {
                    oldCaSn = null;
                }
            } else {
                oldCaSn = req.getOldCaSn();
            }
            
            boolean doInsert = caSn != null;
            
            if (oldCaSn == null && caSn != null) {
                sql = new StringBuilder(512);
                sql.append("SELECT CASN FROM CA_LINKED_DOCUMENTS ");
                sql.append("WHERE CASN = :caSn ");
                sql.append("AND MOD_LINK_FROM = :modLinkFrom ");
                sql.append("AND MOD_LINK_SN = :modLinkSn ");
                sql.append("AND BUSINESS_UNIT = :businessUnit");
                query = session.createNativeQuery(sql.toString());
                query.setParameter("caSn", caSn);
                query.setParameter("modLinkFrom", req.getModLinkFrom());
                query.setParameter("modLinkSn", req.getModLinkSn());
                query.setParameter("businessUnit", req.getBusinessUnit());
                List<Object> queryResponse = query.list();
                doInsert = queryResponse.size() == 0;
            } else if(oldCaSn != null) {
                sql = new StringBuilder(512);
                sql.append("DELETE FROM CA_LINKED_DOCUMENTS ");
                sql.append("WHERE CASN = :oldCaSn ");
                sql.append("AND MOD_LINK_FROM = :modLinkFrom ");
                sql.append("AND MOD_LINK_SN = :modLinkSn ");
                sql.append("AND BUSINESS_UNIT = :businessUnit");
                query = session.createNativeQuery(sql.toString());
                query.setParameter("oldCaSn", oldCaSn);
                query.setParameter("modLinkFrom", req.getModLinkFrom());
                query.setParameter("modLinkSn", req.getModLinkSn());
                query.setParameter("businessUnit", req.getBusinessUnit());
                query.executeUpdate();
            }

            if(doInsert) {
                sql = new StringBuilder(512);
                sql.append("INSERT INTO CA_LINKED_DOCUMENTS ");
                sql.append("(CASN, MOD_LINK_FROM, MOD_LINK_SN, MOD_LINK_NUM, ISMASTER, BUSINESS_UNIT) ");
                sql.append("VALUES (:caSn, :modLinkFrom, :modLinkSn, :modLinkNum, :isMaster, :businessUnit)");
                query = session.createNativeQuery(sql.toString());
                query.setParameter("caSn", caSn);
                query.setParameter("modLinkFrom", req.getModLinkFrom());
                query.setParameter("modLinkSn", req.getModLinkSn());
                query.setParameter("modLinkNum", req.getModLinkNum());
                query.setParameter("isMaster", req.getIsMaster());
                query.setParameter("businessUnit", req.getBusinessUnit());
                query.executeUpdate();
            }
        }
        
        return response;

    }

    @Transactional
    public Map<Long, List<CAListResultDTO>> queryRiListPagination(List<String> suppliers, String customer, String businessUnit, List<String> buList,
                                                            List<String> caTypes, QueryOptionsDTO qOptions, int limit, Map<String,
            Set<String>> supplierSiteCodeMap, String loginId, boolean isSupplierRestricted, boolean siteCodeActivated, Map<String, String> loadOptions, Boolean exportingData, Boolean hasRestrictedSupplier){


        Session session = sessionFactory.getCurrentSession();
        Map<Long, List<CAListResultDTO>> resultDTOMap = new HashMap<>();
        List<CAListResultDTO> records = new ArrayList<>();
        Long skipRows = 0L;
        Long takeRows = 0L;
        Long totalCount = 0L;
        String filterString = "";
        String lockString = "";
        String currentDate = "";

        if(loadOptions == null) {
            loadOptions = new HashMap<>();
        }

        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }
        if (loadOptions.containsKey("filter")) {
            Map<String, Map<String,String>> columnMapping = CARecordColumns.toMap();
            filterString = paginationUtilDAO.getFilterString(loadOptions.get("filter"), columnMapping);
        }
        if (loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        } else {
            currentDate = "SYSDATE";
        }

        if(businessUnit != null){
            StringBuilder sql = new StringBuilder(4096);
            sql.append("With  "+ NEW_LINE_SEPARATOR);
            CteQueryResponseDTO businessUnitsCte = paginationUtilDAO.getBusinessUnitsCTE("BusinessUnits", lockString);
            sql.append(businessUnitsCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            CteQueryResponseDTO countryCodesByLoginIdCte = PaginationUtilDAO.getCountryCodeByLoginIdCTE("CountryCodesByLoginId", lockString);
            sql.append(countryCodesByLoginIdCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            CteQueryResponseDTO itemMasterCte = PaginationUtilDAO.getItemMastersCTE("ItemMasterInfo", lockString, "IP_RECORD", "PART_NUMBER", false, businessUnitsCte.getCteName());
            sql.append(itemMasterCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            CteQueryResponseDTO securityGroupCte = paginationUtilDAO.getSecurityGroupInfoCTE("SecurityGroupInfo", lockString);
            sql.append(securityGroupCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            CteQueryResponseDTO exportControlActiveCte = paginationUtilDAO.getExportControlActiveCTE("ExportControlActive", lockString);
            sql.append(exportControlActiveCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            CteQueryResponseDTO exportLicenseCte = paginationUtilDAO.getExportLicensesCTE("ExportLicenses", lockString, currentDate, businessUnitsCte.getCteName());
            sql.append(exportLicenseCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            CteQueryResponseDTO finalRiListCTE = new CteQueryResponseDTO();
            CteQueryResponseDTO initialInspectionListCTE = getBaseSelectCAList("InitialCAListCTE", lockString, qOptions, buList.get(0), customer, filterString, isSupplierRestricted,
                       supplierSiteCodeMap, loginId, siteCodeActivated, filterString);
            sql.append(initialInspectionListCTE.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            finalRiListCTE = initialInspectionListCTE;

            CteQueryResponseDTO exportUnrestrictedInspectionListCte = getCaListAfterFilteringExportUnrestrictedCTE(lockString, finalRiListCTE.getCteName(), itemMasterCte.getCteName(), exportControlActiveCte.getCteName(),
                    securityGroupCte.getCteName(), countryCodesByLoginIdCte.getCteName(), exportLicenseCte.getCteName());

            CteQueryResponseDTO finalCaListCte = exportUnrestrictedInspectionListCte;
            CteQueryResponseDTO causeCodeLineDataCte = null;
            CteQueryResponseDTO caRecordsWithCauseCodeAccessCte = null;
            boolean applyCauseCodeFiltering = hasRestrictedSupplier && !isSupplierRestricted;
            if (applyCauseCodeFiltering) {
                causeCodeLineDataCte = getCaCauseCodePortableParametersCTE(lockString, exportUnrestrictedInspectionListCte.getCteName());
                caRecordsWithCauseCodeAccessCte = getCaRecordsWithCauseCodeAccessCTE(lockString, causeCodeLineDataCte.getCteName(), exportUnrestrictedInspectionListCte.getCteName());
                finalCaListCte = caRecordsWithCauseCodeAccessCte;
            }

            sql.append(exportUnrestrictedInspectionListCte.getQueryString() + NEW_LINE_SEPARATOR);

            if (applyCauseCodeFiltering) {
                sql.append(COMMA_DELIMITER + NEW_LINE_SEPARATOR);
                sql.append(causeCodeLineDataCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
                sql.append(caRecordsWithCauseCodeAccessCte.getQueryString() + NEW_LINE_SEPARATOR);
            }
            finalRiListCTE = finalCaListCte;

            final String queryAlias = "PR";
            sql.append(paginationUtilDAO.getPaginatedResultsQueryString(finalRiListCTE.getCteName(), queryAlias));

            if (isListNullOrEmpty(sortOptions)) {
                sql.append(" ORDER BY " + queryAlias + ".CASN DESC \n");
            } else {
                for (int i = 0; i< sortOptions.size(); i++) {
                    String sortSelector = sortOptions.get(i).getLeft();
                    String sortOrder = sortOptions.get(i).getRight();
                    Map<String, String> columnInfo = CARecordColumns.getMappedColumn(sortSelector);
                    if (columnInfo == null) {
                        columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
                    }
                    sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, "PR", i == 0));
                    sql.append("\n");
                }
            }

            if(exportingData != null && !exportingData) {
                paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
            }

            NativeQuery query = session.createNativeQuery(sql.toString());
            if(!isNull(customer) && !customer.isEmpty()) {
                query.setParameter("customer", customer);
            }
            if(caTypes.isEmpty()){
                caTypes.add("");
            }
            query.setParameterList("caTypes", caTypes);
            query.setParameter("businessUnit", businessUnit);
            query.setParameterList("buList", buList);
            Map<String, List> vars = qOptions.getLists();
            for ( String key : vars.keySet() ) {
                query.setParameterList(key, vars.get(key));
            }
            Map<String, Date> dates = qOptions.getDates();
            for ( String key : dates.keySet() ) {
                query.setParameter(key, dates.get(key));
            }

            query.setParameter("loginId", loginId);
            if(exportingData != null && !exportingData) {
                query.setParameter("skipRows", skipRows);
                if(takeRows != null && takeRows > 0) {
                    query.setParameter("takeRows", takeRows);
                }
            }
            List<Object[]> queryResponse = query.list();
            for(Object item[] : queryResponse) {
                CAListResultDTO newRec = arrayToCARecord( item, qOptions.getSelects());
                records.add( newRec );
            }
            totalCount = records.size() > 0 ? records.get(0).getTotalCount() : 0;
        }
        resultDTOMap.put(totalCount, records);

        return resultDTOMap;
    }

    private CAListResultDTO arrayToCARecord(Object item[], List<SelectDTO> selects){
        CAListResultDTO ca = new CAListResultDTO();
        int i = 0;
        ca.setSiteCode((String) item[i++]);
        ca.setBusinessUnit((String) item[i++]);
        ca.setCaType((String) item[i++]);
        ca.setCanumber((String) item[i++]);
        ca.setCaStatus((String) item[i++]);
        ca.setMfgPartNumber((String) item[i++]);
        ca.setCaDateCreat((Date) item[i++]);
        ca.setCaDateReq((Date) item[i++]);
        ca.setCaSummary((String) item[i++]);
        long casn = ((BigDecimal) item[i++]).longValue();
        ca.setCasn(casn);
        long typeRev = ((BigDecimal) item[i++]).longValue();
        ca.setTypeRev(typeRev);
        ca.setCaPn((String) item[i++]);
        ca.setCaPo((String) item[i++]);
        ca.setCaLn((item[i] != null) ? ((BigDecimal) item[i]).longValue() : null);
        i++;
        ca.setReleaseNum((item[i] != null) ? ((BigDecimal) item[i]).longValue() : null);
        i++;
        ca.setRevision(((BigDecimal) item[i++]).longValue());
        ca.setWhoModified((String) item[i++]);
        ca.setDateModified((Date) item[i++]);
        ca.setCaWhoResp((String) item[i++]);
        if(item[i] instanceof Character) {
            ca.setCaSupplier(Character.toString((char) item[i]));
        } else {
            ca.setCaSupplier((String) item[i]);
        }
        i++;
        ca.setProcessDateCls((Date) item[i++]);
        ca.setCustomerNumber((String) item[i++]);
        ca.setCaQtyNc((BigDecimal) item[i++]);
        ca.setCaLotQty((BigDecimal) item[i++]);
        ca.setCaQtyInsp((BigDecimal) item[i++]);
        ca.setDateIdentified((Date) item[i++]);
        ca.setWorkOrder((String) item[i++]);
        ca.setCaInspector((String) item[i++]);
        ca.setCaSupPn((String) item[i++]);
        ca.setDateResponseReceived((Date) item[i++]);
        ca.setCaFlwActionDue((Date) item[i++]);
        ca.setCaCommodity((String) item[i++]);
        ca.setCaContract((String) item[i++]);
        ca.setCaProject((String) item[i++]);
        ca.setCaPriority((String) item[i++]);
        ca.setCaNcnumber((String) item[i++]);
        ca.setCaActionBy((Date) item[i++]);
        ca.setCaDateEff((Date) item[i++]);
        ca.setCaEffectUnit((String) item[i++]);
        ca.setCaFlwOk((String) item[i++]);
        ca.setCaFlwDate((Date) item[i++]);
        ca.setCaExtension((Date) item[i++]);
        ca.setCaFactoryCode((String) item[i++]);
        ca.setCaLocation((String) item[i++]);
        ca.setCaPnRev((String) item[i++]);
        ca.setCaProgramcode((String) item[i++]);
        ca.setRepeatDiscrepancy((String) item[i++]);
        ca.setPlanner((String) item[i++]);
        ca.setFlwWhoModified((String) item[i++]);
        ca.setFlwDateModified((Date) item[i++]);
        ca.setAssignedToName(StringHelper.getConcatenatedString((String) item[i++], (String) item[i++]));
        ca.setAuthorName(StringHelper.getConcatenatedString((String) item[i++], (String) item[i++]));
        ca.setSupplierName((String) item[i++]);
        ca.setCustomerName((String) item[i++]);
        ca.setPartDescription((String) item[i++]);
        ca.setPartOnHold((String) item[i++]);
        ca.setTotalDelayMin(!isNull(item[i]) ? Long.parseLong((item[i]).toString()) : 0);
        i++;
        ca.setNewCaLetter((String) item[i++]);
        ca.setCaCategory((String) item[i++]);
        ca.setCaCategoryDesc((String) item[i++]);
        ca.setProcessCode((String) item[i++]);
        ca.setProcessDesc((String) item[i++]);
        ca.setDefectLocation((String) item[i++]);
        ca.setD2ProblemDefined((String) item[i++]);
        ca.setEraImplemented((String) item[i++]);
        ca.setEraPerformedBy((String) item[i++]);
        ca.setDateEraComplete((Date) item[i++]);
        ca.setContainImplemented((String) item[i++]);
        ca.setContainPerformedBy((String) item[i++]);
        ca.setDateContainComplete((Date) item[i++]);
        ca.setDateContainmentDue((Date) item[i++]);
        ca.setWcaCaLetter((String) item[i++]);
        ca.setCauseCode((String) item[i++]);
        ca.setCauseLongDesc((String) item[i++]);
        ca.setCorrectCode((String) item[i++]);
        ca.setCorrectLongDesc((String) item[i++]);
        ca.setActionDueDate((Date) item[i++]);
        ca.setCostOfQuality(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
        i++;
        ca.setDetailTaskPlanReq((String) item[i++]);
        ca.setPreventiveAction((String) item[i++]);
        ca.setCorrectiveAction((String) (item[i++] + ""));
        ca.setWcaFirstPassYield((String) item[i++]);
        ca.setWcaFirstPassApprovalDate((Date) item[i++]);
        ca.setRcaDefined((String) item[i++]);
        ca.setRcaPerformedBy((String) item[i++]);
        ca.setDateRcaDefined((Date) item[i++]);
        ca.setPcaDefined((String) item[i++]);
        ca.setPcaPerformedBy((String) item[i++]);
        ca.setDatePcaDefined((Date) item[i++]);
        ca.setHumanFactorContribution((String) item[i++]);
        ca.setHumanFactorCategory((String) item[i++]);
        ca.setSubtierSupplier((String) item[i++]);
        ca.setWclCaLetter((String) item[i++]);
        ca.setTeamRecognized((String) item[i++]);
        ca.setTeamRecognizedBy((String) item[i++]);
        ca.setDateTeamRecognized((Date) item[i++]);
        ca.setCaDeptResp((String) item[i++]);
        ca.setCaModelNumber((String) item[i++]);
        ca.setCaDrawNum((String) item[i++]);
        ca.setCaDrawRev((String) item[i++]);
        ca.setCaEffectQty(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
        i++;
        ca.setCaReinOh(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
        i++;
        ca.setCaReinAcc(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
        i++;
        ca.setCaReinDiscr(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
        i++;
        ca.setCaFlwWho((String) item[i++]);
        ca.setCustomerDueDate((Date) item[i++]);
        ca.setDateSubmitToCust((Date) item[i++]);
        ca.setModLinkFrom((String) item[i++]);
        ca.setModLinkSn(!isNull(item[i]) ? Long.valueOf((item[i]).toString()) : null);
        i++;
        ca.setCaEndItemSn((String) item[i++]);
        ca.setFracasIdentifier((String) item[i++]);
        ca.setNextEscDate((Date) item[i++]);
        ca.setLastEscLoginid((String) item[i++]);
        ca.setCustomerCanumber((String) item[i++]);
        ca.setCaPartCriticality((String) item[i++]);
        ca.setProductGroup((String) item[i++]);
        ca.setProductSubgroup((String) item[i++]);
        ca.setWorkSupervisor((String) item[i++]);
        ca.setLotNumber((String) item[i++]);
        ca.setFirstPassYield((String) item[i++]);
        ca.setFirstPassApprovalDate((Date) item[i++]);
        ca.setWorkCenter((String) item[i++]);
        ca.setPcaEffectivityVerified((String) item[i++]);
        ca.setPcaVerifiedBy((String) item[i++]);
        ca.setDatePcaVerified((Date) item[i++]);
        ca.setEffectVerified((String) item[i++]);
        ca.setEffectVerifiedBy((String) item[i++]);
        ca.setDateEffectVerified((Date) item[i++]);
        ca.setCaDocumentPriority((String) item[i++]);
        ca.setSalesOrderNumber((String) item[i++]);
        ca.setSalesOrderLineNumber((String) item[i++]);
        ca.setTotalCostIncurred(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
        i++;
        ca.setTotalCostRecovered(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
        i++;
        ca.setRecoveryPct(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
        i++;
        ca.setWorkCenterDesc((String) item[i++]);
        ca.setProprietary((String) item[i++]);
        ca.setCountryCode((String) item[i++]);
        ca.setOwner((String) item[i++]);
        ca.setProcessDateAppr((Date) item[i++]);
        ca.setDateEffectivenessDue((Date) item[i++]);
        ca.setCaProjectDesc((String) item[i++]);
        ca.setEffectMtsn(!isNull(item[i]) ? Long.parseLong((item[i]).toString()) : null);
        i++;
        ca.setCaBuyer((String) item[i++]);
        // additional fields?
        List<CustomDataDTO> addFields = new ArrayList<>();
        if (!selects.isEmpty()) {
            for ( SelectDTO s : selects ) {
                CustomDataDTO data = new CustomDataDTO();
                data.setName(s.getSelectAs());
                data.setDisplayName(s.getDisplayKey());
                data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i],ca.getBusinessUnit()));
                addFields.add(data);
                i++;
            }
        }
        ca.setAdditionalFields(addFields);
        if(!isNull(item[i])){
            ca.setTotalCount(((Number) item[i]).longValue());
        }
        return ca;
    }

    public CteQueryResponseDTO getCaListAfterFilteringExportUnrestrictedCTE(String lockString, String caListResultCte,
                                                                            String itemMasterInfoCte, String exportControlActiveCte,
                                                                            String securityGroupCte, String countryCodesByLoginIdCte,
                                                                            String exportLicenseCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "CaListAfterFilteringExportUnrestrictedCte";
        sql.append(" " + cteName + " AS ( \n");
        sql.append("    SELECT caRecord.* \n");
        sql.append("    FROM " + caListResultCte + " caRecord " + lockString + "\n");
        sql.append("    LEFT JOIN " + itemMasterInfoCte + " IMI " + lockString + " ON (caRecord.CA_PN = IMI.PART_NUMBER) \n");
        sql.append("    CROSS APPLY " + exportControlActiveCte + " ECA " + lockString + " \n");
        sql.append("    WHERE  1 = 1 \n");
        // apply export control and proprietary logic
        sql.append(" AND " + exportLicenseDAO.filterExportUnrestrictedQueryString(lockString, "IMI",
                exportControlActiveCte, securityGroupCte, countryCodesByLoginIdCte, exportLicenseCte));
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }


    public CteQueryResponseDTO getBaseSelectCAList(String cteName, String lockString, QueryOptionsDTO qOptions, String businessUnit, String customer, String filterStrin, boolean isSupplierRestricted,
                                                   Map<String, Set<String>> supplierSiteCodeMap,
                                                   String loginid,
                                                   boolean siteCodeActivated, String filterString){


        List<SelectDTO> selects = qOptions.getSelects();

        StringBuilder sql = new StringBuilder(512);
        sql.append(" " + cteName + " AS (\n");
        sql.append("SELECT DISTINCT CORRECT.SITE_CODE, CORRECT.BUSINESS_UNIT, CORRECT.CA_TYPE, \n");
        sql.append("CORRECT.CANUMBER, CORRECT.CA_STATUS, CORRECT.MFG_PART_NUMBER, \n");
        sql.append("CORRECT.CA_DATE_CREAT, CORRECT.CA_DATE_REQ, CORRECT.CA_SUMMARY, \n");
        sql.append("CORRECT.CASN, CORRECT.TYPE_REV, CORRECT.CA_PN, CORRECT.CA_PO, \n");
        sql.append("CORRECT.CA_LN, CORRECT.RELEASE_NUM, CORRECT.REVISION, \n");
        sql.append("CORRECT.WHO_MODIFIED, CORRECT.DATE_MODIFIED, CORRECT.CA_WHO_RESP, \n");
        sql.append("CORRECT.CA_SUPPLIER, CORRECT.PROCESS_DATE_CLS, \n");
        sql.append("CORRECT.CUSTOMER_NUMBER, \n"); // 21
        sql.append("CORRECT.CA_QTY_NC, \n");
        sql.append("CORRECT.CA_LOT_QTY, \n");
        sql.append("CORRECT.CA_QTY_INSP, \n");
        sql.append("CORRECT.DATE_IDENTIFIED, \n");
        sql.append("CORRECT.WORK_ORDER, \n");
        sql.append("CORRECT.CA_INSPECTOR, \n");
        sql.append("CORRECT.CA_SUP_PN, \n");
        sql.append("CORRECT.DATE_RESPONSE_RECEIVED, \n");
        sql.append("CORRECT.CA_FLW_ACTION_DUE, \n");
        sql.append("CORRECT.CA_COMMODITY, \n");  // 31
        sql.append("CORRECT.CA_CONTRACT, \n");
        sql.append("CORRECT.CA_PROJECT, \n");
        sql.append("CORRECT.CA_PRIORITY, \n");
        sql.append("CORRECT.CA_NCNUMBER, \n");
        sql.append("CORRECT.CA_ACTION_BY, \n");
        sql.append("CORRECT.CA_DATE_EFF, \n");
        sql.append("CORRECT.CA_EFFECT_UNIT, \n");
        sql.append("CORRECT.CA_FLW_OK, \n");
        sql.append("CORRECT.CA_FLW_DATE, \n");
        sql.append("CORRECT.CA_EXTENSION, \n");  // 41
        sql.append("CORRECT.CA_FACTORY_CODE, \n");
        sql.append("CORRECT.CA_LOCATION, \n");
        sql.append("CORRECT.CA_PN_REV, \n");
        sql.append("CORRECT.CA_PROGRAMCODE, \n");
        sql.append("CORRECT.REPEAT_DISCREPANCY, \n");
        sql.append("CORRECT.PLANNER, \n");
        sql.append("CORRECT.FLW_WHO_MODIFIED, \n");
        sql.append("CORRECT.FLW_DATE_MODIFIED, \n");
        sql.append("AC_IDS1.FIRSTNAME AS ASSIGNED_TO_FIRSTNAME, AC_IDS1.LASTNAME AS ASSIGNED_TO_LASTNAME, \n");  //51
        sql.append("AC_IDS2.FIRSTNAME AS AUTHOR_FIRSTNAME, AC_IDS2.LASTNAME AS AUTHOR_LASTNAME, \n");
        sql.append("G_VENDOR.V_NAME, \n");
        sql.append("G_CUSTOMER.CUSTOMER_NAME, \n");
        sql.append( "G_ITEM_MASTER.PART_DESC, \n" );
        sql.append( "G_ITEM_MASTER.PART_IS_ON_HOLD, \n");
        sql.append("(SELECT SUM(CA_AGING.DELAY_MIN) FROM CA_AGING WHERE CA_AGING.CASN = CORRECT.CASN AND CA_AGING.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT) AS TOTAL_DELAY_MIN, \n");
        sql.append("CALINE_D.CA_LETTER AS CALINE_D_CA_LETTER, \n");
        sql.append("CALINE_D.CA_CATEGORY, \n");
        sql.append("CA_CATEGORY.CA_CATEGORY_DESC, \n");  //61
        sql.append("CALINE_D.PROCESS_CODE, \n");
        sql.append("G_PROCESS_CODES.PROCESS_DESC, \n");
        sql.append("CALINE_D.DEFECT_LOCATION, \n");
        sql.append("CALINE_D.D2_PROBLEM_DEFINED, \n");
        sql.append("CALINE_D.ERA_IMPLEMENTED, \n");
        sql.append("CALINE_D.ERA_PERFORMED_BY, \n");
        sql.append("CALINE_D.DATE_ERA_COMPLETE, \n");
        sql.append("CALINE_D.CONTAIN_IMPLEMENTED, \n");
        sql.append("CALINE_D.CONTAIN_PERFORMED_BY, \n");
        sql.append("CALINE_D.DATE_CONTAIN_COMPLETE, \n");
        sql.append("CALINE_D.DATE_CONTAINMENT_DUE, \n");
        sql.append("CALINE_CA_CO.CA_LETTER AS CALINE_CA_CO_CA_LETTER, \n");
        sql.append("CALINE_CA_CO.CAUSE_CODE, \n");
        sql.append("G_CAUSE_CODES.CAUSE_LONG_DESC, \n");
        sql.append("CALINE_CA_CO.CORRECT_CODE, \n");
        sql.append("G_CA_CODE.CORRECT_LONG_DESC, \n");
        sql.append("CALINE_CA_CO.ACTION_DUE_DATE, \n");
        sql.append("CALINE_CA_CO.COST_OF_QUALITY, \n");
        sql.append("CALINE_CA_CO.DETAIL_TASK_PLAN_REQ, \n");
        sql.append("CALINE_CA_CO.PREVENTIVE_ACTION, \n");
        sql.append("CALINE_CA_CO.CORRECTIVE_ACTION, \n");
        sql.append("CALINE_CA_CO.FIRST_PASS_YIELD AS WCA_FIRST_PASS_YIELD, \n");
        sql.append("CALINE_CA_CO.FIRST_PASS_APPROVAL_DATE AS WCA_FIRST_PASS_DATE, \n");
        sql.append("CALINE_CA_CO.RCA_DEFINED, \n");
        sql.append("CALINE_CA_CO.RCA_PERFORMED_BY, \n");
        sql.append("CALINE_CA_CO.DATE_RCA_DEFINED, \n");
        sql.append("CALINE_CA_CO.PCA_DEFINED, \n");
        sql.append("CALINE_CA_CO.PCA_PERFORMED_BY, \n");
        sql.append("CALINE_CA_CO.DATE_PCA_DEFINED, \n");
        sql.append("CALINE_CA_CO.HUMAN_FACTOR_CONTRIBUTION, \n");
        sql.append("CALINE_CA_CO.HUMAN_FACTOR_CATEGORY, \n");
        sql.append("CALINE_CA_CO.SUBTIER_SUPPLIER, \n");
        sql.append("CALINE_CLS.CA_LETTER AS CALINE_CLS_CA_LETTER, \n");
        sql.append("CALINE_CLS.TEAM_RECOGNIZED, \n");
        sql.append("CALINE_CLS.TEAM_RECOGNIZED_BY, \n");
        sql.append("CALINE_CLS.DATE_TEAM_RECOGNIZED, \n");
        sql.append("CORRECT.CA_DEPT_RESP, \n");
        sql.append("CORRECT.CA_MODEL_NUMBER, \n");
        sql.append("CORRECT.CA_DRAW_NUM, \n");
        sql.append("CORRECT.CA_DRAW_REV, \n");
        sql.append("CORRECT.CA_EFFECT_QTY, \n");
        sql.append("CORRECT.CA_REIN_OH, \n");
        sql.append("CORRECT.CA_REIN_ACC, \n");
        sql.append("CORRECT.CA_REIN_DISCR, \n");
        sql.append("CORRECT.CA_FLW_WHO, \n");
        sql.append("CORRECT.CUSTOMER_DUE_DATE, \n");
        sql.append("CORRECT.DATE_SUBMIT_TO_CUST, \n");
        sql.append("CORRECT.MOD_LINK_FROM, \n");
        sql.append("CORRECT.MOD_LINK_SN, \n");
        sql.append("CORRECT.CA_END_ITEM_SN, \n");
        sql.append("CORRECT.FRACAS_IDENTIFIER, \n");
        sql.append("CORRECT.NEXT_ESC_DATE, \n");
        sql.append("CORRECT.LAST_ESC_LOGINID, \n");
        sql.append("CORRECT.CUSTOMER_CANUMBER, \n");
        sql.append("CORRECT.CA_PART_CRITICALITY, \n");
        sql.append("CORRECT.PRODUCT_GROUP, \n");
        sql.append("CORRECT.PRODUCT_SUBGROUP, \n");
        sql.append("CORRECT.WORK_SUPERVISOR, \n");
        sql.append("CORRECT.LOT_NUMBER, \n");
        sql.append("CORRECT.FIRST_PASS_YIELD AS CORRECT_FIRST_PASS_YIELD, \n");
        sql.append("CORRECT.FIRST_PASS_APPROVAL_DATE AS CORRECT_FIRST_PASS_DATE, \n");
        sql.append("CORRECT.WORK_CENTER, \n");
        sql.append("CORRECT.PCA_EFFECTIVITY_VERIFIED, \n");
        sql.append("CORRECT.PCA_VERIFIED_BY, \n");
        sql.append("CORRECT.DATE_PCA_VERIFIED, \n");
        sql.append("CORRECT.EFFECT_VERIFIED, \n");
        sql.append("CORRECT.EFFECT_VERIFIED_BY, \n");
        sql.append("CORRECT.DATE_EFFECT_VERIFIED, \n");
        sql.append("CORRECT.CA_DOCUMENT_PRIORITY, \n");
        sql.append("CORRECT.SALES_ORDER_NUMBER, \n");
        sql.append("CORRECT.SALES_ORDER_LINE_NUMBER, \n");
        sql.append("SUPREC.TOTAL_COST_INCURRED, \n");
        sql.append("SUPREC.TOTAL_COST_RECOVERED, \n");
        sql.append("SUPREC.RECOVERY_PCT, \n");
        sql.append("G_WORK_CENTER.WC_DESC, \n");
        sql.append("G_ITEM_MASTER.PROPRIETARY, \n");
        sql.append("G_ITEM_MASTER.COUNTRY_CODE, \n");
        sql.append("CORRECT.OWNER, \n");
        sql.append("CORRECT.PROCESS_DATE_APPR, \n");
        sql.append(" CORRECT.DATE_EFFECTIVENESS_DUE, \n");
        sql.append(" G_PROJECT.PROJECT_DESC, \n");
        sql.append(" CORRECT.EFFECT_MTSN,");
        sql.append(" CORRECT.CA_BUYER ");

        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM CORRECT \n");
        for ( String join : qOptions.getJoins() ) {
            sql.append(join);
            sql.append("\n");
        }
        sql.append("LEFT JOIN G_WORK_CENTER ON (G_WORK_CENTER.WORK_CENTER = CORRECT.WORK_CENTER AND G_WORK_CENTER.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT) \n");
        if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_D ")) {
            sql.append("LEFT JOIN CALINE_D CALINE_D ON CORRECT.CASN = CALINE_D.CASN AND CALINE_D.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
        }
        if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_CA_CO ")) {
            sql.append("LEFT JOIN CALINE_CA_CO ON CORRECT.CASN = CALINE_CA_CO.CASN AND CALINE_D.CA_LETTER = CALINE_CA_CO.CA_LETTER AND CALINE_CA_CO.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
        }
        if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_CLS ")) {
            sql.append("LEFT JOIN CALINE_CLS CALINE_CLS ON CORRECT.CASN = CALINE_CLS.CASN AND CALINE_D.CA_LETTER = CALINE_CLS.CA_LETTER AND CALINE_CLS.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
        }
        sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (CORRECT.CA_WHO_RESP = AC_IDS1.LOGINID) \n");
        sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (CORRECT.CA_INSPECTOR = AC_IDS2.LOGINID) \n");
        sql.append("LEFT JOIN G_VENDOR ON (CORRECT.CA_SUPPLIER = G_VENDOR.V_NUMBER) \n");
        sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (:buList)) \n");
        sql.append("LEFT JOIN G_CUSTOMER ON (CORRECT.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
        sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT IN (CORRECT.BUSINESS_UNIT, '')) \n");
        sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = CORRECT.CA_PN AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n" );
        sql.append("LEFT JOIN CA_CATEGORY CA_CATEGORY ON CALINE_D.CA_CATEGORY = CA_CATEGORY.CA_CATEGORY AND CA_CATEGORY.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_PROCESS_CODES G_PROCESS_CODES ON CALINE_D.PROCESS_CODE = G_PROCESS_CODES.PROCESS_CODE AND G_PROCESS_CODES.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_CAUSE_CODES G_CAUSE_CODES ON CALINE_CA_CO.CAUSE_CODE = G_CAUSE_CODES.CAUSE_CODE AND G_CAUSE_CODES.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_CA_CODE G_CA_CODE ON CALINE_CA_CO.CORRECT_CODE = G_CA_CODE.CORRECT_CODE AND G_CA_CODE.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN CA_SUPREC_POP_HEADER SUPREC ON CORRECT.CASN = SUPREC.CASN AND CALINE_D.CA_LETTER = SUPREC.CA_LETTER AND SUPREC.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_PROJECT G_PROJECT ON CORRECT.CA_PROJECT = G_PROJECT.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n");
        if (isSupplierRestricted) {
            sql.append("LEFT JOIN CA_TYPE_HIST ON CORRECT.CA_TYPE = CA_TYPE_HIST.TYPE AND CORRECT.TYPE_REV = CA_TYPE_HIST.TYPE_REV AND CA_TYPE_HIST.BUSINESS_UNIT IN ( :buList ) \n");
        }
        sql.append("WHERE (CORRECT.CA_TYPE IN (:caTypes)) \n");
        sql.append("AND (CORRECT.BUSINESS_UNIT = :businessUnit) \n");
        if (!isNull(customer) && !customer.isEmpty()) {
            sql.append("AND (CORRECT.CUSTOMER_NUMBER = :customer) \n");
        }

        for ( String crit : qOptions.getCriteria() ) {
            if (crit.contains("CORRECT.CA_PN") && !crit.contains("APPLIES_TO_FRACAS")) {
                if(crit.contains(" AND ")) {
                    String temp = "AND" + " ";
                    crit = crit.replaceAll(temp, "");
                    crit ="AND (" + crit + "OR" + crit.replace("CORRECT.CA_PN","CA_ASSOCIATED_PARTS.PART_NUMBER") + ")";
                } else if (crit.contains(" OR ")) {
                    String temp1 = "OR" + " ";
                    crit = crit.replaceAll(temp1, "");
                    crit ="OR " + crit + "OR" + crit.replace("CORRECT.CA_PN","CA_ASSOCIATED_PARTS.PART_NUMBER") ;
                } else {
                    crit = "(" + crit + "OR" + crit.replace("CORRECT.CA_PN","CA_ASSOCIATED_PARTS.PART_NUMBER") + ")";
                }
            }
            sql.append(crit);
            if (!crit.isEmpty()) {
                sql.append("\n");
            }
        }

        if(isSupplierRestricted) {
            sql.append(" AND ( \n");
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("CORRECT", "CA_WHO_RESP",  siteCodeActivated, loginid, businessUnit));
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("CORRECT", "CA_TASK_PLAN", "CASN",
                    "ASSIGN_TO", "VERIFIED_BY", "", siteCodeActivated, loginid, businessUnit));
            sql.append(" OR (((CALINE_CA_CO.CAUSE_CODE is NULL) OR  (CALINE_CA_CO.CAUSE_CODE = '')) AND CA_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T') ");
            sql.append(" OR (CALINE_CA_CO.CAUSE_CODE in (Select CAUSE_CODE from G_CAUSE_CODES where (ALLOW_PORTAL_VIEW = 'T' or CHARGE_V = 'T') AND R_STATUS = 'A' AND BUSINESS_UNIT IN (:buList)))");
            sql.append(" )\n");
            sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "CORRECT", "CA_SUPPLIER", "SITE_CODE", siteCodeActivated));
        }
        //sql.append(" ORDER BY CORRECT.CASN \n");
        if (!filterString.isEmpty()) {
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }
        sql.append(")");
        logger.debug("getCAList: " + sql.toString());
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    
    public List<CAListResultDTO> getCAList(List<String> suppliers, String customer, String businessUnit, List<String> buList,
                                           List<String> caTypes, QueryOptionsDTO qOptions, int limit, Map<String,
                                            Set<String>> supplierSiteCodeMap, String loginid, boolean isSupplierRestricted, boolean siteCodeActivated) {

        List<CAListResultDTO> response = new ArrayList<CAListResultDTO>();
        List<SelectDTO> selects = qOptions.getSelects();
      
        if (businessUnit != null) {
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT DISTINCT CORRECT.SITE_CODE, CORRECT.BUSINESS_UNIT, CORRECT.CA_TYPE, \n");
            sql.append("CORRECT.CANUMBER, CORRECT.CA_STATUS, CORRECT.MFG_PART_NUMBER, \n");
            sql.append("CORRECT.CA_DATE_CREAT, CORRECT.CA_DATE_REQ, CORRECT.CA_SUMMARY, \n");
            sql.append("CORRECT.CASN, CORRECT.TYPE_REV, CORRECT.CA_PN, CORRECT.CA_PO, \n");
            sql.append("CORRECT.CA_LN, CORRECT.RELEASE_NUM, CORRECT.REVISION, \n");
            sql.append("CORRECT.WHO_MODIFIED, CORRECT.DATE_MODIFIED, CORRECT.CA_WHO_RESP, \n");
            sql.append("CORRECT.CA_SUPPLIER, CORRECT.PROCESS_DATE_CLS, \n");
            sql.append("CORRECT.CUSTOMER_NUMBER, \n"); // 21
            sql.append("CORRECT.CA_QTY_NC, \n");
            sql.append("CORRECT.CA_LOT_QTY, \n");
            sql.append("CORRECT.CA_QTY_INSP, \n");
            sql.append("CORRECT.DATE_IDENTIFIED, \n");
            sql.append("CORRECT.WORK_ORDER, \n");
            sql.append("CORRECT.CA_INSPECTOR, \n");
            sql.append("CORRECT.CA_SUP_PN, \n");
            sql.append("CORRECT.DATE_RESPONSE_RECEIVED, \n");
            sql.append("CORRECT.CA_FLW_ACTION_DUE, \n");
            sql.append("CORRECT.CA_COMMODITY, \n");  // 31
            sql.append("CORRECT.CA_CONTRACT, \n");
            sql.append("CORRECT.CA_PROJECT, \n");
            sql.append("CORRECT.CA_PRIORITY, \n");
            sql.append("CORRECT.CA_NCNUMBER, \n");
            sql.append("CORRECT.CA_ACTION_BY, \n");
            sql.append("CORRECT.CA_DATE_EFF, \n");
            sql.append("CORRECT.CA_EFFECT_UNIT, \n");
            sql.append("CORRECT.CA_FLW_OK, \n");
            sql.append("CORRECT.CA_FLW_DATE, \n");
            sql.append("CORRECT.CA_EXTENSION, \n");  // 41
            sql.append("CORRECT.CA_FACTORY_CODE, \n");
            sql.append("CORRECT.CA_LOCATION, \n");
            sql.append("CORRECT.CA_PN_REV, \n");
            sql.append("CORRECT.CA_PROGRAMCODE, \n");
            sql.append("CORRECT.REPEAT_DISCREPANCY, \n");
            sql.append("CORRECT.PLANNER, \n");
            sql.append("CORRECT.FLW_WHO_MODIFIED, \n");
            sql.append("CORRECT.FLW_DATE_MODIFIED, \n");
            sql.append("AC_IDS1.FIRSTNAME AS ASSIGNED_TO_FIRSTNAME, AC_IDS1.LASTNAME AS ASSIGNED_TO_LASTNAME, \n");  //51
            sql.append("AC_IDS2.FIRSTNAME AS AUTHOR_FIRSTNAME, AC_IDS2.LASTNAME AS AUTHOR_LASTNAME, \n");
            sql.append("G_VENDOR.V_NAME, \n");
            sql.append("G_CUSTOMER.CUSTOMER_NAME, \n");
            sql.append( "G_ITEM_MASTER.PART_DESC, \n" );
            sql.append( "G_ITEM_MASTER.PART_IS_ON_HOLD, \n");
            sql.append("(SELECT SUM(CA_AGING.DELAY_MIN) FROM CA_AGING WHERE CA_AGING.CASN = CORRECT.CASN AND CA_AGING.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT) AS TOTAL_DELAY_MIN, \n");
            sql.append("CALINE_D.CA_LETTER AS CALINE_D_CA_LETTER, \n");
            sql.append("CALINE_D.CA_CATEGORY, \n");
            sql.append("CA_CATEGORY.CA_CATEGORY_DESC, \n");  //61
            sql.append("CALINE_D.PROCESS_CODE, \n");
            sql.append("G_PROCESS_CODES.PROCESS_DESC, \n");
            sql.append("CALINE_D.DEFECT_LOCATION, \n");
            sql.append("CALINE_D.D2_PROBLEM_DEFINED, \n");
            sql.append("CALINE_D.ERA_IMPLEMENTED, \n");
            sql.append("CALINE_D.ERA_PERFORMED_BY, \n");
            sql.append("CALINE_D.DATE_ERA_COMPLETE, \n");
            sql.append("CALINE_D.CONTAIN_IMPLEMENTED, \n");
            sql.append("CALINE_D.CONTAIN_PERFORMED_BY, \n");
            sql.append("CALINE_D.DATE_CONTAIN_COMPLETE, \n");
            sql.append("CALINE_D.DATE_CONTAINMENT_DUE, \n");
            sql.append("CALINE_CA_CO.CA_LETTER AS CALINE_CA_CO_CA_LETTER, \n");
            sql.append("CALINE_CA_CO.CAUSE_CODE, \n");
            sql.append("G_CAUSE_CODES.CAUSE_LONG_DESC, \n");
            sql.append("CALINE_CA_CO.CORRECT_CODE, \n");
            sql.append("G_CA_CODE.CORRECT_LONG_DESC, \n");
            sql.append("CALINE_CA_CO.ACTION_DUE_DATE, \n");
            sql.append("CALINE_CA_CO.COST_OF_QUALITY, \n");
            sql.append("CALINE_CA_CO.DETAIL_TASK_PLAN_REQ, \n");
            sql.append("CALINE_CA_CO.PREVENTIVE_ACTION, \n");
            sql.append("CALINE_CA_CO.CORRECTIVE_ACTION, \n");
            sql.append("CALINE_CA_CO.FIRST_PASS_YIELD AS WCA_FIRST_PASS_YIELD, \n");
            sql.append("CALINE_CA_CO.FIRST_PASS_APPROVAL_DATE AS WCA_FIRST_PASS_DATE, \n");
            sql.append("CALINE_CA_CO.RCA_DEFINED, \n");
            sql.append("CALINE_CA_CO.RCA_PERFORMED_BY, \n");
            sql.append("CALINE_CA_CO.DATE_RCA_DEFINED, \n");
            sql.append("CALINE_CA_CO.PCA_DEFINED, \n");
            sql.append("CALINE_CA_CO.PCA_PERFORMED_BY, \n");
            sql.append("CALINE_CA_CO.DATE_PCA_DEFINED, \n");
            sql.append("CALINE_CA_CO.HUMAN_FACTOR_CONTRIBUTION, \n");
            sql.append("CALINE_CA_CO.HUMAN_FACTOR_CATEGORY, \n");
            sql.append("CALINE_CA_CO.SUBTIER_SUPPLIER, \n");
            sql.append("CALINE_CLS.CA_LETTER AS CALINE_CLS_CA_LETTER, \n");
            sql.append("CALINE_CLS.TEAM_RECOGNIZED, \n");
            sql.append("CALINE_CLS.TEAM_RECOGNIZED_BY, \n");
            sql.append("CALINE_CLS.DATE_TEAM_RECOGNIZED, \n");
            sql.append("CORRECT.CA_DEPT_RESP, \n");
            sql.append("CORRECT.CA_MODEL_NUMBER, \n");
            sql.append("CORRECT.CA_DRAW_NUM, \n");
            sql.append("CORRECT.CA_DRAW_REV, \n");
            sql.append("CORRECT.CA_EFFECT_QTY, \n");
            sql.append("CORRECT.CA_REIN_OH, \n");
            sql.append("CORRECT.CA_REIN_ACC, \n");
            sql.append("CORRECT.CA_REIN_DISCR, \n");
            sql.append("CORRECT.CA_FLW_WHO, \n");
            sql.append("CORRECT.CUSTOMER_DUE_DATE, \n");
            sql.append("CORRECT.DATE_SUBMIT_TO_CUST, \n");
            sql.append("CORRECT.MOD_LINK_FROM, \n");
            sql.append("CORRECT.MOD_LINK_SN, \n");
            sql.append("CORRECT.CA_END_ITEM_SN, \n");
            sql.append("CORRECT.FRACAS_IDENTIFIER, \n");
            sql.append("CORRECT.NEXT_ESC_DATE, \n");
            sql.append("CORRECT.LAST_ESC_LOGINID, \n");
            sql.append("CORRECT.CUSTOMER_CANUMBER, \n");
            sql.append("CORRECT.CA_PART_CRITICALITY, \n");
            sql.append("CORRECT.PRODUCT_GROUP, \n");
            sql.append("CORRECT.PRODUCT_SUBGROUP, \n");
            sql.append("CORRECT.WORK_SUPERVISOR, \n");
            sql.append("CORRECT.LOT_NUMBER, \n");
            sql.append("CORRECT.FIRST_PASS_YIELD AS CORRECT_FIRST_PASS_YIELD, \n");
            sql.append("CORRECT.FIRST_PASS_APPROVAL_DATE AS CORRECT_FIRST_PASS_DATE, \n");
            sql.append("CORRECT.WORK_CENTER, \n");
            sql.append("CORRECT.PCA_EFFECTIVITY_VERIFIED, \n");
            sql.append("CORRECT.PCA_VERIFIED_BY, \n");
            sql.append("CORRECT.DATE_PCA_VERIFIED, \n");
            sql.append("CORRECT.EFFECT_VERIFIED, \n");
            sql.append("CORRECT.EFFECT_VERIFIED_BY, \n");
            sql.append("CORRECT.DATE_EFFECT_VERIFIED, \n");
            sql.append("CORRECT.CA_DOCUMENT_PRIORITY, \n");
            sql.append("CORRECT.SALES_ORDER_NUMBER, \n");
            sql.append("CORRECT.SALES_ORDER_LINE_NUMBER, \n");
            sql.append("SUPREC.TOTAL_COST_INCURRED, \n");
            sql.append("SUPREC.TOTAL_COST_RECOVERED, \n");
            sql.append("SUPREC.RECOVERY_PCT, \n");
            sql.append("G_WORK_CENTER.WC_DESC, \n");
            sql.append("G_ITEM_MASTER.PROPRIETARY, \n");
            sql.append("G_ITEM_MASTER.COUNTRY_CODE, \n");
            sql.append("CORRECT.OWNER, \n");
            sql.append("CORRECT.PROCESS_DATE_APPR, \n");
            sql.append(" CORRECT.DATE_EFFECTIVENESS_DUE, \n");
            sql.append(" G_PROJECT.PROJECT_DESC, \n");
            sql.append(" CORRECT.EFFECT_MTSN,");
            sql.append(" CORRECT.CA_BUYER ");

            // handle selection additions here
            for(SelectDTO s : selects) {
                sql.append(", \n");
                sql.append(s.getDbField());
                sql.append(" AS ");
                sql.append(s.getSelectAs());
            }
            sql.append(" \n");
            
            sql.append("FROM CORRECT \n");
            for ( String join : qOptions.getJoins() ) {
                sql.append(join);
                sql.append("\n");
            }
            sql.append("LEFT JOIN G_WORK_CENTER ON (G_WORK_CENTER.WORK_CENTER = CORRECT.WORK_CENTER AND G_WORK_CENTER.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT) \n");
            if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_D ")) {
                sql.append("LEFT JOIN CALINE_D CALINE_D ON CORRECT.CASN = CALINE_D.CASN AND CALINE_D.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            }
            if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_CA_CO ")) {
                sql.append("LEFT JOIN CALINE_CA_CO ON CORRECT.CASN = CALINE_CA_CO.CASN AND CALINE_D.CA_LETTER = CALINE_CA_CO.CA_LETTER AND CALINE_CA_CO.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            }
            if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN CALINE_CLS ")) {
                sql.append("LEFT JOIN CALINE_CLS CALINE_CLS ON CORRECT.CASN = CALINE_CLS.CASN AND CALINE_D.CA_LETTER = CALINE_CLS.CA_LETTER AND CALINE_CLS.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            }
            sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (CORRECT.CA_WHO_RESP = AC_IDS1.LOGINID) \n");
            sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (CORRECT.CA_INSPECTOR = AC_IDS2.LOGINID) \n");
            sql.append("LEFT JOIN G_VENDOR ON (CORRECT.CA_SUPPLIER = G_VENDOR.V_NUMBER) \n");
            sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (:buList)) \n");
            sql.append("LEFT JOIN G_CUSTOMER ON (CORRECT.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
            sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT IN (CORRECT.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = CORRECT.CA_PN AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n" );
            sql.append("LEFT JOIN CA_CATEGORY CA_CATEGORY ON CALINE_D.CA_CATEGORY = CA_CATEGORY.CA_CATEGORY AND CA_CATEGORY.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            sql.append("LEFT JOIN G_PROCESS_CODES G_PROCESS_CODES ON CALINE_D.PROCESS_CODE = G_PROCESS_CODES.PROCESS_CODE AND G_PROCESS_CODES.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            sql.append("LEFT JOIN G_CAUSE_CODES G_CAUSE_CODES ON CALINE_CA_CO.CAUSE_CODE = G_CAUSE_CODES.CAUSE_CODE AND G_CAUSE_CODES.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            sql.append("LEFT JOIN G_CA_CODE G_CA_CODE ON CALINE_CA_CO.CORRECT_CODE = G_CA_CODE.CORRECT_CODE AND G_CA_CODE.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            sql.append("LEFT JOIN CA_SUPREC_POP_HEADER SUPREC ON CORRECT.CASN = SUPREC.CASN AND CALINE_D.CA_LETTER = SUPREC.CA_LETTER AND SUPREC.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            sql.append("LEFT JOIN G_PROJECT G_PROJECT ON CORRECT.CA_PROJECT = G_PROJECT.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n");
            if (isSupplierRestricted) {
                sql.append("LEFT JOIN CA_TYPE_HIST ON CORRECT.CA_TYPE = CA_TYPE_HIST.TYPE AND CORRECT.TYPE_REV = CA_TYPE_HIST.TYPE_REV AND CA_TYPE_HIST.BUSINESS_UNIT IN ( :buList ) \n");
            }
            sql.append("WHERE (CORRECT.CA_TYPE IN (:caTypes)) \n");
            sql.append("AND (CORRECT.BUSINESS_UNIT = :businessUnit) \n");
            if (!isNull(customer) && !customer.isEmpty()) {
                sql.append("AND (CORRECT.CUSTOMER_NUMBER = :customer) \n");
            }
            
            for ( String crit : qOptions.getCriteria() ) {
                if (crit.contains("CORRECT.CA_PN") && !crit.contains("APPLIES_TO_FRACAS")) {
                    if(crit.contains(" AND ")) {
                        String temp = "AND" + " ";
                        crit = crit.replaceAll(temp, "");
                        crit ="AND (" + crit + "OR" + crit.replace("CORRECT.CA_PN","CA_ASSOCIATED_PARTS.PART_NUMBER") + ")";
                    } else if (crit.contains(" OR ")) {
                        String temp1 = "OR" + " ";
                        crit = crit.replaceAll(temp1, "");
                        crit ="OR " + crit + "OR" + crit.replace("CORRECT.CA_PN","CA_ASSOCIATED_PARTS.PART_NUMBER") ;
                    } else {
                        crit = "(" + crit + "OR" + crit.replace("CORRECT.CA_PN","CA_ASSOCIATED_PARTS.PART_NUMBER") + ")";
                    }
                }
                sql.append(crit);
                if (!crit.isEmpty()) {
                    sql.append("\n");
                }
            }

            if(isSupplierRestricted) {
                sql.append(" AND ( \n");
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("CORRECT", "CA_WHO_RESP",  siteCodeActivated, loginid, businessUnit));
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("CORRECT", "CA_TASK_PLAN", "CASN",
                        "ASSIGN_TO", "VERIFIED_BY", "", siteCodeActivated, loginid, businessUnit));
                sql.append(" OR (((CALINE_CA_CO.CAUSE_CODE is NULL) OR  (CALINE_CA_CO.CAUSE_CODE = '')) AND CA_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T') ");
                sql.append(" OR (CALINE_CA_CO.CAUSE_CODE in (Select CAUSE_CODE from G_CAUSE_CODES where (ALLOW_PORTAL_VIEW = 'T' or CHARGE_V = 'T') AND R_STATUS = 'A' AND BUSINESS_UNIT IN (:buList)))");
                sql.append(" )\n");
                sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "CORRECT", "CA_SUPPLIER", "SITE_CODE", siteCodeActivated));
            }
            sql.append(" ORDER BY CORRECT.CASN \n");
            logger.debug("getCAList: " + sql.toString());

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            if(limit > 0L) {
                query.setMaxResults(limit);
            }

            if(!isNull(customer) && !customer.isEmpty()) {
                query.setParameter("customer", customer);
            }
            if(caTypes.isEmpty()){
                caTypes.add("");
            }
            query.setParameterList("caTypes", caTypes);
            query.setParameter("businessUnit", businessUnit);
            query.setParameterList("buList", buList);
            Map<String, List> vars = qOptions.getLists();
            for ( String key : vars.keySet() ) {
                query.setParameterList(key, vars.get(key));
            }
            Map<String, Date> dates = qOptions.getDates();
            for ( String key : dates.keySet() ) {
                query.setParameter(key, dates.get(key));
            }

            List<Object[]> queryResponse = query.list();

            for (Object[] item: queryResponse) {
                CAListResultDTO ca = new CAListResultDTO();
                int i = 0;
                ca.setSiteCode((String) item[i++]);
                ca.setBusinessUnit((String) item[i++]);
                ca.setCaType((String) item[i++]);
                ca.setCanumber((String) item[i++]);
                ca.setCaStatus((String) item[i++]);
                ca.setMfgPartNumber((String) item[i++]);
                ca.setCaDateCreat((Date) item[i++]);
                ca.setCaDateReq((Date) item[i++]);
                ca.setCaSummary((String) item[i++]);
                long casn = ((BigDecimal) item[i++]).longValue();
                ca.setCasn(casn);
                long typeRev = ((BigDecimal) item[i++]).longValue();
                ca.setTypeRev(typeRev);
                ca.setCaPn((String) item[i++]);
                ca.setCaPo((String) item[i++]);
                ca.setCaLn((item[i] != null) ? ((BigDecimal) item[i]).longValue() : null);
                i++;
                ca.setReleaseNum((item[i] != null) ? ((BigDecimal) item[i]).longValue() : null);
                i++;
                ca.setRevision(((BigDecimal) item[i++]).longValue());
                ca.setWhoModified((String) item[i++]);
                ca.setDateModified((Date) item[i++]);
                ca.setCaWhoResp((String) item[i++]);
                if(item[i] instanceof Character) {
                    ca.setCaSupplier(Character.toString((char) item[i]));
                } else {
                    ca.setCaSupplier((String) item[i]);
                }
                i++;
                ca.setProcessDateCls((Date) item[i++]);
                ca.setCustomerNumber((String) item[i++]);
                ca.setCaQtyNc((BigDecimal) item[i++]);
                ca.setCaLotQty((BigDecimal) item[i++]);
                ca.setCaQtyInsp((BigDecimal) item[i++]);
                ca.setDateIdentified((Date) item[i++]);
                ca.setWorkOrder((String) item[i++]);
                ca.setCaInspector((String) item[i++]);
                ca.setCaSupPn((String) item[i++]);
                ca.setDateResponseReceived((Date) item[i++]);
                ca.setCaFlwActionDue((Date) item[i++]);
                ca.setCaCommodity((String) item[i++]);
                ca.setCaContract((String) item[i++]);
                ca.setCaProject((String) item[i++]);
                ca.setCaPriority((String) item[i++]);
                ca.setCaNcnumber((String) item[i++]);
                ca.setCaActionBy((Date) item[i++]);
                ca.setCaDateEff((Date) item[i++]);
                ca.setCaEffectUnit((String) item[i++]);
                ca.setCaFlwOk((String) item[i++]);
                ca.setCaFlwDate((Date) item[i++]);
                ca.setCaExtension((Date) item[i++]);
                ca.setCaFactoryCode((String) item[i++]);
                ca.setCaLocation((String) item[i++]);
                ca.setCaPnRev((String) item[i++]);
                ca.setCaProgramcode((String) item[i++]);
                ca.setRepeatDiscrepancy((String) item[i++]);
                ca.setPlanner((String) item[i++]);
                ca.setFlwWhoModified((String) item[i++]);
                ca.setFlwDateModified((Date) item[i++]);
                ca.setAssignedToName(StringHelper.getConcatenatedString((String) item[i++], (String) item[i++]));
                ca.setAuthorName(StringHelper.getConcatenatedString((String) item[i++], (String) item[i++]));
                ca.setSupplierName((String) item[i++]);
                ca.setCustomerName((String) item[i++]);
                ca.setPartDescription((String) item[i++]);
                ca.setPartOnHold((String) item[i++]);
                ca.setTotalDelayMin(!isNull(item[i]) ? Long.parseLong((item[i]).toString()) : 0);
                i++;
                ca.setNewCaLetter((String) item[i++]);
                ca.setCaCategory((String) item[i++]);
                ca.setCaCategoryDesc((String) item[i++]);
                ca.setProcessCode((String) item[i++]);
                ca.setProcessDesc((String) item[i++]);
                ca.setDefectLocation((String) item[i++]);
                ca.setD2ProblemDefined((String) item[i++]);
                ca.setEraImplemented((String) item[i++]);
                ca.setEraPerformedBy((String) item[i++]);
                ca.setDateEraComplete((Date) item[i++]);
                ca.setContainImplemented((String) item[i++]);
                ca.setContainPerformedBy((String) item[i++]);
                ca.setDateContainComplete((Date) item[i++]);
                ca.setDateContainmentDue((Date) item[i++]);
                ca.setWcaCaLetter((String) item[i++]);
                ca.setCauseCode((String) item[i++]);
                ca.setCauseLongDesc((String) item[i++]);
                ca.setCorrectCode((String) item[i++]);
                ca.setCorrectLongDesc((String) item[i++]);
                ca.setActionDueDate((Date) item[i++]);
                ca.setCostOfQuality(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
                i++;
                ca.setDetailTaskPlanReq((String) item[i++]);
                ca.setPreventiveAction((String) item[i++]);
                ca.setCorrectiveAction((String) (item[i++] + ""));
                ca.setWcaFirstPassYield((String) item[i++]);
                ca.setWcaFirstPassApprovalDate((Date) item[i++]);
                ca.setRcaDefined((String) item[i++]);
                ca.setRcaPerformedBy((String) item[i++]);
                ca.setDateRcaDefined((Date) item[i++]);
                ca.setPcaDefined((String) item[i++]);
                ca.setPcaPerformedBy((String) item[i++]);
                ca.setDatePcaDefined((Date) item[i++]);
                ca.setHumanFactorContribution((String) item[i++]);
                ca.setHumanFactorCategory((String) item[i++]);
                ca.setSubtierSupplier((String) item[i++]);
                ca.setWclCaLetter((String) item[i++]);
                ca.setTeamRecognized((String) item[i++]);
                ca.setTeamRecognizedBy((String) item[i++]);
                ca.setDateTeamRecognized((Date) item[i++]);
                ca.setCaDeptResp((String) item[i++]);
                ca.setCaModelNumber((String) item[i++]);
                ca.setCaDrawNum((String) item[i++]);
                ca.setCaDrawRev((String) item[i++]);
                ca.setCaEffectQty(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
                i++;
                ca.setCaReinOh(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
                i++;
                ca.setCaReinAcc(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
                i++;
                ca.setCaReinDiscr(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
                i++;
                ca.setCaFlwWho((String) item[i++]);
                ca.setCustomerDueDate((Date) item[i++]);
                ca.setDateSubmitToCust((Date) item[i++]);
                ca.setModLinkFrom((String) item[i++]);
                ca.setModLinkSn(!isNull(item[i]) ? Long.valueOf((item[i]).toString()) : null);
                i++;
                ca.setCaEndItemSn((String) item[i++]);
                ca.setFracasIdentifier((String) item[i++]);
                ca.setNextEscDate((Date) item[i++]);
                ca.setLastEscLoginid((String) item[i++]);
                ca.setCustomerCanumber((String) item[i++]);
                ca.setCaPartCriticality((String) item[i++]);
                ca.setProductGroup((String) item[i++]);
                ca.setProductSubgroup((String) item[i++]);
                ca.setWorkSupervisor((String) item[i++]);
                ca.setLotNumber((String) item[i++]);
                ca.setFirstPassYield((String) item[i++]);
                ca.setFirstPassApprovalDate((Date) item[i++]);
                ca.setWorkCenter((String) item[i++]);
                ca.setPcaEffectivityVerified((String) item[i++]);
                ca.setPcaVerifiedBy((String) item[i++]);
                ca.setDatePcaVerified((Date) item[i++]);
                ca.setEffectVerified((String) item[i++]);
                ca.setEffectVerifiedBy((String) item[i++]);
                ca.setDateEffectVerified((Date) item[i++]);
                ca.setCaDocumentPriority((String) item[i++]);
                ca.setSalesOrderNumber((String) item[i++]);
                ca.setSalesOrderLineNumber((String) item[i++]);
                ca.setTotalCostIncurred(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
                i++;
                ca.setTotalCostRecovered(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
                i++;
                ca.setRecoveryPct(!isNull(item[i]) ? new BigDecimal((item[i]).toString()) : null);
                i++;
                ca.setWorkCenterDesc((String) item[i++]);
                ca.setProprietary((String) item[i++]);
                ca.setCountryCode((String) item[i++]);
                ca.setOwner((String) item[i++]);
                ca.setProcessDateAppr((Date) item[i++]);
                ca.setDateEffectivenessDue((Date) item[i++]);
                ca.setCaProjectDesc((String) item[i++]);
                ca.setEffectMtsn(!isNull(item[i]) ? Long.parseLong((item[i]).toString()) : null);
                i++;
                ca.setCaBuyer((String) item[i++]);
                // additional fields?
                List<CustomDataDTO> addFields = new ArrayList<>();
                if (!selects.isEmpty()) {
                    for ( SelectDTO s : selects ) {
                        CustomDataDTO data = new CustomDataDTO();
                        data.setName(s.getSelectAs());
                        data.setDisplayName(s.getDisplayKey());
                        data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i],ca.getBusinessUnit()));
                        addFields.add(data);
                        i++;
                    }
                }
                ca.setAdditionalFields(addFields);
                response.add(ca);
            }
        }
        return response;
    }

    public Correct getCaRecords(String businessUnit,Long casn){
       Session session = sessionFactory.getCurrentSession();
       Correct caRecords = this.getCaRecords(session, businessUnit, casn);
       return caRecords;
    }
    
     public Correct getCaRecords(Session session, String businessUnit,Long casn){
       List<QueryCondition> conditions = new ArrayList<>();
       conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
       conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
       Correct caRecords = querySingle(session, Correct.class, conditions);
       return caRecords;
    }

    public Correct getCaRecordByCaNumber(String businessUnit,String canumber){
       List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"canumber", canumber));
       Correct caRecords = querySingle(Correct.class, conditions);
       return caRecords;
    }
    
    public List<Correct> getListOfGeneratedLinkedCAsBasedOnModule(String modLinkFrom, Long modLinkSn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"modLinkFrom", modLinkFrom));
        conditions.add(new QueryCondition(ConditionType.EQ,"modLinkSn", modLinkSn));
       List<Correct> caRecordsList = queryList(Correct.class, conditions);
       return caRecordsList;
    }

    public Boolean updateCaRecord(Correct caRecord) throws Exception{
        Transaction tx = null;
         ZNextId zNextIdCorrect = null;
        if(caRecord.getCasn() == 0){
            zNextIdCorrect = getNext("CORRECT", caRecord.getBusinessUnit(), "CASN");
            caRecord.setCasn(zNextIdCorrect.getNextId());
            String caNumber = caRecord.getCaType() + getPaddedCasn(caRecord.getCasn());
            caRecord.setCanumber(caNumber);
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            CorrectHist caRecordHist = new CorrectHist();
            copyProperties(caRecord, caRecordHist);
            session.saveOrUpdate(caRecord);
            session.save(caRecordHist);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public List<CorrectHist> getCorrectHistList(long casn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList();
        List<OrderCondition> orderConditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));
        List<CorrectHist> correctHistList = queryList(CorrectHist.class, conditions, orderConditions);
        return correctHistList;
    }

    public List<CalineD> getCalineDList(long casn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList();
        List<OrderCondition> orderConditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC,"caLetter"));
        List<CalineD> calineDList = queryList(CalineD.class, conditions, orderConditions);
        return calineDList;
    }

    public Boolean deleteCaLetter(CalineD calineD) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        CalineDHist calineDHist = new CalineDHist();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(calineD);
            copyProperties(calineD, calineDHist);
            calineDHist.setIsLetterDeleted("T");
            calineDHist.setRevision(calineDHist.getRevision() +1);
            session.save(calineDHist);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public void saveCalineD(CalineD calineD) throws Exception{
        writeCalineD(calineD, true);
    }

    public void updateCalineD(CalineD calineD) throws Exception{
        writeCalineD(calineD, false);
    }

    private void writeCalineD(CalineD calineD, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            CalineDHist caLineDHist = new CalineDHist();
            copyProperties(calineD, caLineDHist);
            if(isNewRecord){
                session.save(calineD);
            }
            else{
                session.update(calineD);
            }
            session.save(caLineDHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

     public List<CalineCaCo> getCalineCaCoList(long casn, String businessUnit){
         List<QueryCondition> conditions = new ArrayList();
         conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
         conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        List<CalineCaCo> calineCaCoList = queryList(CalineCaCo.class, conditions);
        return calineCaCoList;

    }

    public CalineCaCo getCalineCaCoByLetterA(long casn, String businessUnit, String caLetter){
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        conditions.add(new QueryCondition(ConditionType.EQ,"caLetter", caLetter));
       CalineCaCo calineCaCo = querySingle(CalineCaCo.class, conditions);
       return calineCaCo;

    }

    public Boolean deleteCaCoLetter(CalineCaCo calineCaCo) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(calineCaCo);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public void saveCalineCaCo(CalineCaCo calineCaCo) throws Exception{
        writeCalineCaCo(calineCaCo, true);
    }

    public void updateCalineCaCo(CalineCaCo calineCaCo) throws Exception{
        writeCalineCaCo(calineCaCo, false);
    }

    private void writeCalineCaCo(CalineCaCo calineCaCo, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            CalineCaCoHist caLineCaCoHist = new CalineCaCoHist();
            copyProperties(calineCaCo, caLineCaCoHist);
            if(isNewRecord){
                session.save(calineCaCo);
            }
            else{
                session.update(calineCaCo);
            }
            session.save(caLineCaCoHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }


    public List<CalineCls> getCalineClsList(long casn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        List<CalineCls> calineClsList = queryList(CalineCls.class, conditions);
        return calineClsList;
    }
    
    public CalineCls getCalineClsByLetterA(long casn, String businessUnit, String caLetter){
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        conditions.add(new QueryCondition(ConditionType.EQ,"caLetter", caLetter));
        return (CalineCls) querySingle(CalineCls.class, conditions);
    }

    public Boolean deleteClsLetter(CalineCls calineCls) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(calineCls);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public void saveCalineCls(CalineCls calineCls) throws Exception{
        writeCalineCls(calineCls, true);
    }

    public void updateCalineCls(CalineCls calineCls) throws Exception{
        writeCalineCls(calineCls, false);
    }

    private void writeCalineCls(CalineCls calineCls, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            CalineClsHist caLineClsHist = new CalineClsHist();
            copyProperties(calineCls, caLineClsHist);
            if(isNewRecord){
                session.save(calineCls);
            }
            else{
                session.update(calineCls);
            }
            session.save(caLineClsHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public List<CaAging> getCaActionHistoryList(long casn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getCaActionHistoryList(session, casn, businessUnit);
    }
    
    public List<CaAging> getCaActionHistoryList(Session session, long casn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList();
        List<OrderCondition> orderConditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC,"actionDate"));
        List<CaAging> actionHistory = queryList(CaAging.class, conditions, orderConditions, session);
        return actionHistory;
    }

    public Boolean insertCaAgingRecord(CaAging caAging){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(caAging);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    private String getPaddedCasn(long aCasn) {
        String casn = String.valueOf(aCasn);
        String paddedCasn = "00000000".substring(casn.length()) + casn;
        return paddedCasn;
    }

    public Boolean saveCaAppr(CaAppr caAppr) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(caAppr);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public List<CaApprovals> getCaApprovalGroups(String caType, String locateCode,Boolean isEnableApprovalByLocateCode,List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList();
        List<OrderCondition> orders = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionsList = new ArrayList<>();
                //   Criteria cr = session.createCriteria(CaApprovals.class);
        conditions.add(new QueryCondition(ConditionType.EQ,"caType", caType));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        QueryCondition nullCode = new QueryCondition(ConditionType.NULL, "locateCode", null);
        QueryCondition emptyCode = new QueryCondition(ConditionType.EQ, "locateCode", "");
        List<QueryCondition> queryConditionList = new ArrayList();
        queryConditionList.add(nullCode);
        if (isMSSQLDatabase()) {
            queryConditionList.add(emptyCode);
        }
        if(isEnableApprovalByLocateCode){
            QueryCondition locCode = new QueryCondition(ConditionType.EQ,"locateCode", locateCode);
           // LogicalExpression orExp = Restrictions.or(nullCode,locCode);
            queryConditionList.add(locCode);
            GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, queryConditionList);
            groupQueryConditionsList.add(groupQueryCondition);
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"asmntOrder"));
        List<CaApprovals> caApprovals = queryList(CaApprovals.class, conditions, orders, groupQueryConditionsList);
        return caApprovals;
    }
    
    public List<CaAppr> getCaApprovals(long casn, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getCaApprovals(session, casn, businessUnit);
    }

    public List<CaAppr> getCaApprovals(Session session, long casn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList();
        List<OrderCondition> orderConditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC,"revision"));
        List<CaAppr> caApprovals = queryList(CaAppr.class, conditions, orderConditions, session);
        return caApprovals;
    }
    
    public List<GCaCode> getCorrectiveActionCodeList(String correctCode, String correctLongDesc, String ncTrace, String caTrace, String chTrace, String appliesToFracas, String appliesToSpr, String RStatus, List<String> businessUnitList){
            List<QueryCondition> conditions = new ArrayList();
            List<OrderCondition> orderConditions = new ArrayList();
            conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));

            if(!isNullorEmpty(RStatus)){
                conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
            }

            if(!isNullorEmpty(correctCode)){
                if(correctCode.contains("%") || correctCode.contains("_")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"correctCode", correctCode));
                }else{
                    conditions.add(new QueryCondition(ConditionType.EQ,"correctCode", correctCode));
                }
            }
            if(!isNullorEmpty(correctLongDesc)){
                if(correctLongDesc.contains("%") || correctLongDesc.contains("_")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"correctLongDesc", correctLongDesc));
                }else{
                    conditions.add(new QueryCondition(ConditionType.EQ,"correctLongDesc", correctLongDesc));
                }
            }
            if(!isNullorEmpty(ncTrace)){
                if(ncTrace.contains("%") || ncTrace.contains("_")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"ncTrace", ncTrace));
                }else{
                    conditions.add(new QueryCondition(ConditionType.EQ,"ncTrace", ncTrace));
                }
            }
            if(!isNullorEmpty(caTrace)){
                if(caTrace.contains("%") || caTrace.contains("_")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"caTrace", caTrace));
                }else{
                    conditions.add(new QueryCondition(ConditionType.EQ,"caTrace", caTrace));
                }
            }
            if(!isNullorEmpty(chTrace)){
                if(chTrace.contains("%") || chTrace.contains("_")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"chTrace", chTrace));
                }else{
                    conditions.add(new QueryCondition(ConditionType.EQ,"chTrace", chTrace));
                }
            }
            if(!isNullorEmpty(appliesToFracas)){
                if(appliesToFracas.contains("%") || appliesToFracas.contains("_")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"appliesToFracas", appliesToFracas));
                }else{
                    conditions.add(new QueryCondition(ConditionType.EQ,"appliesToFracas", appliesToFracas));
                }
            }
            if(!isNullorEmpty(appliesToSpr)){
                if(appliesToSpr.contains("%") || appliesToSpr.contains("_")){
                    conditions.add(new QueryCondition(ConditionType.LIKE,"appliesToSpr", appliesToSpr));
                }else{
                    conditions.add(new QueryCondition(ConditionType.EQ,"appliesToSpr", appliesToSpr));
                }
            }
            orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC,"correctCode"));
            List<GCaCode> response = queryList(GCaCode.class, conditions, orderConditions);
            
            return response;
        }
        
        public List<GCaCode> getCorrectiveActionCodeList(String correctiveAction, List<String> businessUnitList, String rStatus) {
            List<QueryCondition> conditions = new ArrayList();
            conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
            conditions.add(new QueryCondition(ConditionType.EQ, "correctCode", correctiveAction));
            if(!isNullorEmpty(rStatus)){
                conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", rStatus));
            }
            List<GCaCode> response = queryList(GCaCode.class, conditions);
            return response;
        }
        
        public GCaCode getCorrectiveActionCode(String correctiveActionCode, List<String> businessUnitList){
            List<QueryCondition> conditions = new ArrayList();
            conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
            conditions.add(new QueryCondition(ConditionType.EQ,"correctCode", correctiveActionCode));
            conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
            
            GCaCode result = querySingle(GCaCode.class, conditions);
            return result;
        }
        
        public void updateSaveCorrectiveActionCode(GCaCode correctiveActionCode, Boolean isNewRecord) throws Exception{
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if(isNewRecord){
                    correctiveActionCode.setRStatus("A");
                    session.save(correctiveActionCode);
                }
                else{
                    session.update(correctiveActionCode);
                }

                tx.commit();
                session.close();
            } catch (Exception e) {
                if (tx != null) {
                    tx.rollback();
                }
                session.close();
                throw e;
            }
        }
    
    public List<CaProcessReportFullDTO> getCaProcessReportList(String caRptType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaProcessReport> criteria = builder.createQuery(CaProcessReport.class);
        Root<CaProcessReport> root = criteria.from(CaProcessReport.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(2);
        if(!isNullorEmpty(caRptType)) {
            predicates.add(builder.like(root.get("caRptType"), caRptType));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("caRptTypeOrder")));
        List<CaProcessReport> recordList = session.createQuery(criteria).getResultList();

        if ( isNull( recordList ) ) {
            recordList = new ArrayList<>();
        }
        ArrayList<CaProcessReportFullDTO> dtoList = new ArrayList<>();
        for(CaProcessReport record : recordList) {
            CaProcessReportFullDTO dto = new CaProcessReportFullDTO();
            copyProperties(record, dto);
            dtoList.add(dto);
        }
        return dtoList;
    }
    
    public CaProcessReportFullDTO getCaProcessReport(String caRptType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getCaProcessReport(session, caRptType, businessUnitList);
    }
    
    public CaProcessReportFullDTO getCaProcessReport(Session session, String caRptType, List<String> businessUnitList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaProcessReport> criteria = builder.createQuery(CaProcessReport.class);
        Root<CaProcessReport> root = criteria.from(CaProcessReport.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(2);
        if(!isNullorEmpty(caRptType)) {
            predicates.add(builder.like(root.get("caRptType"), caRptType));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("caRptTypeOrder")));
        List<CaProcessReport> recordList = session.createQuery(criteria).getResultList();
        
        if(isNull(recordList) || recordList.isEmpty()) {
            return null;
        } else {
            CaProcessReportFullDTO dto = new CaProcessReportFullDTO();
            copyProperties(recordList.get(0), dto);
            return dto;
        }
    }
    
    public void updateSaveCaProcessReportRecord(CaProcessReport caType, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caType);
        } else {
            session.update(caType);
        }
    }
    
    public Boolean deleteCaProcessReportRecord(String caRptType, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append("FROM CA_PROCESS_REPORT \n");
        sb.append("WHERE CA_RPT_TYPE = :caRptType \n");
        sb.append("AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caRptType", caRptType);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
    
    public List<CaLetterDTO> getCaLetterList(String configName, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaLetter> criteria = builder.createQuery(CaLetter.class);
        Root<CaLetter> root = criteria.from(CaLetter.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(2);
        if(!isNullorEmpty(configName)) {
            predicates.add(builder.like(root.get("configName"), configName));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("configName")));
        List<CaLetter> recordList = session.createQuery(criteria).getResultList();

        if ( isNull( recordList ) ) {
            recordList = new ArrayList<>();
        }
        ArrayList<CaLetterDTO> dtoList = new ArrayList<>();
        for(CaLetter record : recordList) {
            CaLetterDTO dto = new CaLetterDTO();
            copyProperties(record, dto);
            dtoList.add(dto);
        }
        if(businessUnitList.size() > 1) {
            List<CaLetterDTO> oldDtoList = dtoList;
            dtoList = new ArrayList<>();
            for(CaLetterDTO dto : oldDtoList) {
                if(!"DEFAULT".equals(dto.getConfigName()) || !businessUnitList.get(1).equals(dto.getBusinessUnit())) {
                    dtoList.add(dto);
                }
            }
        }
        return dtoList;
    }
    
    public CaLetterDTO getCaLetter(String configName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaLetter> criteria = builder.createQuery(CaLetter.class);
        Root<CaLetter> root = criteria.from(CaLetter.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(2);
        if(!isNullorEmpty(configName)) {
            predicates.add(builder.like(root.get("configName"), configName));
        }
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<CaLetter> recordList = session.createQuery(criteria).getResultList();

        if(isNull(recordList) || recordList.isEmpty()) {
            return null;
        } else {
            CaLetterDTO dto = new CaLetterDTO();
            copyProperties(recordList.get(0), dto);
            return dto;
        }
    }
    
    public void updateSaveCaLetterRecord(CaLetter caType, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caType);
        } else {
            session.update(caType);
        }
    }
    
    public Boolean deleteCaLetterRecord(String configName, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append("FROM CA_LETTER CA_LETTER \n");
        sb.append("WHERE CA_LETTER.CONFIG_NAME = :configName \n");
        sb.append("AND CA_LETTER.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("configName", configName);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }

    public List<CaParetoDTO> caParetoGroupList(CaParetoRequestDTO req, String groupTable, String groupDesc, String joinCa,
                                               String joinGroup, List<String> businessUnitList, boolean activeBySiteCode){
        List<CaParetoDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );
        
        sb.append(" SELECT DISTINCT COALESCE( " + joinCa + " ,'') as groupRow, COUNT( DISTINCT ca.CASN ) as groupCount, de." + groupDesc + " as description \n"
                + " FROM CORRECT ca \n"
                + " LEFT JOIN CALINE_D lnd ON ca.BUSINESS_UNIT = lnd.BUSINESS_UNIT and ca.CASN = lnd.CASN \n" 
                + " LEFT JOIN CALINE_CA_CO lncaco ON ca.BUSINESS_UNIT = lncaco.BUSINESS_UNIT and ca.CASN = lncaco.CASN \n" 
                + " LEFT JOIN " + groupTable + " de ON ca.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinCa + " = de." + joinGroup + " \n" 
                + " WHERE ca.BUSINESS_UNIT in :businessUnitList \n");
        if(req.getCaType() != null && !req.getCaType().isEmpty()) {
                sb.append(" and ca.CA_TYPE in :caType \n");
        }
        if(req.getCaStatus() != null && !req.getCaStatus().isEmpty()) {
                sb.append(" and ca.CA_STATUS in :caStatus \n");
        }
        
        //allow blank groups 
        if(req.isShowBlank()== false){
            sb.append("and " + joinCa + " IS NOT NULL and " + joinCa + " <> '' \n");
        }
        
        //add in query fields for nonconform table
        sb.append(caParetoCorrectSelectSql(req));

        sb.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "ca", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));

        sb.append(" GROUP BY COALESCE(  " + joinCa + ", ''), de." + groupDesc + " \n"
                + " HAVING COUNT( DISTINCT ca.CASN ) >= :minPareto \n" 
                + " ORDER BY groupCount DESC \n" );
        
        System.out.println(sb.toString());
        
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameterList("businessUnitList", businessUnitList);
        if(req.getCaStatus() != null && !req.getCaStatus().isEmpty()) {
            query.setParameterList("caStatus", req.getCaStatus());
        }
        if(req.getCaType() != null && !req.getCaType().isEmpty()) {
            query.setParameterList("caType", req.getCaType());
        }
        query.setParameter("minPareto", req.getMinPareto());
        caParetoCorrectSelectParameters(query, req);
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            CaParetoDTO dto = new CaParetoDTO();
            dto.setHeaderValue2(isNullorEmpty((String)item[0]) ? null:  (String) item[0]);
            dto.setHeaderValue1(((Number) item[1]).longValue());
            dto.setHeaderValue3((String) item[2] );
            response.add( dto );
        }
        
        return response;
    }
    
    public List<CaParetoListDTO> caParetoCorrectList(CaParetoRequestDTO req, String group, String groupTable, String groupDesc, String joinCa, String joinGroup, List<String> businessUnitList){
        List<CaParetoListDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );

        sb.append(" SELECT DISTINCT ca.CANUMBER, ca.CA_STATUS, ca.CA_DATE_CREAT, ca.CA_SUMMARY, ca.CASN \n"
                + " FROM CORRECT ca \n"
                + " LEFT JOIN CALINE_D lnd ON ca.BUSINESS_UNIT = lnd.BUSINESS_UNIT and ca.NCSN = lnd.cCASN \n" 
                + " LEFT JOIN CALINE_CA_CO lncaco ON ca.BUSINESS_UNIT = lncaco.BUSINESS_UNIT and ca.NCSN = lncaco.CASN \n" 
                + " LEFT JOIN " + groupTable + " de ON ca.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinCa + " = de." + joinGroup + " \n"
                + " WHERE ca.BUSINESS_UNIT in :businessUnitList \n");
        if(req.getCaType() != null && !req.getCaType().isEmpty()) {
                sb.append(" and ca.CA_TYPE in :caType \n");
        }
        if(req.getCaStatus() != null && !req.getCaStatus().isEmpty()) {
                sb.append(" and ca.CA_STATUS in :caStatus \n");
        }
        if(group != null){
           sb.append(" and " + joinCa + " = :group \n" );
        } else {
            sb.append(" and " + joinCa + " IS NULL \n" );
        }
                
        
        //add in query fields for nonconform table
        sb.append(caParetoCorrectSelectSql(req));
                

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameterList("businessUnitList", businessUnitList);
        if(req.getCaStatus() != null && !req.getCaStatus().isEmpty()) {
            query.setParameterList("caStatus", req.getCaStatus());
        }
        if(req.getCaType() != null && !req.getCaType().isEmpty()) {
            query.setParameterList("caType", req.getCaType());
        }
        if(group != null){
            query.setParameter("group", group);
        }
        caParetoCorrectSelectParameters(query, req);
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            CaParetoListDTO dto = new CaParetoListDTO();
            dto.setCanumber((String) item[0] );
            dto.setCaStatus((String) item[1] );
            dto.setCaDateCreat((Date) item[2] );
            dto.setCaSummary((String) item[3] );
            dto.setCasn(((Number) item[4]).longValue());
            response.add( dto );
        }
        
        return response;
    }
    
    public List<CalineD> caParetoLineDList(Long casn, List<String> businessUnitList){
        List<CalineD> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );

        sb.append(" SELECT lineD.CA_LETTER \n"
                + " FROM NCLINE_D lineD \n"
                + " WHERE lineD.BUSINESS_UNIT in :businessUnitList \n"
                + " and lineD.CASN = :casn \n" );
                
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("cash", casn);
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            CalineD dto = new CalineD();
            dto.setCaLetter((String) item[0] );
            response.add( dto );
        }
        
        return response;
    }
    
    public List<CaParetoCountDTO> caParetoCountList(CaParetoRequestDTO req, String groupTable, String groupDesc, String joinCa, String joinGroup, List<String> businessUnitList){
        List<CaParetoCountDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );
        //Quantity Correcting 
        sb.append(" SELECT DISTINCT " + joinCa + " as groupRow, COUNT(*) as qtySum, de." + groupDesc + " as description \n"
                + " FROM CORRECT ca \n");
        sb.append(" LEFT JOIN " + groupTable + " de ON ca.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinCa + " = de." + joinGroup + " \n"
                + " WHERE ca.BUSINESS_UNIT in :businessUnitList \n");
        if(req.getCaType() != null && !req.getCaType().isEmpty()) {
                sb.append(" and ca.CA_TYPE in :caType \n");
        }
        if(req.getCaStatus() != null && !req.getCaStatus().isEmpty()) {
                sb.append(" and ca.CA_STATUS in :caStatus \n");
        }

        sb.append("and " + joinCa + " != '' \n");
        
        //allow blank groups 
        if(req.isShowBlank()== false){
            sb.append("and " + joinCa + " IS NOT NULL \n");
        }

        sb.append(" GROUP BY " + joinCa + ", de." + groupDesc + " \n" 
            + " HAVING COUNT(*) > :minPareto \n" 
            + " ORDER BY qtySum DESC \n" );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameterList("businessUnitList", businessUnitList);
        if(req.getCaStatus() != null && !req.getCaStatus().isEmpty()) {
            query.setParameterList("caStatus", req.getCaStatus());
        }
        if(req.getCaType() != null && !req.getCaType().isEmpty()) {
            query.setParameterList("caType", req.getCaType());
        }
        query.setParameter("minPareto", req.getMinPareto());
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            CaParetoCountDTO dto = new CaParetoCountDTO();
            dto.setGroup((String) item[0] );
            dto.setQtySum(((Number) item[1]).longValue() );
            dto.setGroupDesc((String) item[2] );
            response.add(dto);
        }
        
        return response;
    }
    
    private StringBuilder caParetoCorrectSelectSql(CaParetoRequestDTO req){
        StringBuilder sb = new StringBuilder( 2048 );
        if(!isNull(req.getDateCreatedTo())){
            sb.append(" and ca.CA_DATE_CREAT <= :dateCreatedTo \n");
        }
        if(!isNull(req.getDateCreatedFrom())){
            sb.append(" and ca.CA_DATE_CREAT >= :dateCreatedFrom \n");
        }
        
        if(!isNullorEmpty(req.getCaPn())) {
            if(req.getCaPn().contains("%") || req.getCaPn().contains("_")) {
               sb.append(" and ca.CA_PN Like :caPn \n"); 
            } else {
               sb.append(" and ca.CA_PN = :caPn \n");
            }
        }
        if(!isNullorEmpty(req.getCaNumber())) {
            if(req.getCaNumber().contains("%") || req.getCaNumber().contains("_")) {
               sb.append(" and ca.CANUMBER Like :caNumber \n"); 
            } else {
               sb.append(" and ca.CANUMBER = :caNumber \n");
            }
        }
        if(!isNullorEmpty(req.getCaCommodity())) {
            if(req.getCaCommodity().contains("%") || req.getCaCommodity().contains("_")) {
               sb.append(" and ca.CA_COMMODITY Like :caCommodity \n"); 
            } else {
               sb.append(" and ca.CA_COMMODITY = :caCommodity \n");
            }
        }
        if(!isNullorEmpty(req.getCaLocation())) {
            if(req.getCaLocation().contains("%") || req.getCaLocation().contains("_")) {
               sb.append(" and ca.CA_LOCATION Like :caLocation \n"); 
            } else {
               sb.append(" and ca.CA_LOCATION = :caLocation \n");
            }
        }
        if(!isNullorEmpty(req.getCaWhoResp())) {
            if(req.getCaWhoResp().contains("%") || req.getCaWhoResp().contains("_")) {
               sb.append(" and ca.CA_WHO_RESP Like :caWhoResp \n"); 
            } else {
               sb.append(" and ca.CA_WHO_RESP = :caWhoResp \n");
            }
        }
        if(!isNullorEmpty(req.getCaDeptResp())) {
            if(req.getCaDeptResp().contains("%") || req.getCaDeptResp().contains("_")) {
               sb.append(" and ca.CA_DEPT_RESP Like :caDeptResp \n"); 
            } else {
               sb.append(" and ca.CA_DEPT_RESP = :caDeptResp \n");
            }
        }
        if(!isNullorEmpty(req.getCaPo())) {
            if(req.getCaPo().contains("%") || req.getCaPo().contains("_")) {
               sb.append(" and ca.CA_PO Like :caPo \n"); 
            } else {
               sb.append(" and ca.CA_PO = :caPo \n");
            }
        }
        if(!isNullorEmpty(req.getCaSupplier())) {
            if(req.getCaSupplier().contains("%") || req.getCaSupplier().contains("_")) {
               sb.append(" and ca.CA_SUPPLIER Like :caSupplier \n"); 
            } else {
               sb.append(" and ca.CA_SUPPLIER = :caSupplier \n");
            }
        }
        if(!isNullorEmpty(req.getCaFactoryCode())) {
            if(req.getCaFactoryCode().contains("%") || req.getCaFactoryCode().contains("_")) {
               sb.append(" and ca.CA_FACTORY_CODE Like :caFactoryCode \n"); 
            } else {
               sb.append(" and ca.CA_FACTORY_CODE = :caFactoryCode \n");
            }
        }
        if(!isNullorEmpty(req.getCustomerNumber())) {
            if(req.getCustomerNumber().contains("%") || req.getCustomerNumber().contains("_")) {
               sb.append(" and ca.CUSTOMER_NUMBER Like :customerNumber \n"); 
            } else {
               sb.append(" and ca.CUSTOMER_NUMBER = :customerNumber \n");
            }
        }
        if(!isNullorEmpty(req.getCaContract())) {
            if(req.getCaContract().contains("%") || req.getCaContract().contains("_")) {
               sb.append(" and ca.CA_CONTRACT Like :caContract \n"); 
            } else {
               sb.append(" and ca.CA_CONTRACT = :caContract \n");
            }
        }
        if(!isNullorEmpty(req.getCaProject())) {
            if(req.getCaProject().contains("%") || req.getCaProject().contains("_")) {
               sb.append(" and ca.CA_PROJECT Like :caProject \n"); 
            } else {
               sb.append(" and ca.CA_PROJECT = :caProject \n");
            }
        }
        if(!isNullorEmpty(req.getCaPriority())) {
            if(req.getCaPriority().contains("%") || req.getCaPriority().contains("_")) {
               sb.append(" and ca.CA_PRIORITY Like :caPriority \n"); 
            } else {
               sb.append(" and ca.CA_PRIORITY = :caPriority \n");
            }
        }
        if(!isNullorEmpty(req.getCaProgramcode())) {
            if(req.getCaProgramcode().contains("%") || req.getCaProgramcode().contains("_")) {
               sb.append(" and ca.CA_PROGRAMCODE Like :caProgramcode \n"); 
            } else {
               sb.append(" and ca.CA_PROGRAMCODE = :caProgramcode \n");
            }
        }
        if (req.getCaLn() != null) {
            sb.append(" and ca.CA_LN = :poLineNum \n");
        }
        if (!isNullorEmpty(req.getCaRecNum())) {
            if (req.getCaRecNum().contains("%") || req.getCaRecNum().contains("_")) {
                sb.append(" and ca.CA_REC_NUM Like :caRecNum \n");
            } else {
                sb.append(" and ca.CA_REC_NUM = :caRecNum \n");
            }
        }
        if (!isNullorEmpty(req.getWorkCenter())) {
            if (req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")) {
                sb.append(" and ca.WORK_CENTER Like :workCenter \n");
            } else {
                sb.append(" and ca.WORK_CENTER = :workCenter \n");
            }
        }
        return sb;
    }
    
    private StringBuilder caParetoCorrectSelectParameters(NativeQuery query, CaParetoRequestDTO req){
        StringBuilder sb = new StringBuilder( 2048 );
        if(!isNull(req.getDateCreatedTo())){
            query.setParameter("dateCreatedTo", req.getDateCreatedTo());
        }
        if(!isNull(req.getDateCreatedFrom())){
            query.setParameter("dateCreatedFrom", req.getDateCreatedFrom());
        }
        if(!isNullorEmpty(req.getCaPn())) {
            query.setParameter("caPn", req.getCaPn());
        }
        if(!isNullorEmpty(req.getCaNumber())) {
            query.setParameter("caNumber", req.getCaNumber());
        }
        if(!isNullorEmpty(req.getCaCommodity())) {
            query.setParameter("caCommodity", req.getCaCommodity());
        }
        if(!isNullorEmpty(req.getCaLocation())) {
            query.setParameter("caLocation", req.getCaLocation());
        }
        if(!isNullorEmpty(req.getCaWhoResp())) {
            query.setParameter("caWhoResp", req.getCaWhoResp());
        }
        if(!isNullorEmpty(req.getCaDeptResp())) {
            query.setParameter("caDeptResp", req.getCaDeptResp());
        }
        if(!isNullorEmpty(req.getCaPo())) {
            query.setParameter("caPo", req.getCaPo());
        }
        if(!isNullorEmpty(req.getCaSupplier())) {
            query.setParameter("caSupplier", req.getCaSupplier());
        }
        if(!isNullorEmpty(req.getCaFactoryCode())) {
            query.setParameter("caFactoryCode", req.getCaFactoryCode());
        }
        if(!isNullorEmpty(req.getCustomerNumber())) {
            query.setParameter("customerNumber", req.getCustomerNumber());
        }
        if(!isNullorEmpty(req.getCaContract())) {
            query.setParameter("caContract", req.getCaContract());
        }
        if(!isNullorEmpty(req.getCaProject())) {
            query.setParameter("caProject", req.getCaProject());
        }
        if(!isNullorEmpty(req.getCaPriority())) {
            query.setParameter("caPriority", req.getCaPriority());
        }
        if(!isNullorEmpty(req.getCaProgramcode())) {
            query.setParameter("caProgramcode", req.getCaProgramcode());
        }
        if (req.getCaLn() != null) {
            query.setParameter("poLineNum", req.getCaLn());
        }
        if (!isNullorEmpty(req.getCaRecNum())) {
            query.setParameter("caRecNum", req.getCaRecNum());
        }
        if (!isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }
        return sb;
    }
    
    public List<Correct> getCaLateLetter(CaLateLetterRequestDTO request, String businessUnit, boolean activeBySiteCode) {
//        Date date = utilDAO.getCurrentUTCDate();
        
        List<Correct> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );

        sb.append(" SELECT DISTINCT ca.CANUMBER, ca.CA_SUMMARY, ca.CA_DATE_CREAT, ca.CA_DATE_REQ, ca.CA_NCNUMBER, ca.CA_STATUS, ca.CA_EXTENSION, ca.CA_FLW_ACTION_DUE \n");
        sb.append(" FROM CORRECT ca \n");
//        sb.append(" WHERE ca.CA_DATE_REQ < (:date) ");
        sb.append(" WHERE ca.BUSINESS_UNIT = :businessUnit ");
        sb.append(" AND ca.CA_STATUS <> 'CLS'");
        sb.append(" AND ca.CA_STATUS <> 'VD'");
        
        if(!isNullorEmpty(request.getCaSupplier())) {
            if(request.getCaSupplier().contains("%") || request.getCaSupplier().contains("_")) {
               sb.append(" AND ca.CA_SUPPLIER LIKE (:caSupplier) \n"); 
            } else {
               sb.append(" AND ca.CA_SUPPLIER = (:caSupplier) \n");
            }
        }
        if(!isNullorEmpty(request.getSiteCode())) {
            if(request.getSiteCode().contains("%") || request.getSiteCode().contains("_")) {
               sb.append(" AND ca.SITE_CODE LIKE (:siteCode) \n"); 
            } else {
               sb.append(" AND ca.SITE_CODE = (:siteCode) \n");
            }
        }
        if(!isNullorEmpty(request.getCaSupPn())) {
            if(request.getCaSupPn().contains("%") || request.getCaSupPn().contains("_")) {
               sb.append(" AND ca.CA_SUP_PN LIKE (:caSupPn) \n"); 
            } else {
               sb.append(" AND ca.CA_SUP_PN = (:caSupPn) \n");
            }
        }
        if(!isNullorEmpty(request.getCanumber())) {
            if(request.getCanumber().contains("%") || request.getCanumber().contains("_")) {
               sb.append(" AND ca.CANUMBER LIKE (:canumber) \n"); 
            } else {
               sb.append(" AND ca.CANUMBER = (:canumber) \n");
            }
        }
        if(!isNullorEmpty(request.getCaWhoResp())) {
            if(request.getCaWhoResp().contains("%") || request.getCaWhoResp().contains("_")) {
               sb.append(" AND ca.CA_WHO_RESP LIKE (:caWhoResp) \n"); 
            } else {
               sb.append(" AND ca.CA_WHO_RESP = (:caWhoResp) \n");
            }
        }
        if(!isNullorEmpty(request.getCaPn())) {
            if(request.getCaPn().contains("%") || request.getCaPn().contains("_")) {
               sb.append(" AND ca.CA_PN LIKE (:caPn) \n"); 
            } else {
               sb.append(" AND ca.CA_PN = (:caPn) \n");
            }
        }
        if(!isNullorEmpty(request.getCaContract())) {
            if(request.getCaContract().contains("%") || request.getCaContract().contains("_")) {
               sb.append(" AND ca.CA_CONTRACT LIKE (:caContract) \n"); 
            } else {
               sb.append(" AND ca.CA_CONTRACT = (:caContract) \n");
            }
        }
        if(!isNullorEmpty(request.getCaType())) {
            if(request.getCaType().contains("%") || request.getCaType().contains("_")) {
               sb.append(" AND ca.CA_TYPE LIKE (:caType) \n"); 
            } else {
               sb.append(" AND ca.CA_TYPE = (:caType) \n");
            }
        }
        if(!isNullorEmpty(request.getCaLocation())) {
            if(request.getCaLocation().contains("%") || request.getCaLocation().contains("_")) {
               sb.append(" AND ca.CA_LOCATION LIKE (:caLocation) \n"); 
            } else {
               sb.append(" AND ca.CA_LOCATION = (:caLocation) \n");
            }
        }
        if(!isNullorEmpty(request.getCaFactoryCode())) {
            if(request.getCaFactoryCode().contains("%") || request.getCaFactoryCode().contains("_")) {
               sb.append(" AND ca.CA_FACTORY_CODE LIKE (:caFactoryCode) \n");
            } else {
               sb.append(" AND ca.CA_FACTORY_CODE = (:caFactoryCode) \n");
            }
        }
        if(!isNullorEmpty(request.getCaProject())) {
            if(request.getCaProject().contains("%") || request.getCaProject().contains("_")) {
               sb.append(" AND ca.CA_PROJECT LIKE (:caProject) \n"); 
            } else {
               sb.append(" AND ca.CA_PROJECT = (:caProject) \n");
            }
        }
        if(!isNullorEmpty(request.getCaPriority())) {
            if(request.getCaPriority().contains("%") || request.getCaPriority().contains("_")) {
               sb.append(" AND ca.CA_PRIORITY LIKE (:caPriority) \n"); 
            } else {
               sb.append(" AND ca.CA_PRIORITY = (:caPriority) \n");
            }
        }
        if(!isNullorEmpty(request.getCaProgramcode())) {
            if(request.getCaProgramcode().contains("%") || request.getCaProgramcode().contains("_")) {
               sb.append(" AND ca.CA_PROGRAMCODE LIKE (:caProgramcode) \n"); 
            } else {
               sb.append(" AND ca.CA_PROGRAMCODE = (:caProgramcode) \n");
            }
        }
        sb.append(utilDAO.getSupplierRestrictSQL(request.getSupplierSiteCodeMap(), "ca", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));

        NativeQuery query = session.createNativeQuery( sb.toString() );
//        query.setParameter("date", date);
        query.setParameter("businessUnit", businessUnit);
        
        if(!isNullorEmpty(request.getCaSupplier())) {
            query.setParameter("caSupplier", request.getCaSupplier());
        }
        if(!isNullorEmpty(request.getSiteCode())) {
            query.setParameter("siteCode", request.getSiteCode());
        }
        if(!isNullorEmpty(request.getCaSupPn())) {
            query.setParameter("caSupPn", request.getCaSupPn());
        }
        if(!isNullorEmpty(request.getCanumber())) {
            query.setParameter("canumber", request.getCanumber());
        }
        if(!isNullorEmpty(request.getCaWhoResp())) {
            query.setParameter("caWhoResp", request.getCaWhoResp());
        }
        if(!isNullorEmpty(request.getCaPn())) {
            query.setParameter("caPn", request.getCaPn());
        }
        if(!isNullorEmpty(request.getCaContract())) {
            query.setParameter("caContract", request.getCaContract());
        }
        if(!isNullorEmpty(request.getCaType())) {
            query.setParameter("caType", request.getCaType());
        }
        if(!isNullorEmpty(request.getCaLocation())) {
            query.setParameter("caLocation", request.getCaLocation());
        }
        if(!isNullorEmpty(request.getCaFactoryCode())) {
            query.setParameter("caFactoryCode", request.getCaFactoryCode());
        }
        if(!isNullorEmpty(request.getCaProject())) {
            query.setParameter("caProject", request.getCaProject());
        }
        if(!isNullorEmpty(request.getCaPriority())) {
            query.setParameter("caPriority", request.getCaPriority());
        }
        if(!isNullorEmpty(request.getCaProgramcode())) {
            query.setParameter("caProgramcode", request.getCaProgramcode());
        }
        
        List<Object[]> results = query.list();
        if(results != null && !results.isEmpty()) {
            for(Object[] result : results) {
                Correct entry = new Correct();
                entry.setCanumber((String)result[0]);
                entry.setCaSummary((String)result[1]);
                entry.setCaDateCreat((Date)result[2]);
                entry.setCaDateReq((Date)result[3]);
                entry.setCaNcnumber((String)result[4]);
                entry.setCaStatus((String)result[5]);
                entry.setCaExtension((Date)result[6]);
                entry.setCaFlwActionDue((Date)result[7]);
                response.add(entry);
            }
        }

        return response;
    }
    
    public List<CaAgingGroupDTO> getCaAging(CaAgingReportRequestDTO request, List<String> businessUnits, Map<String, String> groupByMap, boolean activeBySiteCode) {
        Session session = sessionFactory.getCurrentSession();
        boolean showGroupInfo = getShowGroupInfo(groupByMap);
        String queryString = getCaAgingSqlString(groupByMap, request, activeBySiteCode);
        
        NativeQuery query = session.createNativeQuery( queryString );
        if (request.getDateOfActionFrom() != null) {
            query.setParameter("dateOfActionFrom", request.getDateOfActionFrom());
        }
        if (request.getDateOfActionTo() != null) {
            query.setParameter("dateOfActionTo", request.getDateOfActionTo());
        }
        query.setParameterList("businessUnits", businessUnits);
        query.setParameterList("caTypes", request.getCaTypes());
        query.setParameterList("caStatuses", request.getCaStatuses());
        
        if(!isNullorEmpty(request.getCanumber())) {
            query.setParameter("canumber", request.getCanumber());
        }
        if(!isNullorEmpty(request.getCaPo())) {
            query.setParameter("caPo", request.getCaPo());
        }
        if(!isNull(request.getCaLn())) {
            query.setParameter("caLn", request.getCaLn());
        }
        if(!isNullorEmpty(request.getCaSupplier())) {
            query.setParameter("caSupplier", request.getCaSupplier());
        }
        if(!isNullorEmpty(request.getCaSupPn())) {
            query.setParameter("caSupPn", request.getCaSupPn());
        }
        if(!isNullorEmpty(request.getCaPn())) {
            query.setParameter("caPn", request.getCaPn());
        }
        if(!isNullorEmpty(request.getCaCommodity())) {
            query.setParameter("caCommodity", request.getCaCommodity());
        }
        if(!isNull(request.getPartStdCost())) {
            query.setParameter("partStdCost", request.getPartStdCost());
        }
        if(!isNullorEmpty(request.getCaWhoResp())) {
            query.setParameter("caWhoResp", request.getCaWhoResp());
        }
        if(!isNullorEmpty(request.getCaContract())) {
            query.setParameter("caContract", request.getCaContract());
        }
        if(!isNullorEmpty(request.getCaLocation())) {
            query.setParameter("caLocation", request.getCaLocation());
        }
        if(!isNullorEmpty(request.getFactoryCode())) {
            query.setParameter("caFactoryCode", request.getFactoryCode());
        }
        if(!isNullorEmpty(request.getCaProject())) {
            query.setParameter("caProject", request.getCaProject());
        }
        if(!isNullorEmpty(request.getCaPriority())) {
            query.setParameter("caPriority", request.getCaPriority());
        }
        if(!isNullorEmpty(request.getCaProgramcode())) {
            query.setParameter("caProgramcode", request.getCaProgramcode());
        }
        if(!isNullorEmpty(request.getCustomerNumber())) {
            query.setParameter("customerNumber", request.getCustomerNumber());
        }
        if(!isNullorEmpty(request.getWorkCenter())) {
            query.setParameter("workCenter", request.getWorkCenter());
        }
        
        List<Object[]> results = query.list();
        Map<String, CaAgingGroupDTO> caAgingGroupMap = new HashMap<>();
        if(results != null && !results.isEmpty()) {
            for(Object[] result : results) {
                CaAgingSubgroupDTO subgroupDTO = new CaAgingSubgroupDTO();
                subgroupDTO.setBeforeStatus((String)result[0]);
                subgroupDTO.setAfterStatus((String)result[1]);
                subgroupDTO.setCaQty(Long.parseLong(((Number)result[2]).toString()));
                subgroupDTO.setDelayTime((BigDecimal)result[3]);
                subgroupDTO.setAvgHoursDelay((BigDecimal)result[4]);
                subgroupDTO.setAvgDaysDelay((BigDecimal)result[5]);
                String groupValue = (String)result[0];
                if(!"beforeStat".equals(request.getGroupBy())) {
                     groupValue = result[6] != null ? (result[6].toString().isEmpty() ? null : result[6].toString()) : null;
                }
                String groupDesc = null;
                if(showGroupInfo) {
                    groupDesc = (String)result[7];
                }
                
                CaAgingGroupDTO groupDTO = caAgingGroupMap.get(groupValue);
                if(groupDTO == null) {
                    groupDTO = new CaAgingGroupDTO();
                    groupDTO.setGroupHeader(groupByMap.get("groupHeader"));
                    groupDTO.setGroup(groupValue);
                    groupDTO.setGroupDesc(groupDesc);
                    groupDTO.setCaAgingList(new ArrayList<CaAgingSubgroupDTO>());
                    caAgingGroupMap.put(groupValue, groupDTO);
                }
                groupDTO.getCaAgingList().add(subgroupDTO);
            }
        }
        
        for(Map.Entry<String, CaAgingGroupDTO> entry : caAgingGroupMap.entrySet()) {
            long totalCaQty = 0;
            BigDecimal totalHoursDelay = BigDecimal.ZERO;
            BigDecimal totalDaysDelay = BigDecimal.ZERO;
            CaAgingGroupDTO group = entry.getValue();
            for(CaAgingSubgroupDTO subgroup : group.getCaAgingList()) {
                totalCaQty += subgroup.getCaQty();
                BigDecimal weightedAvgHoursDelay =
                        subgroup.getAvgHoursDelay().multiply(BigDecimal.valueOf(subgroup.getCaQty()));
                totalHoursDelay = totalHoursDelay.add(weightedAvgHoursDelay);
                BigDecimal weightedAvgDaysDelay =
                        subgroup.getAvgDaysDelay().multiply(BigDecimal.valueOf(subgroup.getCaQty()));
                totalDaysDelay = totalDaysDelay.add(weightedAvgDaysDelay);
            }
            group.setAvgHoursDelay(totalHoursDelay.divide(BigDecimal.valueOf(totalCaQty), 6, RoundingMode.HALF_UP));
            group.setAvgDaysDelay(totalDaysDelay.divide(BigDecimal.valueOf(totalCaQty), 6, RoundingMode.HALF_UP));
            group.setTotalCaQty(totalCaQty);
            group.setTotalDelayTime(totalHoursDelay);
        }

        List<CaAgingGroupDTO> response = new ArrayList<>(caAgingGroupMap.values());
        
        return response;
    }

    private boolean getShowGroupInfo(Map<String, String> groupByMap) {
        return groupByMap.get("groupTable") != null && groupByMap.get("joinGroup") != null && groupByMap.get("groupDesc") != null;
    }

    public String getCaAgingSqlString(Map<String, String> groupByMap, CaAgingReportRequestDTO request, boolean activeBySiteCode) {
        boolean showGroupInfo = getShowGroupInfo(groupByMap);
        StringBuilder sb = new StringBuilder( 2048 );
        String joinCa = (", " + groupByMap.get("joinCa"));
        sb.append(" SELECT aging.BEFORE_STAT, aging.AFTER_STAT, COUNT(*) as agingCount, SUM(aging.DELAY_MIN) / 60.0 as sumDelay, AVG(aging.DELAY_MIN) / 60.0 as avgDelay, AVG(aging.DELAY_MIN) / 480.0 avgDelayInDay");
        if("beforeStat".equals(request.getGroupBy())) {
            joinCa = "";
            sb.append(" \n");
        } else if("actionDate".equals(request.getGroupBy())) {
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                joinCa = ", TO_CHAR(aging.ACTION_DATE, 'yyyy/mm/dd') ";
            } else {
                joinCa = ", CONVERT(nvarchar(12), aging.ACTION_DATE, 111) ";
            }

            sb.append(joinCa + "as actionDate \n");
        }
        else {
            sb.append(joinCa + " \n");
        }
        if(showGroupInfo) {
            sb.append(" , grp." + groupByMap.get("groupDesc") + " \n");
        }
        sb.append(" FROM CORRECT ca \n");
        sb.append(" INNER JOIN CA_AGING aging ON ca.casn = aging.casn and ca.BUSINESS_UNIT = aging.BUSINESS_UNIT \n");
        if(showGroupInfo) {
            sb.append(" LEFT JOIN " + groupByMap.get("groupTable") + " grp ON " + groupByMap.get("joinCa") + " = grp." + groupByMap.get("joinGroup") + " and ca.BUSINESS_UNIT = grp.BUSINESS_UNIT \n");
        }
        sb.append(" WHERE ca.CA_TYPE in (:caTypes) \n");
        if (request.getDateOfActionFrom() != null) {
            sb.append(" AND aging.ACTION_DATE >= (:dateOfActionFrom) \n");
        }
        if (request.getDateOfActionTo() != null) {
            sb.append(" AND aging.ACTION_DATE <= (:dateOfActionTo) \n");
        }
        sb.append(" AND ca.CA_STATUS in (:caStatuses)");
        sb.append(" AND ca.BUSINESS_UNIT IN (:businessUnits) \n");
        sb.append(" AND aging.BEFORE_STAT <> '-' \n");
        if(!isNullorEmpty(request.getCanumber())) {
            if(request.getCanumber().contains("%") || request.getCanumber().contains("_")) {
                sb.append(" AND ca.CANUMBER LIKE (:canumber) \n");
            } else {
                sb.append(" AND ca.CANUMBER = (:canumber) \n");
            }
        }
        if(!isNullorEmpty(request.getCaPo())) {
            if(request.getCaPo().contains("%") || request.getCaPo().contains("_")) {
                sb.append(" AND ca.CA_PO LIKE (:caPo) \n");
            } else {
                sb.append(" AND ca.CA_PO = (:caPo) \n");
            }
        }
        if(!isNull(request.getCaLn())) {
            sb.append(" AND ca.CA_LN = (:caLn) \n");
        }
        if(!isNullorEmpty(request.getCaSupplier())) {
            if(request.getCaSupplier().contains("%") || request.getCaSupplier().contains("_")) {
                sb.append(" AND ca.CA_SUPPLIER LIKE (:caSupplier) \n");
            } else {
                sb.append(" AND ca.CA_SUPPLIER = (:caSupplier) \n");
            }
        }
        if(!isNullorEmpty(request.getCaSupPn())) {
            if(request.getCaSupPn().contains("%") || request.getCaSupPn().contains("_")) {
                sb.append(" AND ca.CA_SUP_PN LIKE (:caSupPn) \n");
            } else {
                sb.append(" AND ca.CA_SUP_PN = (:caSupPn) \n");
            }
        }
        if(!isNullorEmpty(request.getCaPn())) {
            if(request.getCaPn().contains("%") || request.getCaPn().contains("_")) {
                sb.append(" AND ca.CA_PN LIKE (:caPn) \n");
            } else {
                sb.append(" AND ca.CA_PN = (:caPn) \n");
            }
        }
        if(!isNullorEmpty(request.getCaCommodity())) {
            if(request.getCaCommodity().contains("%") || request.getCaCommodity().contains("_")) {
                sb.append(" AND ca.CA_COMMODITY LIKE (:caCommodity) \n");
            } else {
                sb.append(" AND ca.CA_COMMODITY = (:caCommodity) \n");
            }
        }
        if(!isNull(request.getPartStdCost())) {
            sb.append(" AND ca.CA_PN_COST = (:partStdCost) \n");
        }
        if(!isNullorEmpty(request.getCaWhoResp())) {
            if(request.getCaWhoResp().contains("%") || request.getCaWhoResp().contains("_")) {
                sb.append(" AND ca.CA_WHO_RESP LIKE (:caWhoResp) \n");
            } else {
                sb.append(" AND ca.CA_WHO_RESP = (:caWhoResp) \n");
            }
        }
        if(!isNullorEmpty(request.getCaContract())) {
            if(request.getCaContract().contains("%") || request.getCaContract().contains("_")) {
                sb.append(" AND ca.CA_CONTRACT LIKE (:caContract) \n");
            } else {
                sb.append(" AND ca.CA_CONTRACT = (:caContract) \n");
            }
        }
        if(!isNullorEmpty(request.getCaLocation())) {
            if(request.getCaLocation().contains("%") || request.getCaLocation().contains("_")) {
                sb.append(" AND ca.CA_LOCATION LIKE (:caLocation) \n");
            } else {
                sb.append(" AND ca.CA_LOCATION = (:caLocation) \n");
            }
        }
        if(!isNullorEmpty(request.getFactoryCode())) {
            if(request.getFactoryCode().contains("%") || request.getFactoryCode().contains("_")) {
                sb.append(" AND ca.CA_FACTORY_CODE LIKE (:caFactoryCode) \n");
            } else {
                sb.append(" AND ca.CA_FACTORY_CODE = (:caFactoryCode) \n");
            }
        }
        if(!isNullorEmpty(request.getCaProject())) {
            if(request.getCaProject().contains("%") || request.getCaProject().contains("_")) {
                sb.append(" AND ca.CA_PROJECT LIKE (:caProject) \n");
            } else {
                sb.append(" AND ca.CA_PROJECT = (:caProject) \n");
            }
        }
        if(!isNullorEmpty(request.getCaPriority())) {
            if(request.getCaPriority().contains("%") || request.getCaPriority().contains("_")) {
                sb.append(" AND ca.CA_PRIORITY LIKE (:caPriority) \n");
            } else {
                sb.append(" AND ca.CA_PRIORITY = (:caPriority) \n");
            }
        }
        if(!isNullorEmpty(request.getCaProgramcode())) {
            if(request.getCaProgramcode().contains("%") || request.getCaProgramcode().contains("_")) {
                sb.append(" AND ca.CA_PROGRAMCODE LIKE (:caProgramcode) \n");
            } else {
                sb.append(" AND ca.CA_PROGRAMCODE = (:caProgramcode) \n");
            }
        }
        if(!isNullorEmpty(request.getCustomerNumber())) {
            if(request.getCustomerNumber().contains("%") || request.getCustomerNumber().contains("_")) {
                sb.append(" AND ca.CUSTOMER_NUMBER LIKE (:customerNumber) \n");
            } else {
                sb.append(" AND ca.CUSTOMER_NUMBER = (:customerNumber) \n");
            }
        }
        if(!isNullorEmpty(request.getWorkCenter())) {
            if(request.getWorkCenter().contains("%") || request.getWorkCenter().contains("_")) {
                sb.append(" AND ca.WORK_CENTER LIKE (:workCenter) \n");
            } else {
                sb.append(" AND ca.WORK_CENTER = (:workCenter) \n");
            }
        }
        sb.append(utilDAO.getSupplierRestrictSQL(request.getSupplierSiteCodeMap(), "ca", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));

        sb.append(" GROUP BY aging.BEFORE_STAT, aging.AFTER_STAT " + joinCa);
        if(showGroupInfo) {
            sb.append(" , grp." + groupByMap.get("groupDesc"));
        }
        return sb.toString();
    }
    
    public List<CaListingCaTypeDTO> getCaListing(CaListingReportRequestDTO request, List<String> businessUnits, boolean activeBySiteCode) {
        Session session = sessionFactory.getCurrentSession();
        String queryString = getCaListingSql(request, activeBySiteCode);
        String businessUnitTimeZoneId = businessUnitDAO.getBuTimeZone(businessUnits.get(0));
        
        NativeQuery query = session.createNativeQuery( queryString );
        if (request.getCaDateCreatFrom() != null) {
            query.setParameter("caDateCreatFrom", request.getCaDateCreatFrom());
        }
        if (request.getCaDateCreatTo() != null) {
            query.setParameter("caDateCreatTo", request.getCaDateCreatTo());
        }
        query.setParameterList("businessUnits", businessUnits);
        query.setParameterList("caTypes", request.getCaTypes());
        query.setParameterList("caStatuses", request.getCaStatuses());
        
        if(!isNullorEmpty(request.getCanumber())) {
            query.setParameter("canumber", request.getCanumber());
        }
        if(!isNullorEmpty(request.getCaPo())) {
            query.setParameter("caPo", request.getCaPo());
        }
        if(!isNull(request.getCaLn())) {
            query.setParameter("caLn", request.getCaLn());
        }
        if(!isNullorEmpty(request.getCaSupplier())) {
            query.setParameter("caSupplier", request.getCaSupplier());
        }
        if(!isNullorEmpty(request.getCaSupPn())) {
            query.setParameter("caSupPn", request.getCaSupPn());
        }
        if(!isNullorEmpty(request.getCaPn())) {
            query.setParameter("caPn", request.getCaPn());
        }
        if(!isNullorEmpty(request.getCaCommodity())) {
            query.setParameter("caCommodity", request.getCaCommodity());
        }
        if(!isNull(request.getPartStdCost())) {
            query.setParameter("partStdCost", request.getPartStdCost());
        }
        if(!isNullorEmpty(request.getCaWhoResp())) {
            query.setParameter("caWhoResp", request.getCaWhoResp());
        }
        if(!isNullorEmpty(request.getCaContract())) {
            query.setParameter("caContract", request.getCaContract());
        }
        if(!isNullorEmpty(request.getCaLocation())) {
            query.setParameter("caLocation", request.getCaLocation());
        }
        if(!isNullorEmpty(request.getFactoryCode())) {
            query.setParameter("caFactoryCode", request.getFactoryCode());
        }
        if(!isNullorEmpty(request.getCaProject())) {
            query.setParameter("caProject", request.getCaProject());
        }
        if(!isNullorEmpty(request.getCaPriority())) {
            query.setParameter("caPriority", request.getCaPriority());
        }
        if(!isNullorEmpty(request.getCaProgramcode())) {
            query.setParameter("caProgramcode", request.getCaProgramcode());
        }
        if(!isNullorEmpty(request.getCustomerNumber())) {
            query.setParameter("customerNumber", request.getCustomerNumber());
        }
        if(!isNullorEmpty(request.getWorkCenter())) {
            query.setParameter("workCenter", request.getWorkCenter());
        }
        
        List<CaListingCaTypeDTO> response = new ArrayList();
        List<Object[]> results = query.list();
        Map<String, Map<String, List<Correct>>> caTypeMap = new TreeMap<>();
        if(results != null && !results.isEmpty()) {
            for(Object[] result : results) {
                Correct correct = new Correct();
                correct.setCanumber((String)result[0]);
                correct.setCaPn((String)result[1]);
                correct.setCaQtyNc((BigDecimal)result[2]);
                correct.setCaSummary((String)result[3]);
                correct.setCaDateCreat(dateUtils.convertTimeZone((Date)result[4], "UTC",businessUnitTimeZoneId ));
                correct.setCustomerDueDate((Date)result[5]);
                correct.setCaExtension((Date)result[6]);
                correct.setCaType((String)result[7]);
                correct.setCaStatus((String)result[8]);
                List<Correct> entries;
                Map<String, List<Correct>> caStatusMap;
                if((caStatusMap = caTypeMap.get(correct.getCaType())) == null) {
                    caStatusMap = new TreeMap<>();
                    entries = new ArrayList<>();
                    entries.add(correct);
                    caStatusMap.put(correct.getCaStatus(), entries);
                    caTypeMap.put(correct.getCaType(), caStatusMap);
                } else if ((entries = caStatusMap.get(correct.getCaStatus())) == null) {
                    entries = new ArrayList<>();
                    entries.add(correct);
                    caStatusMap.put(correct.getCaStatus(), entries);
                } else {
                    entries.add(correct);
                }
            }
        }
        
        for(Map.Entry<String, Map<String, List<Correct>>> caTypeEntry : caTypeMap.entrySet()) {
            String caType = caTypeEntry.getKey();
            List<CaListingCaStatusDTO> caStatusList = new ArrayList();
            for(Map.Entry<String, List<Correct>> caStatusEntry : caTypeEntry.getValue().entrySet()) {
                String caStatus = caStatusEntry.getKey();
                CaListingCaStatusDTO caStatusDTO = new CaListingCaStatusDTO();
                caStatusDTO.setCaStatus(caStatus);
                caStatusDTO.setCaList(caStatusEntry.getValue());
                caStatusList.add(caStatusDTO);
            }
            CaListingCaTypeDTO caTypeDTO = new CaListingCaTypeDTO();
            caTypeDTO.setCaType(caType);
            caTypeDTO.setCaStatusList(caStatusList);
            response.add(caTypeDTO);
        }
        
        return response;
    }

    public String getCaListingSql(CaListingReportRequestDTO request, boolean activeBySiteCode) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append(" SELECT ca.CANUMBER, ca.CA_PN, ca.CA_QTY_NC, ca.CA_SUMMARY, ca.CA_DATE_CREAT, ca.CUSTOMER_DUE_DATE, ca.CA_EXTENSION, ca.CA_TYPE, ca.CA_STATUS \n");
        sb.append(" FROM CORRECT ca \n");
        sb.append(" WHERE ca.CA_TYPE in (:caTypes) \n");
        if (request.getCaDateCreatFrom() != null) {
            sb.append(" AND ca.CA_DATE_CREAT >= (:caDateCreatFrom) \n");
        }
        if (request.getCaDateCreatTo() != null) {
            sb.append(" AND ca.CA_DATE_CREAT <= (:caDateCreatTo) \n");
        }
        sb.append(" AND ca.CA_STATUS in (:caStatuses)");
        sb.append(" AND ca.BUSINESS_UNIT IN (:businessUnits) \n");
        if (!isNullorEmpty(request.getCanumber())) {
            if (request.getCanumber().contains("%") || request.getCanumber().contains("_")) {
                sb.append(" AND ca.CANUMBER LIKE (:canumber) \n");
            } else {
                sb.append(" AND ca.CANUMBER = (:canumber) \n");
            }
        }
        if (!isNullorEmpty(request.getCaPo())) {
            if (request.getCaPo().contains("%") || request.getCaPo().contains("_")) {
                sb.append(" AND ca.CA_PO LIKE (:caPo) \n");
            } else {
                sb.append(" AND ca.CA_PO = (:caPo) \n");
            }
        }
        if (!isNull(request.getCaLn())) {
            sb.append(" AND ca.CA_LN = (:caLn) \n");
        }
        if (!isNullorEmpty(request.getCaSupplier())) {
            if (request.getCaSupplier().contains("%") || request.getCaSupplier().contains("_")) {
                sb.append(" AND ca.CA_SUPPLIER LIKE (:caSupplier) \n");
            } else {
                sb.append(" AND ca.CA_SUPPLIER = (:caSupplier) \n");
            }
        }
        if (!isNullorEmpty(request.getCaSupPn())) {
            if (request.getCaSupPn().contains("%") || request.getCaSupPn().contains("_")) {
                sb.append(" AND ca.CA_SUP_PN LIKE (:caSupPn) \n");
            } else {
                sb.append(" AND ca.CA_SUP_PN = (:caSupPn) \n");
            }
        }
        if (!isNullorEmpty(request.getCaPn())) {
            if (request.getCaPn().contains("%") || request.getCaPn().contains("_")) {
                sb.append(" AND ca.CA_PN LIKE (:caPn) \n");
            } else {
                sb.append(" AND ca.CA_PN = (:caPn) \n");
            }
        }
        if (!isNullorEmpty(request.getCaCommodity())) {
            if (request.getCaCommodity().contains("%") || request.getCaCommodity().contains("_")) {
                sb.append(" AND ca.CA_COMMODITY LIKE (:caCommodity) \n");
            } else {
                sb.append(" AND ca.CA_COMMODITY = (:caCommodity) \n");
            }
        }
        if (!isNull(request.getPartStdCost())) {
            sb.append(" AND ca.CA_PN_COST = (:partStdCost) \n");
        }
        if (!isNullorEmpty(request.getCaWhoResp())) {
            if (request.getCaWhoResp().contains("%") || request.getCaWhoResp().contains("_")) {
                sb.append(" AND ca.CA_WHO_RESP LIKE (:caWhoResp) \n");
            } else {
                sb.append(" AND ca.CA_WHO_RESP = (:caWhoResp) \n");
            }
        }
        if (!isNullorEmpty(request.getCaContract())) {
            if (request.getCaContract().contains("%") || request.getCaContract().contains("_")) {
                sb.append(" AND ca.CA_CONTRACT LIKE (:caContract) \n");
            } else {
                sb.append(" AND ca.CA_CONTRACT = (:caContract) \n");
            }
        }
        if (!isNullorEmpty(request.getCaLocation())) {
            if (request.getCaLocation().contains("%") || request.getCaLocation().contains("_")) {
                sb.append(" AND ca.CA_LOCATION LIKE (:caLocation) \n");
            } else {
                sb.append(" AND ca.CA_LOCATION = (:caLocation) \n");
            }
        }
        if (!isNullorEmpty(request.getFactoryCode())) {
            if (request.getFactoryCode().contains("%") || request.getFactoryCode().contains("_")) {
                sb.append(" AND ca.CA_FACTORY_CODE LIKE (:caFactoryCode) \n");
            } else {
                sb.append(" AND ca.CA_FACTORY_CODE = (:caFactoryCode) \n");
            }
        }
        if (!isNullorEmpty(request.getCaProject())) {
            if (request.getCaProject().contains("%") || request.getCaProject().contains("_")) {
                sb.append(" AND ca.CA_PROJECT LIKE (:caProject) \n");
            } else {
                sb.append(" AND ca.CA_PROJECT = (:caProject) \n");
            }
        }
        if (!isNullorEmpty(request.getCaPriority())) {
            if (request.getCaPriority().contains("%") || request.getCaPriority().contains("_")) {
                sb.append(" AND ca.CA_PRIORITY LIKE (:caPriority) \n");
            } else {
                sb.append(" AND ca.CA_PRIORITY = (:caPriority) \n");
            }
        }
        if (!isNullorEmpty(request.getCaProgramcode())) {
            if (request.getCaProgramcode().contains("%") || request.getCaProgramcode().contains("_")) {
                sb.append(" AND ca.CA_PROGRAMCODE LIKE (:caProgramcode) \n");
            } else {
                sb.append(" AND ca.CA_PROGRAMCODE = (:caProgramcode) \n");
            }
        }
        if (!isNullorEmpty(request.getCustomerNumber())) {
            if (request.getCustomerNumber().contains("%") || request.getCustomerNumber().contains("_")) {
                sb.append(" AND ca.CUSTOMER_NUMBER LIKE (:customerNumber) \n");
            } else {
                sb.append(" AND ca.CUSTOMER_NUMBER = (:customerNumber) \n");
            }
        }
        if (!isNullorEmpty(request.getWorkCenter())) {
            if (request.getWorkCenter().contains("%") || request.getWorkCenter().contains("_")) {
                sb.append(" AND ca.WORK_CENTER LIKE (:workCenter) \n");
            } else {
                sb.append(" AND ca.WORK_CENTER = (:workCenter) \n");
            }
        }
        sb.append(utilDAO.getSupplierRestrictSQL(request.getSupplierSiteCodeMap(), "ca", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));

        sb.append(" ORDER BY CA_TYPE, CA_DATE_CREAT \n");
        return sb.toString();
    }
    
    public List<Correct> getCaEscList(CaListEscalationRequestDTO request) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Correct> criteria = builder.createQuery(Correct.class);
        Root<Correct> root = criteria.from(Correct.class);

        List<Predicate> predicates = new ArrayList<>();

        if ( request.getSelectedCaType() != null && !request.getSelectedCaType().isEmpty() ) {
            predicates.add(builder.in(root.get("caType")).value(request.getSelectedCaType()));
        }
        if (!isNullorEmpty(request.getCanumber())) {
            if (request.getCanumber().contains("%") || request.getCanumber().contains("_")) {
                predicates.add(builder.like(root.get("canumber"), request.getCanumber()));
             } else {
                predicates.add(builder.equal(root.get("canumber"), request.getCanumber()));
            }
        }
        if (request.getSelectedNcStatus().size() > 0) {
            predicates.add(builder.in(root.get("caStatus")).value(request.getSelectedNcStatus()));
        }
        if (!isNull(request.getNextEscDate())) {
            predicates.add(builder.greaterThanOrEqualTo(root.get("nextEscDate"), request.getNextEscDate()));
            predicates.add(builder.lessThan(root.get("nextEscDate"), dateUtils.addDay(request.getNextEscDate(), 1)));
        }
        predicates.add(builder.equal(root.get("businessUnit"), request.getBusinessUnit()));

        Predicate supplierPredicate = utilDAO.getSupplierRestrictPredicates(root, builder,
                    request.getSupplierSiteCodeMap(), "caSupplier", "siteCode");
        if(!isNull(supplierPredicate)) {
                predicates.add(supplierPredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<Correct> caRecord = session.createQuery(criteria).getResultList();
        return caRecord;
    }


    public List<CaTaskPlanTemplateUpper> getTemplateNameList(String templateName, String templateDesc, List<String> businessUnit) {

        List<QueryCondition> conditions = new ArrayList();
        List<OrderCondition> orderConditions = new ArrayList();

        if(!isNullorEmpty(templateName)) {
            if(templateName.contains("%") || templateName.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"templateName", templateName));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"templateName", templateName));
            }
        }
        if(!isNullorEmpty(templateDesc)) {
            if(templateDesc.contains("%") || templateDesc.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"templateDesc", templateDesc));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"templateDesc", templateDesc));
            }
        }
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC,"templateName"));
        List<CaTaskPlanTemplateUpper> templateNameData = queryList(CaTaskPlanTemplateUpper.class, conditions, orderConditions);
        return templateNameData;
    }

    public GCaCode getCaCodeData(String correctCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"correctCode", correctCode));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        GCaCode gCaCode = querySingle(GCaCode.class, conditions);
        return gCaCode;
    }

    public GCaCode getCaCodeData(String correctCode, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"correctCode", correctCode));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        GCaCode caCode = querySingle(GCaCode.class, conditions);
        return caCode;
    }

    public GCaCode getCaCodeDataByModuleName(String correctCode, List<String> buList, String moduleType) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "correctCode", correctCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(moduleType)) {
            switch (moduleType) {
                case "CA":
                    conditions.add(new QueryCondition(ConditionType.EQ, "caTrace", "T"));
                    break;
                default:
                    break;
            }
        }
        return querySingle(GCaCode.class, conditions);
    }

    public List<CaTaskPlanTemplateLower> getCaTaskPlanTemplateLowerData(long templateUlsn, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList();
        List<OrderCondition> orderConditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"templateUlsn", templateUlsn));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "taskSequence"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC,"correctCode"));
        List<CaTaskPlanTemplateLower> defectLocationDefectData = queryList(CaTaskPlanTemplateLower.class, conditions, orderConditions);
        return defectLocationDefectData;
    }
    
    public List<CaTaskPlanTemplateLower> getCaTaskPlanTemplateLowerData(long templateUlsn, List<String> businessUnits, String correctCode) {
        List<QueryCondition> conditions = new ArrayList();
        List<OrderCondition> orderConditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"templateUlsn", templateUlsn));
        conditions.add(new QueryCondition(ConditionType.EQ,"correctCode", correctCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC,"taskSequence"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC,"correctCode"));
        List<CaTaskPlanTemplateLower> defectLocationDefectData = queryList(CaTaskPlanTemplateLower.class, conditions, orderConditions);
        return defectLocationDefectData;
    }

    public void saveUpdateCaTaskPlanCaCodeData(CaTaskPlanTemplateLower caTaskPlanTemplateLower) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId caTaskPlanTemplateLowerNext = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (caTaskPlanTemplateLower.getTemplateLlsn() == 0) {
                caTaskPlanTemplateLowerNext = getNext("CA_TASK_PLAN_TEMPLATE_LOWER", caTaskPlanTemplateLower.getBusinessUnit(), "TEMPLATE_LLSN");
                caTaskPlanTemplateLower.setTemplateLlsn(caTaskPlanTemplateLowerNext.getNextId());
            }
            session.saveOrUpdate(caTaskPlanTemplateLower);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public Boolean deleteCaCodeTemplateData(Long caTaskPlanTemplateLowPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM CA_TASK_PLAN_TEMPLATE_LOWER \n"
                + "WHERE CA_TASK_PLAN_TEMPLATE_LOW_PK = :CA_TASK_PLAN_TEMPLATE_LOW_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("CA_TASK_PLAN_TEMPLATE_LOW_PK", caTaskPlanTemplateLowPk);
        query.executeUpdate();
        return true;
    }

    public void saveTaskPlanUpperData(CaTaskPlanTemplateUpper caTaskPlanTemplateUpper) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(caTaskPlanTemplateUpper);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public Boolean deleteCaTaskPlanUpperData(Long caTaskPlanTemplateUppPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM CA_TASK_PLAN_TEMPLATE_UPPER \n"
                + "WHERE CA_TASK_PLAN_TEMPLATE_UPP_PK = :CA_TASK_PLAN_TEMPLATE_UPP_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("CA_TASK_PLAN_TEMPLATE_UPP_PK", caTaskPlanTemplateUppPk);
        query.executeUpdate();
        return true;
    }

    public Boolean deleteAllCaTaskUpperDataFromLower(Long templateUlsn) {
        return deleteAllCaTaskUpperDataFromLower(templateUlsn, null);
    }

    public Boolean deleteAllCaTaskUpperDataFromLower(Long templateUlsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM CA_TASK_PLAN_TEMPLATE_LOWER \n"
                + "WHERE TEMPLATE_ULSN = :TEMPLATE_ULSN");

        if (!isNullorEmpty(businessUnit)) {
            sb.append(" AND BUSINESS_UNIT = :businessUnit");
        }
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("TEMPLATE_ULSN", templateUlsn);
        if (!isNullorEmpty(businessUnit)) {
            query.setParameter("businessUnit", businessUnit);
        }
        query.executeUpdate();
        return true;
    }

    public List<CaVoidDTO> getCaVoidData(Map<String, Set<String>> supplierSiteCodeMap, List<String> buList,
                                         BetterQueryOptionsDTO qOptions, List<String> caTypesToView, boolean activeBySiteCode) {
        List<CaVoidDTO> result = new ArrayList<>();
        List<SelectDTO> selects = qOptions.getSelects();

        StringBuffer sql = new StringBuffer(2048);
        
        sql.append("SELECT CASN, \n");
        sql.append("CANUMBER,  \n");
        sql.append("CA_REV,  \n");
        sql.append("CORRECT.BUSINESS_UNIT, \n");
        sql.append("CA_STATUS,  \n");
        sql.append("CA_QTY_NC,  \n");
        sql.append("CORRECT.WORK_ORDER,  \n");
        sql.append("CA_REC_NUM,  \n");
        sql.append("CA_PO,  \n");
        sql.append("CA_LN,  \n");
        sql.append("CA_SUPPLIER,  \n");
        sql.append("CA_SUP_PN,  \n");
        sql.append("CA_INSPECTOR,  \n");
        sql.append("CA_DATE_CREAT,  \n");
        sql.append("CA_LOCATION,  \n");
        sql.append("CA_PN, \n");
        sql.append("CA_NCNUMBER, \n");
        sql.append("CA_SUMMARY, \n");
        sql.append("CA_WHO_RESP, \n");
        sql.append("CA_DEPT_RESP, \n");
        sql.append("GI.PART_STD_COST, \n");
        sql.append("CA_LOT_QTY, \n");
        sql.append("CA_QTY_INSP, \n");
        sql.append("CA_DRAW_NUM, \n");
        sql.append("CA_DRAW_REV, \n");
        sql.append("CUSTOMER_DUE_DATE, \n");
        sql.append("CA_EFFECTIVITY, \n");
        sql.append("CA_DATE_EFF, \n");
        sql.append("CA_FLW_ACTION_DUE, \n");
        sql.append("CA_TYPE, \n");
        sql.append("CA_BUYER, \n");
        sql.append("CA_COMMODITY, \n");
        sql.append("CA_CONTRACT, \n");
        sql.append("CA_PROJECT, \n");
        sql.append("CA_PRIORITY, \n");
        sql.append("CA_ACTION_BY, \n");
        sql.append("CA_EFFECT_UNIT, \n");
        sql.append("CA_EFFECT_QTY, \n");
        sql.append("CA_REIN_OH, \n");
        sql.append("CA_REIN_ACC, \n");
        sql.append("CA_REIN_DISCR, \n");
        sql.append("CA_FLW_OK, \n");
        sql.append("CA_FLW_DATE, \n");
        sql.append("CA_FLW_WHO, \n");
        sql.append("CA_EXTENSION, \n");
        sql.append("CA_FACTORY_CODE, \n");
        sql.append("CA_PN_REV, \n");
        sql.append("CA_PROGRAMCODE, \n");
        sql.append("CORRECT.MOD_LINK_FROM, \n");
        sql.append("CORRECT.MOD_LINK_SN, \n");
        sql.append("CORRECT.WHO_MODIFIED, \n");
        sql.append("CORRECT.DATE_MODIFIED, \n");
        sql.append("(SELECT COUNT(1) FROM CALINE_CA_CO WHERE CASN = CORRECT.CASN AND BUSINESS_UNIT = CORRECT.BUSINESS_UNIT) AS CNT_CA_CO,  \n");
        sql.append("(SELECT COUNT(1) FROM CALINE_D WHERE CASN = CORRECT.CASN AND BUSINESS_UNIT = CORRECT.BUSINESS_UNIT) AS CNT_DISCREP,  \n");
        sql.append("(SELECT COUNT(1) FROM CALINE_CLS WHERE CASN = CORRECT.CASN AND BUSINESS_UNIT = CORRECT.BUSINESS_UNIT) AS CNT_CLOSE, \n");
        sql.append("CORRECT.TYPE_REV, \n");
        sql.append("NONCONFORM.NCNUMBER\n");
        // handle selection additions here
        for ( SelectDTO s : selects ) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");
        
        sql.append("FROM CORRECT \n");
        sql.append("LEFT JOIN G_ITEM_MASTER GI ON CORRECT.CA_PN = GI.PART_NUMBER AND CORRECT.BUSINESS_UNIT = GI.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN NONCONFORM ON CORRECT.CA_NCNUMBER = NONCONFORM.NCSN AND CORRECT.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n");
        for (String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }
        
        sql.append("WHERE CORRECT.BUSINESS_UNIT = :busUnit \n");
        if (!isNull(caTypesToView) && !caTypesToView.isEmpty()) {
            sql.append(" AND CA_TYPE IN (:caTypesToView)");
        }
        for (Map.Entry<String, String> crit : qOptions.getCriteria().entrySet()) {
            if(crit.getValue().contains("%") || crit.getValue().contains("_")) {
                sql.append("AND ");
                sql.append(crit.getKey());
                sql.append(" LIKE :");
                String key = crit.getKey();
                if(key.contains(".")) {
                    key = key.replace(".", "_");
                }
                sql.append(key);
                sql.append("\n");
            } else {
                sql.append("AND ");
                sql.append(crit.getKey());
                sql.append(" = :");
                String key = crit.getKey();
                if(key.contains(".")) {
                    key = key.replace(".", "_");
                }
                sql.append(key);
                sql.append("\n");
            }
        }
        for (Map.Entry<String, Long> numberCrit : qOptions.getNumbers().entrySet()) {
            sql.append("AND ");
            sql.append(numberCrit.getKey());
            sql.append(" = :");
            String key = numberCrit.getKey();
            if(key.contains(".")) {
                key = key.replace(".", "_");
            }
            sql.append(key);
            sql.append("\n");
        }
        for (Map.Entry<String, List<String>> listCrit : qOptions.getLists().entrySet()) {
            sql.append("AND ");
            sql.append(listCrit.getKey());
            sql.append(" IN :");
            sql.append(listCrit.getKey());
            sql.append("\n");
        }
        for (Map.Entry<String, Date> dateCrit : qOptions.getDates().entrySet()) {
            sql.append("AND ");
            sql.append(dateCrit.getKey());
            sql.append(" = :");
            sql.append(dateCrit.getKey());
            sql.append("\n");
        }
        sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "CORRECT", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));

        sql.append("ORDER BY CORRECT.CASN");
        
        
        logger.debug( "getListNc: " + sql.toString() );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        if (!isNull(caTypesToView) && !caTypesToView.isEmpty()) {
            query.setParameterList("caTypesToView", caTypesToView);
        }
        query.setParameter("busUnit", buList.get(0));
        if ( sql.indexOf("buList") > -1 ) {
            query.setParameterList("buList", buList);
        }
        for(Map.Entry<String, String> crit : qOptions.getCriteria().entrySet()) {
            String key = crit.getKey();
            if(key.contains(".")) {
                key = key.replace(".", "_");
            }
            query.setParameter(key, crit.getValue());
        }
        for(Map.Entry<String, Long> numberCrit : qOptions.getNumbers().entrySet()) {
            String key = numberCrit.getKey();
            if(key.contains(".")) {
                key = key.replace(".", "_");
            }
            query.setParameter(key, numberCrit.getValue());
        }
        for(Map.Entry<String, List<String>> listCrit : qOptions.getLists().entrySet()) {
            query.setParameterList(listCrit.getKey(), listCrit.getValue());
        }
        for(Map.Entry<String, Date> dateCrit : qOptions.getDates().entrySet()) {
            query.setParameter(dateCrit.getKey(), dateCrit.getValue());
        }
        
        List<Object[]> queryResponse = query.list();
            
        for (Object item[] : queryResponse) {
            CaVoidDTO dto = new CaVoidDTO();
            
            dto.setCasn( ((BigDecimal)item[0]).longValue());
            dto.setCanumber((String)item[1]);
            dto.setCaRev((String)item[2]);
            dto.setBusinessUnit((String)item[3]);
            dto.setCaStatus((String)item[4]);
            if ( item[5] != null) {
                dto.setCaQtyNc((BigDecimal)item[5]);
            }
            dto.setWorkOrder((String)item[6]);
            dto.setCaRecNum((String)item[7]);
            dto.setCaPo((String)item[8]);
            if (item[9] != null ) {
                dto.setCaLn(((BigDecimal)item[9]).longValue());
            }
            dto.setCaSupplier((String)item[10]);
            dto.setCaSupPn((String)item[11]);
            dto.setCaInspector((String)item[12]);
            if ( item[13] != null) {
                dto.setCaDateCreat((Date)item[13]);
            }
            dto.setCaLocation((String)item[14]);
            dto.setCaPn((String)item[15]);
            dto.setCaNcnumber((String)item[16]);
            dto.setCaSummary((String)item[17]);
            dto.setCaWhoResp((String)item[18]);
            dto.setCaDeptResp((String)item[19]);
            dto.setPartStdCost(!isNull(item[20]) ? new BigDecimal(((Number)item[20]).toString()) : null);
            dto.setCaLotQty(!isNull(item[21]) ? new BigDecimal(((Number)item[21]).toString()) : null);
            dto.setCaQtyInsp(!isNull(item[22]) ? new BigDecimal(((Number)item[22]).toString()) : null);
            dto.setCaDrawNum((String)item[23]);
            dto.setCaDrawRev((String)item[24]);
            dto.setCustomerDueDate((Date)item[25]);
            dto.setCaEffectivity((Date)item[26]);
            dto.setCaDateEff((Date)item[27]);
            dto.setCaFlwActionDue((Date)item[28]);
            dto.setCaType((String)item[29]);
            dto.setCaBuyer((String)item[30]);
            dto.setCaCommodity((String)item[31]);
            dto.setCaContract((String)item[32]);
            dto.setCaProject((String)item[33]);
            dto.setCaPriority((String)item[34]);
            dto.setCaActionBy((Date)item[35]);
            dto.setCaEffectUnit((String)item[36]);
            dto.setCaEffectQty(!isNull(item[37]) ? new BigDecimal(((Number)item[37]).toString()) : null);
            dto.setCaReinOh(!isNull(item[38]) ? new BigDecimal(((Number)item[38]).toString()) : null);
            dto.setCaReinAcc(!isNull(item[39]) ? new BigDecimal(((Number)item[39]).toString()) : null);
            dto.setCaReinDiscr(!isNull(item[40]) ? new BigDecimal(((Number)item[40]).toString()) : null);
            dto.setCaFlwOk((String)item[41]);
            dto.setCaFlwDate((Date)item[42]);
            dto.setCaFlwWho((String)item[43]);
            dto.setCaExtension((Date)item[44]);
            dto.setCaFactoryCode((String)item[45]);
            dto.setCaPnRev((String)item[46]);
            dto.setCaProgramcode((String)item[47]);
            dto.setModLinkFrom((String)item[48]);
            dto.setModLinkSn(!isNull(item[49]) ? Long.valueOf(((Number)item[49]).toString()) : null);
            dto.setWhoModified((String)item[50]);
            dto.setDateModified((Date)item[51]);
            dto.setCntCaCo(((Number)item[52]).longValue());
            dto.setCntDiscrep(((Number)item[53]).longValue());
            dto.setCntClose(((Number)item[54]).longValue());
            dto.setTypeRev(((Number) item[55]).longValue());
            dto.setNcNumber(StringHelper.getStringValueFromQueryResult(item[56]));
            
            List<CustomDataDTO> addFields = new ArrayList<>();
            if ( selects.size() > 0 ) {
                int i = 56;
                for ( SelectDTO s : selects ) {
                    i++;
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(item[i]);
                    addFields.add(data);
                }
            }
            dto.setAdditionalFields(addFields);
            result.add(dto);
        }
        
        return result;
    }
    
    public List<CaLinkedDocuments> getAllCaLinkedDocumentList(String modLinkFrom, Long modLinkSn, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaLinkedDocuments> criteria = builder.createQuery(CaLinkedDocuments.class);
        Root<CaLinkedDocuments> root = criteria.from(CaLinkedDocuments.class);
        final List<Predicate> predicates = new ArrayList<>(4);
        if(!isNullorEmpty(modLinkFrom)) {
            predicates.add(builder.equal(root.get("modLinkFrom"), modLinkFrom));
        }
        if(!isNull(modLinkSn)) {
            predicates.add(builder.equal(root.get("modLinkSn"), modLinkSn));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("modLinkSn")));
        return session.createQuery(criteria).getResultList();
    }

    public List<CaLinkedDocuments> getCaLinkedDocumentList(long casn, String modLinkFrom, Long modLinkSn, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaLinkedDocuments> criteria = builder.createQuery(CaLinkedDocuments.class);
        Root<CaLinkedDocuments> root = criteria.from(CaLinkedDocuments.class);
        final List<Predicate> predicates = new ArrayList<>(4);
        predicates.add(builder.equal(root.get("casn"), casn));
        if(!isNullorEmpty(modLinkFrom)) {
            predicates.add(builder.equal(root.get("modLinkFrom"), modLinkFrom));
        }
        if(!isNull(modLinkSn)) {
            predicates.add(builder.equal(root.get("modLinkSn"), modLinkSn));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("modLinkSn")));
        return session.createQuery(criteria).getResultList();
    }
    
    public BaseDTO updateSaveCaLinkedDocument(CaLinkedDocuments linkedDocument) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            if(linkedDocument.getCaLinkedDocumentsPk() == 0) {
                session.save(linkedDocument);
            } else {
                session.update(linkedDocument);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }
    
    public BaseDTO deleteCaLinkedDocument(CaLinkedDocuments linkedDocument) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            if(linkedDocument.getCaLinkedDocumentsPk() != 0) {
                session.delete(linkedDocument);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }
    
    public Ca6MPopup getCa6MPopupData(long casn, String businessUnit, String caLetter){
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        if(caLetter != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "caLetter", caLetter));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "caLetter", null));
        }
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateModified"));
        List<Ca6MPopup> popUpList = queryList(Ca6MPopup.class, conditions, orderConditions);
        Ca6MPopup response = null;
        if(popUpList != null && !popUpList.isEmpty()) {
            response = popUpList.get(0);
        }
        return response;
    }
    
    public List<Ca6MPopupDTO> getCa6MPopupCodes(List<String> businessUnitList, Long ca6MPopupPk){
        List<Ca6MPopupDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );

        sb.append("Select GDC.CODETYPE_SN, GDC.CODE_ID, GDC.CODE_DESC, GDC.R_STATUS, GDC.IS_DEFAULT, GDC.BUSINESS_UNIT, GDC.LOGINID, GDC.G_DLL_CODES_PK, GDC.PARENT_PK, "
                + "CASE when exists(select G_DLL_CODES_PK FROM CA_6M_POPUP_CODES_REL where CA_6M_POPUP_PK = :ca6MPopupPk and G_DLL_CODES_PK = GDC.G_DLL_CODES_PK) THEN 'T' ELSE 'F' END as SELECTED, "
                + "'F' as UPDATED, 'F' as VISIBLE, "
                + "CASE when exists(select G_DLL_CODES_PK FROM G_DLL_CODES where PARENT_PK = GDC.G_DLL_CODES_PK) THEN 'F' ELSE 'T' END as CANSELECT \n"
                + "From G_DLL_CODES GDC "
                + "Where BUSINESS_UNIT IN :businessUnitList \n"
                + "And CODETYPE_SN In \n"
                + "(Select CODETYPE_SN \n"
                + "From G_DLL_FORMCODE_REL \n"
                + "Where DLL_FORM_SN = 81 \n"
                + "And BUSINESS_UNIT = GDC.BUSINESS_UNIT) ");
                
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("ca6MPopupPk", ca6MPopupPk);
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            Ca6MPopupDTO dto = new Ca6MPopupDTO();
            dto.setCodetypeSn(((BigDecimal) item[0]).longValueExact());
            dto.setCodeId((String) item[1] );
            dto.setCodeDesc((String) item[2] );
            dto.setrStatus((String) item[3] );
            dto.setIsDefault((String) item[4] );
            dto.setBusinessUnit((String) item[5] );
            dto.setLoginid((String) item[6] );
            dto.setgDllCodesPk(((BigDecimal) item[7]).longValueExact());
            dto.setParentPk(((BigDecimal) item[8]).longValueExact());
            dto.setSelected(String.valueOf(item[9]));
            dto.setUpdated(String.valueOf(item[10]));
            dto.setVisible(String.valueOf(item[11]));
            dto.setCanSelect(String.valueOf(item[12]));
            response.add( dto );
        }
        
        return response;
    }
    
    public Boolean saveCa6MPopupData(Ca6MPopup ca6MPopupRecord) throws Exception{
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(ca6MPopupRecord);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
    
    public Boolean saveCa6MPopupCodesRel(Ca6MPopupCodesRel popupCodeRel) throws Exception{
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(popupCodeRel);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
    
    public Boolean deleteCa6MPopupCodesRel(Ca6MPopupCodesRel popupCodeRel) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(popupCodeRel);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
    
    public CaSuprecPopHeader getCaSupplierRecoveryPopupHeaderData(long casn, String businessUnit, String caLetter){
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        conditions.add(new QueryCondition(ConditionType.EQ,"caLetter", caLetter));
        CaSuprecPopHeader response = querySingle(CaSuprecPopHeader.class, conditions);
        return response;
    }
    
    public CaSuprecPopHeaderAudit getCaSupplierRecoveryPopupHeaderAuditRecord(long casn, String businessUnit, String caLetter, long revision){
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        conditions.add(new QueryCondition(ConditionType.EQ,"caLetter", caLetter));
        conditions.add(new QueryCondition(ConditionType.EQ,"revision", revision));
        CaSuprecPopHeaderAudit response = querySingle(CaSuprecPopHeaderAudit.class, conditions);
        return response;
    }
    
    public List<CaSuprecPopHeaderAudit> getCaSupplierRecoveryPopupHeaderAuditData(long casn, String businessUnit, String caLetter){
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        conditions.add(new QueryCondition(ConditionType.EQ,"caLetter", caLetter));
        List<CaSuprecPopHeaderAudit> response = queryList(CaSuprecPopHeaderAudit.class, conditions);
        return response;
    }
    
    public List<CaSuprecPopDetailDTO> getCaSupplierRecoveryPopupDetailData(long casn, String businessUnit, String caLetter){
        List<CaSuprecPopDetailDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );

        sb.append(" SELECT ca.CA_SUPREC_POP_DETAIL_PK, ca.POPUP_ID, ca.CASN, ca.CANUMBER, ca.CA_LETTER, ca.CA_LETTER_ORD, \n");
        sb.append(" ca.BUSINESS_UNIT, ca.REVISION, ca.WHO_MODIFIED, ca.DATE_MODIFIED, \n");
        sb.append(" ca.SUPPLIER, ca.SITE_CODE, ca.REFERENCE_DOCUMENT, ca.DATE_ADDED, \n");
        sb.append(" ca.DOCUMENT_TYPE, ca.DESCRIPTION, ca.ENTERED_BY, ca.LABOR_HOURS, \n");
        sb.append(" ca.LABOR_RATE, ca.LABOR_COST, ca.OTHER_COST, ca.MATERIAL_COST, \n");
        sb.append(" ca.TOTAL_COST, ca.RECOVERY_STATUS, ca.PROCESSED_BY, ca.DATE_PROCESSED, \n");
        sb.append(" ca.ITEM_MTSN, ca.ITEM_ATTACHMENT_GRP, ca.RECOVERED_AMOUNT, \n");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append("  AC_IDS1.FIRSTNAME || '  ' || AC_IDS1.LASTNAME AS ENTERED_BY_FULLNAME \n");
        } else {
            sb.append("  AC_IDS1.FIRSTNAME + ' ' + AC_IDS1.LASTNAME AS ENTERED_BY_FULLNAME \n");
        }
        sb.append(" FROM CA_SUPREC_POP_DETAIL ca \n ");
        sb.append("LEFT JOIN AC_IDS AC_IDS1 ON (ca.ENTERED_BY = AC_IDS1.LOGINID) \n");
        sb.append(" WHERE ca.BUSINESS_UNIT = :businessUnit \n");
        sb.append(" AND ca.CASN = :casn \n");
        sb.append(" AND ca.CA_LETTER = :caLetter \n");
        
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("casn", casn);
        query.setParameter("caLetter", caLetter);
        
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            CaSuprecPopDetailDTO dto = new CaSuprecPopDetailDTO();
            dto.setCaSuprecPopDetailPk(((Number) item[0]).longValue());
            dto.setPopupId(((Number) item[1]).longValue());
            dto.setCasn(((Number) item[2]).longValue());
            dto.setCanumber((String) item[3] );
            dto.setCaLetter((String) item[4] );
            if(item[5] != null){
                dto.setCaLetterOrd(((Number) item[5]).longValue());
            }
            dto.setBusinessUnit((String) item[6] );
            dto.setRevision(((Number) item[7]).longValue());
            dto.setWhoModified((String) item[8] );
            dto.setDateModified((Date) item[9] );
            dto.setSupplier((String) item[10] );
            dto.setSiteCode((String) item[11] );
            dto.setReferenceDocument((String) item[12] );
            dto.setDateAdded((Date) item[13] );
            dto.setDocumentType((String) item[14] );
            dto.setDescription((String) item[15] );
            dto.setEnteredBy((String) item[16] );
            dto.setLaborHours((BigDecimal) item[17]);
            dto.setLaborRate((BigDecimal) item[18]);
            dto.setLaborCost((BigDecimal) item[19]);
            dto.setOtherCost((BigDecimal) item[20]);
            dto.setMaterialCost(((BigDecimal) item[21]));
            dto.setTotalCost((BigDecimal) item[22]);
            dto.setRecoveryStatus((String) item[23] );
            dto.setProcessedBy((String) item[24] );
            dto.setDateProcessed((Date) item[25] );
            if(item[26] != null){
                dto.setItemMtsn(((Number) item[26]).longValue());
            }
            if(item[27] != null){
                dto.setItemAttachmentGrp(((Number) item[27]).longValue());
            }
            dto.setRecoveredAmount((BigDecimal) item[28]);
            dto.setEnteredByName((String) item[29] );

            response.add( dto );
        }
        
        return response;
    }
    
    public List<CaSuprecPopDetailAudit> getCaSupplierRecoveryPopupDetailAuditData(long casn, String businessUnit, String caLetter){
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"casn", casn));
        conditions.add(new QueryCondition(ConditionType.EQ,"caLetter", caLetter));
        List<CaSuprecPopDetailAudit> response = queryList(CaSuprecPopDetailAudit.class, conditions);
        return response;
    }
    
    public Boolean saveCaSupplierRecoveryPopupHeaderData(CaSuprecPopHeader caSuprecPopHeaderRecord, CaSuprecPopHeaderAudit caSuprecPopHeaderAuditRecord) throws Exception{
        Transaction tx = null;
        
        Session session = sessionFactory.openSession();
        Boolean isSuccess;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(caSuprecPopHeaderRecord);
            session.saveOrUpdate(caSuprecPopHeaderAuditRecord);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
    
    public Boolean saveCaSupplierRecoveryPopupDetailData(CaSuprecPopDetail caSuprecPopDetailRecord, CaSuprecPopDetailAudit caSuprecPopDetailAuditRecord) throws Exception{
        Transaction tx = null;
        
        ZNextId zNextIdPopupId = null;
        if(caSuprecPopDetailRecord.getPopupId() == 0){
            zNextIdPopupId = getNext("CA_SUPREC_POP_DETAIL", caSuprecPopDetailRecord.getBusinessUnit(), "POPUP_ID");
            caSuprecPopDetailRecord.setPopupId(zNextIdPopupId.getNextId());
            caSuprecPopDetailAuditRecord.setPopupId(zNextIdPopupId.getNextId());
        }
        
        Session session = sessionFactory.openSession();
        Boolean isSuccess;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(caSuprecPopDetailRecord);
            session.saveOrUpdate(caSuprecPopDetailAuditRecord);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
    
    public Boolean deleteCaSupplierRecoveryPopupDetailData(CaSuprecPopDetail caSuprecPopDetailRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(caSuprecPopDetailRecord);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
    
    public List<ProcessAgentEscalationCaDTO> getCorrectList(String caStatus, String businessUnit){
        StringBuilder sql = new StringBuilder(3000);
        sql.append(" SELECT CORRECT.CORRECT_PK, \n");
        sql.append(" CORRECT.CASN, \n");
        sql.append(" CORRECT.CA_STATUS, \n");
        sql.append(" CORRECT.CA_TYPE, \n");
        sql.append(" CORRECT.CANUMBER, \n");
        sql.append(" CORRECT.CA_WHO_RESP, \n");
        sql.append(" CORRECT.WHO_MODIFIED, \n");
        sql.append(" CORRECT.DATE_MODIFIED, \n");
        sql.append(" CORRECT.NEXT_ESC_DATE,  \n");
        sql.append(" CORRECT.LAST_ESC_LOGINID,  \n");
        sql.append(" CORRECT.BUSINESS_UNIT, \n");
        sql.append(" CORRECT.REVISION, \n");
        sql.append(" CAA.ACTION_DATE \n");
        sql.append(" FROM CORRECT \n");
        sql.append("    LEFT JOIN CA_AGING CAA ON CORRECT.CASN = CAA.CASN \n");
        sql.append("        AND CORRECT.BUSINESS_UNIT = CAA.BUSINESS_UNIT \n");
        sql.append("        AND CAA.ACTION_DATE = ( SELECT MAX(B.ACTION_DATE) FROM CA_AGING B \n");
        sql.append("                    WHERE CAA.CASN = B.CASN AND CAA.BUSINESS_UNIT = B.BUSINESS_UNIT ) \n");
        sql.append(" WHERE CORRECT.CA_STATUS = :caStatus AND CORRECT.BUSINESS_UNIT = :businessUnit \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("caStatus", caStatus);
        query.setParameter("businessUnit", businessUnit);
        
        List<Object[]> queryList = query.list();
        List<ProcessAgentEscalationCaDTO> response = new ArrayList<>();
        queryList.forEach((element) -> {
            ProcessAgentEscalationCaDTO record = new ProcessAgentEscalationCaDTO(element);
            response.add(record);
        });
        return response;
    }
    
    public Correct getCaEscalationRecord(String canumber, String caStatus, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "canumber", canumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "caStatus", caStatus));
        Correct response = querySingle(Correct.class, conditions);
        return response;
    }

    public List<CaToChRelationDTO> caToChRelationList(CAToCHRelationRequestDTO req, List<String> caTypes, boolean activeBySiteCode){
        List<CaToChRelationDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        String businessUnitTimeZone = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());

        if (caTypes.size() == 0) {
            caTypes.add("");
        }

        String sql = getCaToChRelationListSql(req, activeBySiteCode);

        NativeQuery query = session.createNativeQuery( sql );
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameterList("caTypes", caTypes);

        if(req.getCaNumber() != null && !req.getCaNumber().isEmpty()){
            query.setParameter("caNumber", req.getCaNumber());
        }

        if(req.getCaLocation() != null && !req.getCaLocation().isEmpty()){
            query.setParameter("caLocation", req.getCaLocation());
        }

        List<Object[]> queryData = query.list();

        for ( Object item[] : queryData ) {
            CaToChRelationDTO dto = new CaToChRelationDTO();
            dto.setCasn(((Number) item[0]).longValue());
            dto.setCanumber((String) item[1]);
            dto.setChDateCreat(dateUtils.convertTimeZone((Date) item[2], "UTC", businessUnitTimeZone));
            dto.setBusinessUnit((String) item[3]);
            dto.setChStatus((String) item[4]);
            dto.setChWhoResp((String) item[5]);
            dto.setChnumber((String) item[6]);
            response.add(dto);
        }
        return response;
    }

    public String getCaToChRelationListSql(CAToCHRelationRequestDTO req, boolean activeBySiteCode) {
        StringBuilder sb = new StringBuilder( 2048 );

        sb.append(" SELECT CORRECT.CASN,CORRECT.CANUMBER,CH_IDENTIFICATION.CH_DATE_CREAT,CORRECT.BUSINESS_UNIT, "
                + "CH_IDENTIFICATION.CH_STATUS,CH_IDENTIFICATION.CH_WHO_RESP, "
                + "CH_IDENTIFICATION.CHNUMBER "
                + " FROM CH_IDENTIFICATION, CORRECT, CH_PRODUCT \n"
                + " WHERE CH_IDENTIFICATION.CHSN = CH_PRODUCT.CHSN AND CH_IDENTIFICATION.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT"
                + " AND CH_PRODUCT.CASN = CORRECT.CASN AND CH_PRODUCT.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT\n");

        sb.append(" AND (CORRECT.CA_TYPE IN (:caTypes)) \n");
        sb.append(" AND (CORRECT.BUSINESS_UNIT = :businessUnit) \n");
        if(req.getCaNumber() != null && !req.getCaNumber().isEmpty()){
            sb.append(" AND (CORRECT.CANUMBER = :caNumber) \n");
        }

        if(req.getCaLocation() != null && !req.getCaLocation().isEmpty()){
            sb.append(" AND (CORRECT.CA_LOCATION = :caLocation) \n");
        }

        sb.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "CORRECT", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));
        sb.append(" ORDER BY CORRECT.CASN ASC \n");

        return sb.toString();
    }

    public List<CAtoNCRelationDTO> cAtoNCRelationList(CAToNCRelationRequestDTO req, List<String> caTypes, boolean activeBySiteCode) {

        String sql = getCaToNcRelationListSql(req, activeBySiteCode);
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        String businessUnitTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());

        if (caTypes.size() == 0) {
            caTypes.add("");
        }

        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameterList("caTypes", caTypes);

        if(req.getCaLocation() != null && !req.getCaLocation().isEmpty()) {
            query.setParameter("locationCode", req.getCaLocation());
        }

        if(req.getCaNumber() != null && !req.getCaNumber().isEmpty()) {
            query.setParameter("caNumber", req.getCaNumber());
        }

        if(req.getCaPartNumber() != null && !req.getCaPartNumber().isEmpty()) {
            query.setParameter("partNumber", req.getCaPartNumber());
        }
        List<CAtoNCRelationDTO> response = new ArrayList<>();
        List<Object[]> queryResult =  query.list();
        for(Object[] item : queryResult) {
            CAtoNCRelationDTO dto = new CAtoNCRelationDTO();
            int index = 0;
            dto.setCasn(((Number) item[index++]).longValue());
            dto.setCanumber((String)item[index++]);
            dto.setCaDateCreat(dateUtils.convertToBuTimeZone((Date) item[index++], businessUnitTimeZoneId));
            dto.setModLinkNum((String) item[index++]);
            dto.setModLinkSn(((Number) item[index++]).longValue());
            dto.setBusinessUnit((String) item[index++]);
            dto.setCaPn((String) item[index++]);
            dto.setNcnumber((String) item[index++]);
            dto.setNcStatus((String) item[index++]);
            dto.setNcQtyNc((BigDecimal) item[index++]);
            dto.setNcDateCreat((Date)item[index++]);
            dto.setNcWhoResp((String) item[index++]);
            dto.setNcSummary((String) item[index]);
            response.add(dto);
        }
        return  response;
    }

    public String getCaToNcRelationListSql(CAToNCRelationRequestDTO req, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT " +
                "CORRECT.CASN, " +
                "CORRECT.CANUMBER, " +
                "CORRECT.CA_DATE_CREAT, " +
                "CA_LINKED_DOCUMENTS.MOD_LINK_NUM, " +
                "CA_LINKED_DOCUMENTS.MOD_LINK_SN, " +
                "CORRECT.BUSINESS_UNIT, " +
                "CORRECT.CA_PN, " +
                "NONCONFORM.NCNUMBER, " +
                "NONCONFORM.NC_STATUS, " +
                "NONCONFORM.NC_QTY_NC, " +
                "NONCONFORM.NC_DATE_CREAT, " +
                "NONCONFORM.NC_WHO_RESP, " +
                "NONCONFORM.NC_SUMMARY ");
        sql.append(" FROM CORRECT ");
        sql.append(" LEFT JOIN " +
                "CA_LINKED_DOCUMENTS ON (CORRECT.CASN=CA_LINKED_DOCUMENTS.CASN) " +
                "AND (CORRECT.BUSINESS_UNIT=CA_LINKED_DOCUMENTS.BUSINESS_UNIT) ");
        sql.append(" LEFT JOIN NONCONFORM ON " +
                " (CA_LINKED_DOCUMENTS.MOD_LINK_SN=NONCONFORM.NCSN) ");
        sql.append(" AND (CA_LINKED_DOCUMENTS.BUSINESS_UNIT=NONCONFORM.BUSINESS_UNIT) ");
        sql.append(" WHERE (CA_LINKED_DOCUMENTS.MOD_LINK_FROM = 'NC') " +
                " AND (CORRECT.BUSINESS_UNIT = :businessUnit  ) \n");
        sql.append(" AND (CORRECT.CA_TYPE IN (:caTypes)) \n");

        if(req.getCaLocation() != null && !req.getCaLocation().isEmpty()) {
            sql.append(" AND (CORRECT.CA_LOCATION = :locationCode ) ");
        }

        if(req.getCaNumber() != null && !req.getCaNumber().isEmpty()) {
            sql.append(" AND (CORRECT.CANUMBER = :caNumber) ");
        }

        if(req.getCaPartNumber() != null && !req.getCaPartNumber().isEmpty()) {
            sql.append(" AND (CORRECT.CA_PN = :partNumber) ");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "CORRECT", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));
        sql.append(" ORDER by CORRECT.CASN, CA_LINKED_DOCUMENTS.MOD_LINK_NUM ");

        return sql.toString();
    }

    
    public String getCaHistoryReportSql(CaHistoryReportRequestDTO req, String loginId, String businessUnit, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT CORRECT.CANUMBER, CORRECT.CA_STATUS, CORRECT.CA_PN,\n" +
                    "	CORRECT.CA_SUPPLIER, CORRECT.CA_SUMMARY, CORRECT.CA_QTY_NC,\n" +
                    "	CORRECT.DATE_MODIFIED, G_VENDOR.V_NAME \n" +
                    "	FROM \n" +
                    "	 CORRECT LEFT JOIN G_VENDOR ON  (CORRECT.CA_SUPPLIER=G_VENDOR.V_NUMBER) \n");
        sql.append(" AND (G_VENDOR.BUSINESS_UNIT IN (:businessUnits)) WHERE 1=1");
        
        if(req.getDateCreatedFrom() != null) {
            sql.append(" AND CORRECT.CA_DATE_CREAT  >= :dateCreatedFrom \n");
            if(req.getDateCreatedTo() != null){
                sql.append(" AND CORRECT.CA_DATE_CREAT  <= :dateCreatedTo \n");
            } else {
                sql.append(" AND CORRECT.CA_DATE_CREAT  <= :dateCreatedFrom \n");
            }
        }
        
        if(!isNullorEmpty(req.getCaNumber())) {
            sql.append(" AND  (CORRECT.CANUMBER = :caNumber) ");
        }
        if(!isNullorEmpty(req.getCaPo())) {
            sql.append(" AND  (CORRECT.CA_PO = :caPo) ");
        }
        if(req.getCaLn() != null) {
            sql.append(" AND  (CORRECT.CA_LN = :caLn) ");
        }
	if(!isNullorEmpty(req.getCaSupplier())) {
            sql.append(" AND  (CORRECT.CA_SUPPLIER = :caSupplier) ");
        }
	if(!isNullorEmpty(req.getCaSupplierPartNumber())) {
            sql.append(" AND  (CORRECT.CA_SUP_PN = :caSupPn) ");
        }
	if(!isNullorEmpty(req.getCaPn())) {
            sql.append(" AND  (CORRECT.CA_PN = :caPn) ");
        }
	if(!isNullorEmpty(req.getCaCommodity())) {
            sql.append(" AND  (CORRECT.CA_COMMODITY = :caCommodity) ");
        }
	if(req.getCaPnCost() != null) {
            sql.append(" AND  (CORRECT.CA_PN_COST = :caPnCost) ");
        }
	if(!isNullorEmpty(req.getCaWhoResp())) {
            sql.append(" AND  (CORRECT.CA_WHO_RESP = :caWhoResp) ");
        }
	if(!isNullorEmpty(req.getCaContract())) {
            sql.append(" AND  (CORRECT.CA_CONTRACT = :caContract) ");
        }
	if(!isNullorEmpty(req.getCaPriority())) {
            sql.append(" AND  (CORRECT.CA_PRIORITY = :caPriority) "); 
        }
	if(!isNullorEmpty(req.getCaProgramcode())) {
            sql.append(" AND  (CORRECT.CA_PROGRAMCODE = :caProgramCode) ");
        }
	if(!isNullorEmpty(req.getCaLocation())) {
            sql.append(" AND  (CORRECT.CA_LOCATION = :caLocation) ");
        }
	if(!isNullorEmpty(req.getCustomerNumber())) {
            sql.append(" AND  (CORRECT.CUSTOMER_NUMBER = :customerNumber) ");
        }
	if(!isNullorEmpty(req.getCaFactoryCode())) {
            sql.append(" AND  (CORRECT.CA_FACTORY_CODE = :caFactoryCode) ");
        }
	if(!isNullorEmpty(req.getWorkCenter())) {
            sql.append(" AND  (CORRECT.WORK_CENTER = :workCenter) ");
        }
	if(!isNullorEmpty(req.getCaProject())) {
            sql.append(" AND  (CORRECT.CA_PROJECT = :caProject) ");
        }
        sql.append(" AND  (CORRECT.BUSINESS_UNIT = :businessUnit) ");
        sql.append(" AND  (CORRECT.CA_TYPE in(:caTypes)) ");
	sql.append(" AND  (CORRECT.CA_STATUS in (:caStatus)) ");
        String cond = projectAccess.createProjectSQL("CORRECT.CA_PROJECT", loginId, businessUnit, true);
        if(!isNullorEmpty(cond)) {
            sql.append(cond); 
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "CORRECT", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));


        if("caPn".equals(req.getGroupBy())) {
            sql.append(" ORDER BY CORRECT.CA_PN ASC, CORRECT.CA_STATUS ASC ");
        } else if("caSupplier".equals(req.getGroupBy())){
            sql.append(" ORDER BY CORRECT.CA_SUPPLIER ASC, CORRECT.CA_STATUS ASC ");
        }

        return sql.toString();
    }
    
    public List<CaHistoryReportPrintDTO> caHistoryListForReport(CaHistoryReportRequestDTO req, String loginId, String businessUnit,
                                                                List<String> businessUnits, boolean activeBySiteCode) {
        
        String sql = getCaHistoryReportSql(req, loginId, businessUnit, activeBySiteCode);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString() );
        String userTimeZoneId = businessUnitDAO.getBuTimeZone(businessUnit);
        
        if(req.getDateCreatedFrom() != null) {
            query.setParameter("dateCreatedFrom", req.getDateCreatedFrom());
            if(req.getDateCreatedTo() != null) {
                Date toDate = dateUtils.isDateLessThanMaxDate(req.getDateCreatedTo())
                        ? dateUtils.addDay(req.getDateCreatedTo(), 1) : req.getDateCreatedTo();
                query.setParameter("dateCreatedTo", toDate);
            }
        }

        if(!isNullorEmpty(req.getCaNumber())) {
            query.setParameter("caNumber", req.getCaNumber());
        }
        if(!isNullorEmpty(req.getCaPo())) {
            query.setParameter("caPo", req.getCaPo());
        }
        if(req.getCaLn() != null) {
            query.setParameter("caLn", req.getCaLn());
        }
	if(!isNullorEmpty(req.getCaSupplier())) {
            query.setParameter("caSupplier", req.getCaSupplier());
        }
	if(!isNullorEmpty(req.getCaSupplierPartNumber())) {
            query.setParameter("caSupPn", req.getCaSupplierPartNumber());
        }
	if(!isNullorEmpty(req.getCaPn())) {
            query.setParameter("caPn", req.getCaPn());
        }
	if(!isNullorEmpty(req.getCaCommodity())) {
            query.setParameter("caCommodity", req.getCaCommodity());
        }
	if(req.getCaPnCost() != null) {
            query.setParameter("caPnCost", req.getCaPnCost());
        }
	if(!isNullorEmpty(req.getCaWhoResp())) {
            query.setParameter("caWhoResp", req.getCaWhoResp());
        }
	if(!isNullorEmpty(req.getCaContract())) {
            query.setParameter("caContract", req.getCaContract());
        }
	if(!isNullorEmpty(req.getCaPriority())) {
            query.setParameter("caPriority", req.getCaPriority());
        }
	if(!isNullorEmpty(req.getCaProgramcode())) {
            query.setParameter("caProgramCode", req.getCaProgramcode());
        }
	if(!isNullorEmpty(req.getCaLocation())) {
            query.setParameter("caLocation", req.getCaLocation());
        }
	if(!isNullorEmpty(req.getCustomerNumber())) {
            query.setParameter("customerNumber", req.getCustomerNumber());
        }
	if(!isNullorEmpty(req.getCaFactoryCode())) {
            query.setParameter("caFactoryCode", req.getCaFactoryCode());
        }
	if(!isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }
	if(!isNullorEmpty(req.getCaProject())) {
            query.setParameter("caProject", req.getCaProject());
        }
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameterList("caTypes", req.getCaTypes());
        query.setParameterList("caStatus", req.getCaStatus());
        
        List<CaHistoryReportPrintDTO> response = new ArrayList<>();
        List<Object[]> queryResult =  query.list();
        for(Object[] item : queryResult) {
            CaHistoryReportPrintDTO dto = new CaHistoryReportPrintDTO();
            int index = 0;
            dto.setCanumber((String)item[index++]);
            dto.setCaStatus((String)item[index++]);
            dto.setCaPn(getTrimmedOrNullHandledString((String)item[index++]));
            dto.setCaSupplier(getTrimmedOrNullHandledString((String)item[index++]));
            dto.setCaSummary((String)item[index++]);
            dto.setCaQtyNc((BigDecimal)item[index++]);
            dto.setDateModified(dateUtils.convertTimeZone((Date)item[index++], "UTC", userTimeZoneId));
            dto.setSupplierName((String)item[index++]);
            response.add(dto);
        }
        return  response;
    }

    String getTrimmedOrNullHandledString( String partOrSuuplierNumber ) {
        if(partOrSuuplierNumber == null) {
            return "";
        }
        return partOrSuuplierNumber.trim();
    }
    
    public List<Correct> getCorrectiveActionList(List<Long> caSnList, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "casn", caSnList));
        return queryList(Correct.class, conditions);
    }
    
    public List<Correct> getCorrectiveActionList(Session session, List<Long> caSnList, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "casn", caSnList));
        return queryList(Correct.class, conditions, session);
    }

    public List<CaResponsePendingResponseDTO> getCaResponsePending(CAResponsePendingRequestDTO req, boolean activeBySiteCode) throws Exception {
        Correct correct = req.getCorrect();

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(getCaResponsePendingSql(req, activeBySiteCode));
        if(!req.isReportOptionResponse()) {
            query.setParameter("today", dateUtils.getCurrentUTCDate());
        }
        if (req.getDateCreatedFrom() != null) {
            query.setParameter("dateStart", req.getDateCreatedFrom());
        }
        if (req.getDateCreatedTo() != null) {
            query.setParameter("dateEnd", req.getDateCreatedTo());
        }
        if(!isNullorEmpty(correct.getCanumber())) {
            query.setParameter("caNumber", correct.getCanumber());
        }
        if(!isNullorEmpty(correct.getCaPo()) ) {
            query.setParameter("caPo", correct.getCaPo());
        }
        if(correct.getCaLn() != null ) {
            query.setParameter("caLn", correct.getCaLn());
        }
        if(!isNullorEmpty(correct.getCaSupplier())) {
            query.setParameter("caSupplier", correct.getCaSupplier());
        }
        if(!isNullorEmpty(correct.getCaSupPn())) {
            query.setParameter("caSupPn", correct.getCaSupPn());
        }
        if(!isNullorEmpty(correct.getCaPn())) {
            query.setParameter("caPn", correct.getCaPn());
        }
        if(!isNullorEmpty(correct.getCaCommodity())) {
            query.setParameter("caCommodity", correct.getCaCommodity());
        }
        if(correct.getCaPnCost() != null) {
            query.setParameter("caPnCost", correct.getCaPnCost());
        }
        if(!isNullorEmpty(correct.getCaWhoResp())) {
            query.setParameter("caWhoresp", correct.getCaWhoResp());
        }
        if(!isNullorEmpty(correct.getCaContract())) {
            query.setParameter("caContract", correct.getCaContract());
        }
        if(!isNullorEmpty(correct.getCaPriority())) {
            query.setParameter("caPrioRity", correct.getCaPriority());
        }
        if(!isNullorEmpty(correct.getCaProgramcode())) {
            query.setParameter("caProgrammeCode", correct.getCaProgramcode());
        }
        if(!isNullorEmpty(correct.getCaLocation())) {
            query.setParameter("caLocation", correct.getCaLocation());
        }
        if(!isNullorEmpty(correct.getCustomerNumber())) {
            query.setParameter("customerNumber", correct.getCustomerNumber());
        }
        if(!isNullorEmpty(correct.getCaFactoryCode())) {
            query.setParameter("caFactoryCode", correct.getCaFactoryCode());
        }
        if(!isNullorEmpty(correct.getWorkCenter())) {
            query.setParameter("workCenter", correct.getWorkCenter());
        }
        query.setParameter("businessUnit", correct.getBusinessUnit());
        if(!isNullorEmpty(correct.getCaProject())) {
            query.setParameter("caProject", correct.getCaProject());
        }
        query.setParameterList("caTypes", req.getCaType());
        query.setParameterList("caStatus", req.getCaStatus());
        List<Object[]> queryResult =  query.list();
        //return  response;
        HashMap<String, List<Correct> > reponseMap = new HashMap<>();
        SimpleDateFormat dateFormatter = new SimpleDateFormat("MM/dd/yyyy");
        for(Object[] correctResult : queryResult) {
            Correct newCorrect = new Correct();
            newCorrect.setCanumber((String) correctResult[0]);
            newCorrect.setCaType((String) correctResult[1]);
            newCorrect.setCaSummary((String)correctResult[2]);
            newCorrect.setCaWhoResp((String) correctResult[3]);
            newCorrect.setCaDateReq(correctResult[4] == null ? null : new Date(dateFormatter.format( (Date) correctResult[4] )));
            newCorrect.setCaExtension(correctResult[5] == null ? null : new Date(dateFormatter.format( (Date) correctResult[5] )));
            reponseMap.computeIfAbsent(newCorrect.getCaType(), k -> new ArrayList<>()).add(newCorrect);
        }
        List<CaResponsePendingResponseDTO> responseDtoList = new ArrayList<>();
        for(String caType : reponseMap.keySet()) {
            CaResponsePendingResponseDTO responseDTO = new CaResponsePendingResponseDTO();
            responseDTO.setCaType(caType);
            responseDTO.setCorrectList(reponseMap.get(caType));
            responseDtoList.add(responseDTO);
        }
        if(responseDtoList.isEmpty()) {
            CaResponsePendingResponseDTO responseDTO = new CaResponsePendingResponseDTO();
            responseDTO.setCaType("");
            responseDtoList.add(responseDTO);
        }
        return responseDtoList;
    }

    public String getCaResponsePendingSql(CAResponsePendingRequestDTO req, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(2048);
        Correct correct = req.getCorrect();
        sql.append("Select ");
        sql.append("CANUMBER, ");
        sql.append("CA_TYPE, ");
        sql.append("CA_SUMMARY, ");
        sql.append("CA_WHO_RESP, ");
        sql.append("CA_DATE_REQ, ");
        sql.append("CA_EXTENSION ");
        sql.append("from CORRECT WHERE 1=1 ");
        if (!req.isReportOptionResponse()) {
            sql.append(" AND (CA_DATE_REQ < :today) ");
        }

        sql.append(" AND (((CA_EXTENSION IS NULL ");
        if (req.getDateCreatedFrom() != null) {
            sql.append(" AND CA_DATE_REQ >= :dateStart ");
        }
        if (req.getDateCreatedTo() != null) {
            sql.append(" and CA_DATE_REQ <= :dateEnd ");
        }
        sql.append(" ) OR (CA_EXTENSION IS NOT NULL ");
        if (req.getDateCreatedFrom() != null) {
            sql.append(" AND CA_EXTENSION >= :dateStart ");
        }
        if (req.getDateCreatedTo() != null) {
            sql.append(" and CA_EXTENSION <= :dateEnd ");
        }
        sql.append("  )) AND DATE_RESPONSE_RECEIVED IS NULL) ");

        if (!isNullorEmpty(correct.getCanumber())) {
            try {
                Integer.valueOf(correct.getCanumber());
                sql.append(" AND (CORRECT.CASN = :caNumber) ");
            } catch (Exception e) {
                sql.append(" AND (CORRECT.CANUMBER = :caNumber) ");
            }
        }
        if (!isNullorEmpty(correct.getCaPo())) {
            sql.append("  AND (CORRECT.CA_PO = :caPo )  ");
        }
        if (correct.getCaLn() != null) {
            sql.append(" AND (CORRECT.CA_LN = :caLn ) ");
        }
        if (!isNullorEmpty(correct.getCaSupplier())) {
            sql.append(" AND (CORRECT.CA_SUPPLIER = :caSupplier) ");
        }
        if (!isNullorEmpty(correct.getCaSupPn())) {
            sql.append(" AND (CORRECT.CA_SUP_PN = :caSupPn) ");
        }
        if (!isNullorEmpty(correct.getCaPn())) {
            sql.append(" AND (CORRECT.CA_PN = :caPn) ");
        }
        if (!isNullorEmpty(correct.getCaCommodity())) {
            sql.append(" AND (CORRECT.CA_COMMODITY = :caCommodity) ");
        }
        if (correct.getCaPnCost() != null) {
            sql.append(" AND (CORRECT.CA_PN_COST = :caPnCost) ");
        }
        if (!isNullorEmpty(correct.getCaWhoResp())) {
            sql.append(" AND (CORRECT.CA_WHO_RESP = :caWhoresp) ");
        }
        if (!isNullorEmpty(correct.getCaContract())) {
            sql.append(" AND (CORRECT.CA_CONTRACT = :caContract) ");
        }
        if (!isNullorEmpty(correct.getCaPriority())) {
            sql.append(" AND (CORRECT.CA_PRIORITY = :caPrioRity ) ");
        }
        if (!isNullorEmpty(correct.getCaProgramcode())) {
            sql.append(" AND (CORRECT.CA_PROGRAMCODE = :caProgrammeCode ) ");
        }
        if (!isNullorEmpty(correct.getCaLocation())) {
            sql.append(" AND (CORRECT.CA_LOCATION = :caLocation) ");
        }
        if (!isNullorEmpty(correct.getCustomerNumber())) {
            sql.append(" AND (CORRECT.CUSTOMER_NUMBER = :customerNumber) ");
        }

        if (!isNullorEmpty(correct.getCaFactoryCode())) {
            sql.append(" AND (CORRECT.CA_FACTORY_CODE = :caFactoryCode) ");
        }
        if (!isNullorEmpty(correct.getWorkCenter())) {
            sql.append(" AND (CORRECT.WORK_CENTER = :workCenter) ");
        }
        sql.append(" AND (CORRECT.BUSINESS_UNIT = :businessUnit ) ");

        if (!isNullorEmpty(correct.getCaProject())) {
            sql.append(" AND ( ( CORRECT.CA_PROJECT = :caProject) ");
        }

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" AND ( SUBSTR(CORRECT.CA_PROJECT,1,25) not in (select " +
                    "SUBSTR(PROJECT,1,25) from G_PROJECT_ID_REL WHERE (LOGINID = 'admin') " +
                    "AND (BUSINESS_UNIT = :businessUnit ))) ");
        } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" AND ( SUBSTRING(CORRECT.CA_PROJECT,1,25) not in (select " +
                    "SUBSTRING(PROJECT,1,25) from G_PROJECT_ID_REL WHERE (LOGINID = 'admin') " +
                    "AND (BUSINESS_UNIT = :businessUnit ))) ");
        }

        if (!isNullorEmpty(correct.getCaProject())) {
            sql.append(" ) ");
        }

        sql.append(" AND (CORRECT.CA_TYPE in :caTypes) ");
        sql.append(" AND (CORRECT.CA_STATUS in :caStatus) ");

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "CORRECT", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));


        sql.append(" ORDER BY CA_TYPE, CA_DATE_REQ, CASN ");
        return  sql.toString();
    }
    
    public List<CaActionPendingReportPrintDTO> getCaActionPendingListForReport(CaReportsActionPendingRequestDTO req,
                          String loginId, String businessUnit, boolean activeBySiteCode) throws SQLException {
        String sql = generateSqlForCaActionPending(req, loginId, businessUnit, activeBySiteCode);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString() );
        
        if(req.getDateCreatedFrom() != null) {
            query.setParameter("dateCreatedFrom", req.getDateCreatedFrom());
        }
        if(req.getDateCreatedTo() != null) {
            Date toDate = dateUtils.isDateLessThanMaxDate(req.getDateCreatedTo())
                    ? dateUtils.addDay(req.getDateCreatedTo(), 1) : req.getDateCreatedTo();
            query.setParameter("dateCreatedTo", toDate);
        }

        if(!isNullorEmpty(req.getCaNumber())) {
            query.setParameter("caNumber", req.getCaNumber());
        }
        if(!isNullorEmpty(req.getCaPo())) {
            query.setParameter("caPo", req.getCaPo());
        }
        if(req.getCaLn() != null) {
            query.setParameter("caLn", req.getCaLn());
        }
	if(!isNullorEmpty(req.getCaSupplier())) {
            query.setParameter("caSupplier", req.getCaSupplier());
        }
	if(!isNullorEmpty(req.getCaSupplierPn())) {
            query.setParameter("caSupPn", req.getCaSupplierPn());
        }
	if(!isNullorEmpty(req.getCaPn())) {
            query.setParameter("caPn", req.getCaPn());
        }
	if(!isNullorEmpty(req.getCaCommodity())) {
            query.setParameter("caCommodity", req.getCaCommodity());
        }
	if(req.getCaPartStandardCost()!= null) {
            query.setParameter("caPnCost", req.getCaPartStandardCost());
        }
	if(!isNullorEmpty(req.getCaWhoResp())) {
            query.setParameter("caWhoResp", req.getCaWhoResp());
        }
	if(!isNullorEmpty(req.getCaContract())) {
            query.setParameter("caContract", req.getCaContract());
        }
	if(!isNullorEmpty(req.getCaPriority())) {
            query.setParameter("caPriority", req.getCaPriority());
        }
	if(!isNullorEmpty(req.getCaProgramcode())) {
            query.setParameter("caProgramCode", req.getCaProgramcode());
        }
	if(!isNullorEmpty(req.getCaLocation())) {
            query.setParameter("caLocation", req.getCaLocation());
        }
	if(!isNullorEmpty(req.getCustomerNumber())) {
            query.setParameter("customerNumber", req.getCustomerNumber());
        }
	if(!isNullorEmpty(req.getCaFactoryCode())) {
            query.setParameter("caFactoryCode", req.getCaFactoryCode());
        }
	if(!isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }
	if(!isNullorEmpty(req.getCaProject())) {
            query.setParameter("caProject", req.getCaProject());
        }
        
        //query.setParameterList("businessUnits", businessUnits);
        query.setParameter("businessUnit", req.getBusinessUnit());
        
        query.setParameterList("caTypes", req.getCaTypes());
        query.setParameterList("caStatus", req.getCaStatus());
        
        List<CaActionPendingReportPrintDTO> response = new ArrayList<>();
        List<Object[]> queryResult =  query.list();
        for(Object[] item : queryResult) {
            CaActionPendingReportPrintDTO dto = new CaActionPendingReportPrintDTO();
            int index = 0;
            dto.setCanumber((String)item[index++]);
            dto.setCaSummary((String)item[index++]);
            dto.setDateActionDue((Date)item[index++]);
            dto.setAssignedTo((String)item[index++]);
            dto.setCaType((String)item[index++]);
            Date currentDate = dateUtils.getCurrentUTCDate();
            if(currentDate.after(dto.getDateActionDue())) {
                dto.setLateAction("LATE");
            }
            if("L".equals(req.getReportOption()) && !"LATE".equals(dto.getLateAction())) {
                continue;
            }
            response.add(dto);
        }
        
        return  response;
    }
    
    public String generateSqlForCaActionPending(CaReportsActionPendingRequestDTO req, String loginId, String businessUnit, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT CORRECT.CANUMBER, CORRECT.CA_SUMMARY, CORRECT.CA_FLW_ACTION_DUE, CORRECT.CA_WHO_RESP, CORRECT.CA_TYPE FROM CORRECT\n");
        sql.append("WHERE ");
        
        if(req.getDateCreatedFrom() != null) {
            sql.append(" CORRECT.CA_FLW_ACTION_DUE  >= :dateCreatedFrom \n");
            if(req.getDateCreatedTo() != null){
                sql.append(" AND CORRECT.CA_FLW_ACTION_DUE  <= :dateCreatedTo \n");
            } else {
                sql.append(" AND CORRECT.CA_FLW_ACTION_DUE  <= :dateCreatedFrom \n");
            }
        }
        
        if(!isNullorEmpty(req.getCaNumber())) {
            sql.append(" AND  (CORRECT.CANUMBER = :caNumber) ");
        }
        if(!isNullorEmpty(req.getCaPo())) {
            sql.append(" AND  (CORRECT.CA_PO = :caPo) ");
        }
        if(req.getCaLn() != null) {
            sql.append(" AND  (CORRECT.CA_LN = :caLn) ");
        }
	if(!isNullorEmpty(req.getCaSupplier())) {
            sql.append(" AND  (CORRECT.CA_SUPPLIER = :caSupplier) ");
        }
        if (!isNullorEmpty(req.getCaSupplierPn())) {
            sql.append(" AND  (CORRECT.CA_SUP_PN = :caSupPn) ");
        }
	if(!isNullorEmpty(req.getCaPn())) {
            sql.append(" AND  (CORRECT.CA_PN = :caPn) ");
        }
	if(!isNullorEmpty(req.getCaCommodity())) {
            sql.append(" AND  (CORRECT.CA_COMMODITY = :caCommodity) ");
        }
	if(req.getCaPartStandardCost()!= null) {
            sql.append(" AND  (CORRECT.CA_PN_COST = :caPnCost) ");
        }
	if(!isNullorEmpty(req.getCaWhoResp())) {
            sql.append(" AND  (CORRECT.CA_WHO_RESP = :caWhoResp) ");
        }
	if(!isNullorEmpty(req.getCaContract())) {
            sql.append(" AND  (CORRECT.CA_CONTRACT = :caContract) ");
        }
	if(!isNullorEmpty(req.getCaPriority())) {
            sql.append(" AND  (CORRECT.CA_PRIORITY = :caPriority) "); 
        }
	if(!isNullorEmpty(req.getCaProgramcode())) {
            sql.append(" AND  (CORRECT.CA_PROGRAMCODE = :caProgramCode) ");
        }
	if(!isNullorEmpty(req.getCaLocation())) {
            sql.append(" AND  (CORRECT.CA_LOCATION = :caLocation) ");
        }
	if(!isNullorEmpty(req.getCustomerNumber())) {
            sql.append(" AND  (CORRECT.CUSTOMER_NUMBER = :customerNumber) ");
        }
	if(!isNullorEmpty(req.getCaFactoryCode())) {
            sql.append(" AND  (CORRECT.CA_FACTORY_CODE = :caFactoryCode) ");
        }
	if(!isNullorEmpty(req.getWorkCenter())) {
            sql.append(" AND  (CORRECT.WORK_CENTER = :workCenter) ");
        }
	if(!isNullorEmpty(req.getCaProject())) {
            sql.append(" AND  (CORRECT.CA_PROJECT = :caProject) ");
        }
        sql.append(" AND  (CORRECT.BUSINESS_UNIT = :businessUnit) ");
        sql.append(" AND  (CORRECT.CA_TYPE in(:caTypes)) ");
	sql.append(" AND  (CORRECT.CA_STATUS in (:caStatus)) ");
        String cond = projectAccess.createProjectSQL("CORRECT.CA_PROJECT", loginId, businessUnit, true);
        if(!isNullorEmpty(cond)) {
            sql.append(cond); 
        }
        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "CORRECT", "CA_SUPPLIER", "SITE_CODE", activeBySiteCode));

        sql.append(" ORDER BY CORRECT.CA_TYPE, CA_FLW_ACTION_DUE, CANUMBER");

        return sql.toString();
                
    }

    public List<CaAssociatedParts> getCaAssociatedPartNumbersList(long casn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "casn", casn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(CaAssociatedParts.class, conditions);
    }

    public CaAssociatedParts getCaAssociatedParts(long casn, String partNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "casn", casn));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(CaAssociatedParts.class, conditions);
    }

    public List<GItemMaster> getCaAssociatedPartsForReport(long casn, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT gim.* FROM G_ITEM_MASTER gim  \n");
        sql.append(" WHERE gim.PART_NUMBER IN ( \n");
        sql.append(" 	SELECT cap.PART_NUMBER FROM CA_ASSOCIATED_PARTS cap \n");
        sql.append(" 	WHERE cap.CASN = :casn AND cap.BUSINESS_UNIT = :businessUnit) \n");
        sql.append(" AND gim.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GItemMaster.class);
        query.setParameter("casn", casn);
        query.setParameter("businessUnit", businessUnit);
        List<GItemMaster> gItemMasterList = query.list();
        return gItemMasterList;
    }

    public CaCategory getCaCategoryCode(String caCategory, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caCategory", caCategory));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(CaCategory.class, conditions);
    }

    public GCategory getGCategoryCodeForCA(String caCategory, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "category", caCategory));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "T"));
        return querySingle(GCategory.class, conditions);
    }

    public List<CaTaskPlanTemplateUpper> getCaTaskPlanTemplateUpperList(List<String> templateNameList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "templateName", templateNameList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CaTaskPlanTemplateUpper.class, conditions);
    }

    public List<CaTaskPlanTemplateLower> getCaTaskPlanTemplateLowerListByUlsn(List<Long> ulsnList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "templateUlsn", ulsnList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CaTaskPlanTemplateLower.class, conditions);
    }

    public List<CaProcessReport> getCaProcessReportListByReportTypes(List<String> reportTypeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "caRptType", reportTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CaProcessReport.class, conditions);
    }

    public boolean saveOrUpdateCaTaskPlanTemplate(CaTaskPlanTemplateUpper caTaskPlanTemplateUpper) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (caTaskPlanTemplateUpper.getTemplateUlsn() == 0) {
                ZNextId zNextId = getNext("CA_TASK_PLAN_TEMPLATE_UPPER", caTaskPlanTemplateUpper.getBusinessUnit(), "TEMPLATE_ULSN");
                caTaskPlanTemplateUpper.setTemplateUlsn(zNextId.getNextId());
            }
            session.saveOrUpdate(caTaskPlanTemplateUpper);
            if (caTaskPlanTemplateUpper.getCaTaskPlanTemplateLowerList() == null) {
                caTaskPlanTemplateUpper.setCaTaskPlanTemplateLowerList(new ArrayList<CaTaskPlanTemplateLower>());
            }
            for (CaTaskPlanTemplateLower caTaskPlanTemplateLower : caTaskPlanTemplateUpper.getCaTaskPlanTemplateLowerList()) {
                caTaskPlanTemplateLower.setTemplateUlsn(caTaskPlanTemplateUpper.getTemplateUlsn());
                if (caTaskPlanTemplateLower.getTemplateLlsn() == 0) {
                    ZNextId zNextId = getNext("CA_TASK_PLAN_TEMPLATE_LOWER", caTaskPlanTemplateLower.getBusinessUnit(), "TEMPLATE_LLSN");
                    caTaskPlanTemplateLower.setTemplateLlsn(zNextId.getNextId());
                }
                session.saveOrUpdate(caTaskPlanTemplateLower);
            }
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public List<String> getUnclosedCaList(Session session, List<String> canumberList, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "canumber", canumberList));
        conditions.add(new QueryCondition(ConditionType.NE, "caStatus", "CLS"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(Correct.class, conditions, session).stream().map(item -> item.getCanumber()).collect(Collectors.toList());
    }

    public Correct getCaRecordsNative(String businessUnit, Long casn, String projectAccessCondition) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append(
                " SELECT CORRECT.* FROM CORRECT  " +
                        " WHERE CASN = :casn  AND BUSINESS_UNIT = :businessUnit "
        );
        sql.append(projectAccessCondition);

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(Correct.class);
        query.setParameter("casn", casn);
        query.setParameter("businessUnit", businessUnit);
        Correct caRecord = (Correct)query.uniqueResult();
        return caRecord;
    }

    public Set<String> getRelatedCaTypes(CaTypesRequestDTO req, List<String> buList) {
        String sql = "SELECT CA_TYPE FROM " + req.getModuleCode() + "_TYPE_CA_TYPE_REL WHERE " +
                req.getModuleCode() + "_TYPE = :typeValue AND BUSINESS_UNIT IN (:buList)";
        if (!isNullorEmpty(req.getMaxRiskImpact())) {
            sql += "AND RISK_IMPACT = :maxRiskImpact";
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery<String> query = session.createNativeQuery(sql, String.class);
        query.setParameter("typeValue", req.getTypeCode());
        query.setParameter("buList", buList);
        if (!isNullorEmpty(req.getMaxRiskImpact())) {
            query.setParameter("maxRiskImpact", req.getMaxRiskImpact());
        }
        return new HashSet<>(query.list());
    }

    /**
     * Creates CTE for CA cause code portable parameters similar to NC implementation
     * @param lockString Database lock string for table access
     * @param caRecordsCte Name of the CTE containing CA records
     * @return CteQueryResponseDTO containing the cause code line data CTE
     */
    private CteQueryResponseDTO getCaCauseCodePortableParametersCTE(String lockString, String caRecordsCte) {
        String cteName = "CaCauseCodeLineData";

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" " + cteName + " AS ( \n");
        sql.append(getCaCauseCodeFromLineTablesQueryString("CALINE_CA_CO", "CA", lockString, caRecordsCte));
        sql.append(")");
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    /**
     * Helper method to build cause code query for CA line tables
     * @param lineTable The CA line table name
     * @param tabCode Tab code identifier
     * @param lockString Database lock string
     * @param caRecordsCte Name of the CTE containing CA records
     * @return SQL query string for cause code data
     */
    private String getCaCauseCodeFromLineTablesQueryString(String lineTable,
                                                          String tabCode,
                                                          String lockString,
                                                          String caRecordsCte) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT LINES.BUSINESS_UNIT, LINES.CASN, \n");
        sql.append("    '" + tabCode + "' AS TAB_CODE, \n");
        sql.append("    LINES.CAUSE_CODE AS CAUSE_CODE, \n");
        sql.append("    G_CAUSE_CODES.ALLOW_PORTAL_VIEW, \n");
        sql.append("    G_CAUSE_CODES.CHARGE_V \n");
        sql.append(" FROM " + lineTable + " LINES " + lockString + "\n");
        sql.append(" INNER JOIN G_CAUSE_CODES " + lockString + " ON \n");
        sql.append("    LINES.CAUSE_CODE = G_CAUSE_CODES.CAUSE_CODE \n");
        sql.append("    AND LINES.BUSINESS_UNIT = G_CAUSE_CODES.BUSINESS_UNIT \n");
        sql.append(" WHERE \n");
        sql.append("    LINES.CASN IN ( SELECT CASN FROM " + caRecordsCte + " " + lockString + ") \n");
        sql.append("    AND LINES.BUSINESS_UNIT = :businessUnit \n");
        String nullOrEmptyCheckSql = utilDAO.getFieldNameNullOrEmptyCheckSql("LINES.CAUSE_CODE");
        sql.append("    AND " + nullOrEmptyCheckSql);

        return sql.toString();
    }

    /**
     * Creates CTE for CA records with cause code access control similar to NC implementation
     * @param lockString Database lock string for table access
     * @param causeCodeLineDataCte Name of the cause code line data CTE
     * @param caRecordsCte Name of the CTE containing CA records
     * @return CteQueryResponseDTO containing the access-controlled CA records CTE
     */
    public CteQueryResponseDTO getCaRecordsWithCauseCodeAccessCTE(String lockString, String causeCodeLineDataCte, String caRecordsCte) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append(" CaRecordsWithCauseCodeAccess AS ( \n");
        sql.append("    SELECT caRecord.*, \n");
        sql.append("        CASE \n");
        sql.append("            WHEN EXISTS (SELECT 1 FROM " + causeCodeLineDataCte + " causeCodeData " + lockString + " WHERE causeCodeData.CASN = caRecord.CASN) \n");
        sql.append("                THEN 1 \n");
        sql.append("                ELSE 0 \n");
        sql.append("        END AS has_cause_code_params, \n");
        sql.append("        CASE \n");
        sql.append("            WHEN EXISTS ( \n");
        sql.append("                SELECT 1 \n");
        sql.append("                FROM " + causeCodeLineDataCte + " causeCodeData " + lockString + " \n");
        sql.append("                WHERE causeCodeData.CASN = caRecord.CASN \n");
        sql.append("                    AND causeCodeData.ALLOW_PORTAL_VIEW = 'F' \n");
        sql.append("                    AND causeCodeData.CHARGE_V = 'F' \n");
        sql.append("            ) THEN 'F' \n");
        sql.append("            ELSE 'T' \n");
        sql.append("        END AS allow_portable_view \n");
        sql.append("    FROM " + caRecordsCte + " caRecord " + lockString + " \n");
        sql.append("), \n");

        String cteName = "PermittedCaRecords";
        sql.append(" " + cteName + " AS ( \n");
        sql.append("    SELECT * \n");
        sql.append("    FROM CaRecordsWithCauseCodeAccess " + lockString + "\n");
        sql.append("    WHERE \n");
        sql.append("        (has_cause_code_params = 1 AND allow_portable_view = 'T') \n");
        sql.append("        OR (has_cause_code_params = 0 AND CaRecordsWithCauseCodeAccess.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T') \n");
        sql.append(") \n");

        return new CteQueryResponseDTO(sql.toString(), cteName);
    }
}
