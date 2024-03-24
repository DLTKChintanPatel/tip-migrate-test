// LINT_TAG 77BBB743C87810053856F79A9A3D84B4D642B7F6857D476E9082537D8D4AF014
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostPurchaseUpdates;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailClause;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailReceipt;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailShipment;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailUpdatePo;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemAudit;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiRoutingsTransTmp;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.InspectionPlanDTO;
import com.tiptech.tipqadatamodel.dto.InspectionPlanRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailAuditTrailDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseCreateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.INSP_PLAN_CRIT_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static java.util.Objects.isNull;

@Repository(value = "PurchasingDetailDAO")
public class PurchasingDetailDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(PurchasingDetailDAO.class);
    
//    @Autowired
//    private GSetupDAO gSetupDAO;
    
    @Transactional
    public List<PurchasingDetailListResponseDTO> getPuchasingDetailList(PurchasingDetailListRequestDTO request, Boolean allowProprietary, List<String> businessUnitList, int limit, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select distinct RI.BUSINESS_UNIT, RI.PO_NUMBER, RI.PO_LINE, RI.PART_NUMBER, RI.PART_REVISION, ");
        sql.append("RI.SUPPLIER, RI.PO_LINE_STATUS, RI.INSP_REQUIRED, RI.PROCESS_DATE, RI.R_STATUS, ");
        sql.append("RI.ROUTE_CODE_SN, RI.PURCH_NOTES_MTSN, RI.ATTACHMENT_GRP, RI.PURCHASE_TYPE, ");
        sql.append("RI.CONTRACT_HEADER, RI.CONTRACT_LINE_ITEM, RI.PLANNING_STATUS, ");
        sql.append("RI.PRIORITY_RATING, RI.PURCH_HEADER_NOTES_MTSN, RI.REVISION, RI.DATE_MODIFIED, ");
        sql.append("RI.WHO_MODIFIED, RI.SITE_CODE, RI.TRANSTAT, RI.ALT_MAT_NUM, RI.MFG_PART_NUMBER, ");
        sql.append("RI.SUPPLIER_PART_NUMBER, RI.RELEASE_NUM, ");
        sql.append("GIM.COMM_REF_NUM, GIM.PART_GROUP, GIM.PART_CRITICALITY_CODE, ");
        sql.append("GIM.PART_FAMILY, GIM.PART_DESC, GV.V_NAME, RI.HOST_ORGANIZATION, RI.RI_PO_LINE_ITEM_PK ");
        sql.append("from RI_PO_LINE_ITEM RI ");
        sql.append("left join RI_PO_LINE_SHIPMENT RIS on RIS.PO_NUMBER = RI.PO_NUMBER and RIS.RELEASE_NUM = RI.RELEASE_NUM ");
        sql.append("and RIS.PO_LINE = RI.PO_LINE and RIS.BUSINESS_UNIT = RI.BUSINESS_UNIT ");
        sql.append("left join G_VENDOR GV on GV.V_NUMBER = RI.SUPPLIER and GV.BUSINESS_UNIT IN (:businessUnits) ");
        sql.append("left join G_ITEM_MASTER GIM On GIM.PART_NUMBER = COALESCE(RI.ALT_MAT_NUM, RI.PART_NUMBER) ");
        sql.append("and GIM.BUSINESS_UNIT IN (:businessUnits) ");
        sql.append("where RI.BUSINESS_UNIT IN (:businessUnits) ");
        sql.append("and RI.R_STATUS = :rStatus ");

        if (!allowProprietary) {
            sql.append("and (GIM.PROPRIETARY = 'F' or GIM.PROPRIETARY IS NULL) ");
        }

        if (!StringHelper.isNullorEmpty(request.getPoNumber())) {
            if (request.getPoNumber().contains("%") || request.getPoNumber().contains("_")) {
                sql.append("and RI.PO_NUMBER like :poNumber ");
            } else {
                sql.append("and RI.PO_NUMBER = :poNumber ");
            }
        }

        if (request.getPoLine() != null) {
            sql.append("and RI.PO_LINE = :poLine ");
        }

        if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
            if (request.getPartNumber().contains("%") || request.getPartNumber().contains("_")) {
                sql.append("and RI.PART_NUMBER like :partNumber ");
            } else {
                sql.append("and RI.PART_NUMBER = :partNumber ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getAltPartNumber())) {
            if (request.getAltPartNumber().contains("%") || request.getAltPartNumber().contains("_")) {
                sql.append("and RI.ALT_MAT_NUM like :altPartNumber ");
            } else {
                sql.append("and RI.ALT_MAT_NUM = :altPartNumber ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getMfgPartNumber())) {
            if (request.getMfgPartNumber().contains("%") || request.getMfgPartNumber().contains("_")) {
                sql.append("and RI.MFG_PART_NUMBER like :mfgPartNumber ");
            } else {
                sql.append("and RI.MFG_PART_NUMBER = :mfgPartNumber ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getSupplierPartNumber())) {
            if (request.getSupplierPartNumber().contains("%") || request.getSupplierPartNumber().contains("_")) {
                sql.append("and RI.SUPPLIER_PART_NUMBER like :supplierPartNumber ");
            } else {
                sql.append("and RI.SUPPLIER_PART_NUMBER = :supplierPartNumber ");
            }
        }
        Map<String, Set<String>> supplierSiteCodeMap = request.getSupplierSiteCodeMap();
        List<String> supList = request.getSupplier();
        if(!isNull(supplierSiteCodeMap) && !supplierSiteCodeMap.isEmpty()){
            sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "RI", "SUPPLIER", "SITE_CODE", activeBySiteCode));
        }

        if(!isNull(supList) && !supList.isEmpty() && !StringHelper.isNullorEmpty(supList.get(0))) {
            if ((supList.get(0).contains("%") || supList.get(0).contains("_"))) {
                sql.append("and RI.SUPPLIER like :supplier ");
            } else {
                sql.append("and RI.SUPPLIER = :supplier ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getSiteCode())) {
            if (request.getSiteCode().contains("%") || request.getSiteCode().contains("_")) {
                sql.append("and RI.SITE_CODE like :siteCode ");
            } else {
                sql.append("and RI.SITE_CODE = :siteCode ");
            }
        }
  
        if (!StringHelper.isNullorEmpty(request.getRouteCode())) {
            if (request.getRouteCode().contains("%") || request.getRouteCode().contains("_")) {
                sql.append("and RI.ROUTE_CODE_SN like :routeCode ");
            } else {
                sql.append("and RI.ROUTE_CODE_SN = :routeCode ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getInspRequired())) {
            sql.append("and RI.INSP_REQUIRED = :inspRequired ");
        }

        if (!StringHelper.isNullorEmpty(request.getPoLineStatus())) {
            sql.append("and RI.PO_LINE_STATUS = :poLineStatus ");
        }

        if (!StringHelper.isNullorEmpty(request.getPurchaseType())) {
            sql.append("and RI.PURCHASE_TYPE = :purchaseType ");
        }

        if (!StringHelper.isNullorEmpty(request.getContractHeader())) {
            if (request.getContractHeader().contains("%") || request.getContractHeader().contains("_")) {
                sql.append("and RI.CONTRACT_HEADER like :contractHeader ");
            } else {
                sql.append("and RI.CONTRACT_HEADER = :contractHeader ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getPriorityRating())) {
            if (request.getPriorityRating().contains("%") || request.getPriorityRating().contains("_")) {
                sql.append("and RI.PRIORITY_RATING like :priorityRating ");
            } else {
                sql.append("and RI.PRIORITY_RATING = :priorityRating ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getPlanningStatus())) {
            if (request.getPlanningStatus().contains("%") || request.getPlanningStatus().contains("_")) {
                sql.append("and RI.PLANNING_STATUS like :planningStatus ");
            } else {
                sql.append("and RI.PLANNING_STATUS = :planningStatus ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getTransactionStatus())) {
            sql.append("and RI.TRANSTAT = :transactionStatus ");
        }

        if (request.getContractLineItem() != null) {
            sql.append("and RI.CONTRACT_LINE_ITEM = :contractLineItem ");
        }

        if (request.getDateScheduled() != null) {
            sql.append("and CAST(RIS.SCHEDULE_DATE AS DATE) = CAST(:dateScheduled AS DATE) ");
        }

        if (request.getDateOriginallyPromised() != null) {
            sql.append("and CAST(RIS.DATE_ORG_PROMISED AS DATE) = CAST(:datePromised AS DATE) ");
        }

        if (request.getDateProcessed() != null) {
            sql.append("and CAST(RI.PROCESS_DATE AS DATE) = CAST(:dateProcessed AS DATE) ");
        }

        if (!StringHelper.isNullorEmpty(request.getPartGroup())) {
            if (request.getPartGroup().contains("%") || request.getPartGroup().contains("_")) {
                sql.append("and GIM.PART_GROUP like :partGroup ");
            } else {
                sql.append("and GIM.PART_GROUP = :partGroup ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getCommodityCode())) {
            if (request.getCommodityCode().contains("%") || request.getCommodityCode().contains("_")) {
                sql.append("and GIM.COMM_REF_NUM like :commodityCode ");
            } else {
                sql.append("and GIM.COMM_REF_NUM = :commodityCode ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getPartCriticalityCode())) {
            if (request.getPartCriticalityCode().contains("%") || request.getPartCriticalityCode().contains("_")) {
                sql.append("and GIM.PART_CRITICALITY_CODE like :partCriticalityCode ");
            } else {
                sql.append("and GIM.PART_CRITICALITY_CODE = :partCriticalityCode ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getPartFamily())) {
            if (request.getPartFamily().contains("%") || request.getPartFamily().contains("_")) {
                sql.append("and GIM.PART_FAMILY like :partFamily ");
            } else {
                sql.append("and GIM.PART_FAMILY = :partFamily ");
            }
        }

        if (request.getReleaseNumber() != null) {
            sql.append("and RI.RELEASE_NUM = :releaseNumber ");
        }

        if (request.getShipmentNumber() != null) {
            sql.append("and RIS.SHIPMENT_NUM = :shipmentNumber ");
        }

        if (request.getDateMrpNeeded() != null) {
            sql.append("and CAST(RIS.DATE_MRP_NEEDED AS DATE) = CAST(:dateMrpNeeded AS DATE) ");
        }

        logger.debug(sql.toString());
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnitList);
        
        query.setParameter("rStatus", request.getrStatus());

        if (!StringHelper.isNullorEmpty(request.getPoNumber())) {
            query.setParameter("poNumber", request.getPoNumber());
        }

        if (request.getPoLine() != null) {
            query.setParameter("poLine", request.getPoLine());
        }

        if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }

        if (!StringHelper.isNullorEmpty(request.getAltPartNumber())) {
            query.setParameter("altPartNumber", request.getAltPartNumber());
        }

        if (!StringHelper.isNullorEmpty(request.getMfgPartNumber())) {
            query.setParameter("mfgPartNumber", request.getMfgPartNumber());
        }

        if (!StringHelper.isNullorEmpty(request.getSupplierPartNumber())) {
            query.setParameter("supplierPartNumber", request.getSupplierPartNumber());
        }
        
        if (supList != null && supList.size() > 0 && !StringHelper.isNullorEmpty(supList.get(0))) {
            query.setParameter("supplier", supList.get(0));
        }

        if (!StringHelper.isNullorEmpty(request.getSiteCode())) {
            query.setParameter("siteCode", request.getSiteCode());
        }
        
        if (!StringHelper.isNullorEmpty(request.getRouteCode())) {
            query.setParameter("routeCode", request.getRouteCode());
        }

        if (!StringHelper.isNullorEmpty(request.getInspRequired())) {
            query.setParameter("inspRequired", request.getInspRequired());
        }

        if (!StringHelper.isNullorEmpty(request.getPoLineStatus())) {
            query.setParameter("poLineStatus", request.getPoLineStatus());
        }

        if (!StringHelper.isNullorEmpty(request.getPurchaseType())) {
            query.setParameter("purchaseType", request.getPurchaseType());
        }

        if (!StringHelper.isNullorEmpty(request.getContractHeader())) {
            query.setParameter("contractHeader", request.getContractHeader());
        }

        if (!StringHelper.isNullorEmpty(request.getPriorityRating())) {
            query.setParameter("priorityRating", request.getPriorityRating());
        }

        if (!StringHelper.isNullorEmpty(request.getPlanningStatus())) {
            query.setParameter("planningStatus", request.getPlanningStatus());
        }

        if (!StringHelper.isNullorEmpty(request.getTransactionStatus())) {
            query.setParameter("transactionStatus", request.getTransactionStatus());
        }

        if (request.getContractLineItem() != null) {
            query.setParameter("contractLineItem", request.getContractLineItem());
        }

        if (request.getDateScheduled() != null) {
            query.setParameter("dateScheduled", request.getDateScheduled());
        }

        if (request.getDateOriginallyPromised() != null) {
            query.setParameter("datePromised", request.getDateOriginallyPromised());
        }

        if (request.getDateProcessed() != null) {
            query.setParameter("dateProcessed", request.getDateProcessed());
        }

        if (!StringHelper.isNullorEmpty(request.getPartGroup())) {
            query.setParameter("partGroup", request.getPartGroup());
        }

        if (!StringHelper.isNullorEmpty(request.getCommodityCode())) {
            query.setParameter("commodityCode", request.getCommodityCode());
        }

        if (!StringHelper.isNullorEmpty(request.getPartCriticalityCode())) {
            query.setParameter("partCriticalityCode", request.getPartCriticalityCode());
        }

        if (!StringHelper.isNullorEmpty(request.getPartFamily())) {
            query.setParameter("partFamily", request.getPartFamily());
        }

        if (request.getReleaseNumber() != null) {
            query.setParameter("releaseNumber", request.getReleaseNumber());
        }

        if (request.getShipmentNumber() != null) {
            query.setParameter("shipmentNumber", request.getShipmentNumber());
        }

        if (request.getDateMrpNeeded() != null) {
            query.setParameter("dateMrpNeeded", request.getDateMrpNeeded());
        }

        if (limit > 0) {
            query.setMaxResults(limit);
        }

        List<Object[]> qryResponse = query.list();

        List<PurchasingDetailListResponseDTO> resultList = new ArrayList<>();

        for (Object[] item : qryResponse) {
            PurchasingDetailListResponseDTO dto = new PurchasingDetailListResponseDTO(item);
            resultList.add(dto);
        }

        return resultList;
    }

    @Transactional
    public List<PurchasingDetailReceipt> getPuchasingDetailReceipts(String poNumber, long poLineNumber, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select RPD.RECEIVER_NUM, RPD.PROJECT, RPD.QUANTITY_ORDERED, RPD.QUANTITY_DELIVERED, ");
        sql.append("RPD.TRANSACTION_TYPE, RPD.HOST_MRP_TYPE, RPD.HOST_LAST_IMPORT_DATE, ");
        sql.append("RPD.HOST_ORGANIZATION, RPD.PO_DISTRIBUTION_ID, RPD.PROJECT_ID, ");
        sql.append("RPD.TASK_ID, RPD.QUANTITY_CANCELLED, RI.LOT_QTY, RI.INSP_STATUS, RI.DATE_REC , RI.PO_NUMBER, RI.LINE_NUMBER, ");
        sql.append("RPD.QTY_OPEN, RPD.QTY_ACCEPTED, RPD.QTY_REJECTED, RPD.QTY_SCRAP, RPD.QTY_MRB, RPD.QTY_DESTROYED ");
        sql.append("from RI_RECORD RI, RI_PO_DISTRIBUTIONS RPD ");
        sql.append("where RI.PO_NUMBER = :poNumber and RI.LINE_NUMBER = :poLine ");
        sql.append("and RI.BUSINESS_UNIT = :businessUnit and RPD.R_STATUS = 'A' ");
        sql.append("and RI.BUSINESS_UNIT = RPD.BUSINESS_UNIT and RI.RECEIVER_NUM = RPD.RECEIVER_NUM");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("poNumber", poNumber);
        query.setParameter("poLine", poLineNumber);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> qryResponse = query.list();

        List<PurchasingDetailReceipt> resultList = new ArrayList<>();

        for (Object[] item : qryResponse) {
            PurchasingDetailReceipt dto = new PurchasingDetailReceipt(item);
            resultList.add(dto);
        }

        return resultList;
    }

    @Transactional
    public List<PurchasingDetailClause> getPuchasingDetailClause(String poNumber, long poLineNumber, List<String> businessUnits, Long releaseNum) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select RC.BUSINESS_UNIT, RC.CLAUSE_CODE, RC.ORIG_BUSINESS_UNIT, ");
        sql.append("GC.CLAUSE_DESC, GC.CLAUSE_MTSN, GC.ATTACHMENT_GRP, RC.RI_PO_LINE_ITEM_CLAUSE_PK, RC.SHIPMENT_NUM, RC.PO_LINE, RC.RELEASE_NUM ");
        sql.append("from RI_PO_LINE_ITEM_CLAUSE RC, G_CLAUSE_CODE GC ");
        sql.append("where RC.CLAUSE_CODE = GC.CLAUSE_CODE and GC.BUSINESS_UNIT IN :businessUnits ");
        sql.append("and RC.PO_NUMBER = :poNumber and RC.RELEASE_NUM = :releaseNum ");
        sql.append("and (RC.PO_LINE = :poLine or RC.PO_LINE = 0) ");
        sql.append("and RC.BUSINESS_UNIT IN :businessUnits ");
        sql.append("order by RC.CLAUSE_CODE");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("poNumber", poNumber);
        query.setParameter("poLine", poLineNumber);
        query.setParameter("releaseNum", releaseNum);
        //query.setParameter("shipmentNum", shipmentNum);
        query.setParameterList("businessUnits", businessUnits);

        List<Object[]> qryResponse = query.list();

        List<PurchasingDetailClause> resultList = new ArrayList<>();

        for (Object[] item : qryResponse) {
            PurchasingDetailClause dto = new PurchasingDetailClause(item);
            resultList.add(dto);
        }

        return resultList;
    }

    @Transactional
    public List<PurchasingDetailShipment> getPuchasingDetailShipment(String poNumber, long poLineNumber,
            long releaseNumber, List<String> businessUnits) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select SHIPMENT_NUM, SHIPMENT_QTY, SCHEDULE_DATE, ");
        sql.append("DATE_MRP_NEEDED, DATE_ORG_PROMISED, BUSINESS_UNIT ");
        sql.append("from RI_PO_LINE_SHIPMENT ");
        sql.append("where PO_NUMBER = :poNumber and PO_LINE = :poLine and RELEASE_NUM = :releaseNum ");
        sql.append("and BUSINESS_UNIT in :businessUnits ");
        sql.append("order by SHIPMENT_NUM");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("poNumber", poNumber);
        query.setParameter("poLine", poLineNumber);
        query.setParameter("releaseNum", releaseNumber);
        query.setParameterList("businessUnits", businessUnits);

        List<Object[]> qryResponse = query.list();

        List<PurchasingDetailShipment> resultList = new ArrayList<>();

        for (Object[] item : qryResponse) {
            PurchasingDetailShipment dto = new PurchasingDetailShipment(item);
            resultList.add(dto);
        }

        return resultList;
    }

    @Transactional
    public List<PurchasingDetailClauseListResponseDTO> getClauseCodes(List<String> businessUnits) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select CLAUSE_CODE, CLAUSE_DESC, CLAUSE_MTSN, ATTACHMENT_GRP, BUSINESS_UNIT, G_CLAUSE_CODE_PK ");
        sql.append("from G_CLAUSE_CODE ");
        sql.append("where BUSINESS_UNIT IN :businessUnits ");
        sql.append("and R_STATUS = 'A' ");
        sql.append("order by CLAUSE_CODE");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnits);

        List<Object[]> qryResponse = query.list();

        List<PurchasingDetailClauseListResponseDTO> resultList = new ArrayList<>();

        for (Object[] item : qryResponse) {
            PurchasingDetailClauseListResponseDTO dto = new PurchasingDetailClauseListResponseDTO(item);
            resultList.add(dto);
        }

        return resultList;
    }

   /* private PurchasingDetailClause getClausePK(String businessUnit, String poNum, long poLine, String clause, String origBU) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select RC.BUSINESS_UNIT, RC.CLAUSE_CODE, RC.ORIG_BUSINESS_UNIT, ");
        sql.append("GC.CLAUSE_DESC, GC.CLAUSE_MTSN, GC.ATTACHMENT_GRP, RC.RI_PO_LINE_ITEM_CLAUSE_PK ");
        sql.append("from RI_PO_LINE_ITEM_CLAUSE RC, G_CLAUSE_CODE GC ");
        sql.append("where RC.CLAUSE_CODE = :CLAUSE ");
        sql.append("and RC.CLAUSE_CODE = GC.CLAUSE_CODE and GC.BUSINESS_UNIT IN (:businessUnit, :mbu) ");
        sql.append("and RC.PO_NUMBER = :poNumber and RC.PO_LINE = :poLine ");
        sql.append("and RC.BUSINESS_UNIT IN (:businessUnit, :mbu) ");
        sql.append("order by RC.CLAUSE_CODE");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(PurchasingDetailClause.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("poNumber", poNum);
        query.setParameter("poLine", poLine);
        query.setParameter("CLAUSE", clause);
        query.setParameter("mbu", origBU);

        PurchasingDetailClause qres = (PurchasingDetailClause) query.uniqueResult();

        return qres;
    } */

    public PurchasingDetailClauseCreateResponseDTO createClause(String businessUnit, String poNum, long poLine, String clause, String origBU, long shipmentNumber) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        PurchasingDetailClauseCreateResponseDTO response = null;
        
        try { 
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            
            StringBuilder sql = new StringBuilder(2048);
            sql.append("select RC.RI_PO_LINE_ITEM_CLAUSE_PK ");
            sql.append("from RI_PO_LINE_ITEM_CLAUSE RC ");
            sql.append(" where (RC.SHIPMENT_NUM = :shipmentNum AND RC.CLAUSE_CODE = :clause) ");
            sql.append("and RC.PO_NUMBER = :poNumber ");
            sql.append("and RC.PO_LINE = :poLine ");
            sql.append("and RC.BUSINESS_UNIT IN (:businessUnit, :mbu) ");
            sql.append("order by RC.CLAUSE_CODE");

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("poNumber", poNum);
            query.setParameter("poLine", poLine);
            query.setParameter("shipmentNum", shipmentNumber);
            query.setParameter("clause", clause);
            query.setParameter("mbu", origBU);

            List<Object[]> dtos = query.list();
            
            if (dtos.size() > 0) {
                response = new PurchasingDetailClauseCreateResponseDTO();
                response.setMessage("DUPLICATE_CLAUSE_CODE_RELATION");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }

            RiPoLineItemClause newClause = new RiPoLineItemClause();

            newClause.setBusinessUnit(businessUnit);
            newClause.setPoNumber(poNum);
            newClause.setPoLine(poLine);
            newClause.setClauseCode(clause);
            newClause.setOrigBusinessUnit(origBU);
            newClause.setShipmentNum(shipmentNumber);

            session.save(newClause);
            tx.commit();

            tx = session.beginTransaction();
            tx.setTimeout(10000);

            sql = new StringBuilder(2048);
            sql.append("select RC.BUSINESS_UNIT, RC.CLAUSE_CODE, RC.ORIG_BUSINESS_UNIT, ");
            sql.append("GC.CLAUSE_DESC, GC.CLAUSE_MTSN, GC.ATTACHMENT_GRP, RC.RI_PO_LINE_ITEM_CLAUSE_PK, RC.SHIPMENT_NUM ");
            sql.append("from RI_PO_LINE_ITEM_CLAUSE RC, G_CLAUSE_CODE GC ");
            sql.append("where RC.CLAUSE_CODE = :CLAUSE ");
            sql.append("and RC.CLAUSE_CODE = GC.CLAUSE_CODE and GC.BUSINESS_UNIT IN (:businessUnit, :mbu) ");
            sql.append("and RC.PO_NUMBER = :poNumber and RC.PO_LINE = :poLine ");
            sql.append("and RC.BUSINESS_UNIT IN (:businessUnit, :mbu) ");
            sql.append("order by RC.CLAUSE_CODE");
            query = session.createNativeQuery(sql.toString());
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("poNumber", poNum);
            query.setParameter("poLine", poLine);
            query.setParameter("CLAUSE", clause);
            query.setParameter("mbu", origBU);

            dtos = query.list();
            
            if (dtos.size() > 0) {
                response = new PurchasingDetailClauseCreateResponseDTO(dtos.get(0));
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
        return response;
    }

    @Transactional
    public boolean deleteClause(long riPoLineItemClausePk) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("DELETE FROM RI_PO_LINE_ITEM_CLAUSE WHERE RI_PO_LINE_ITEM_CLAUSE_PK = :PK");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("PK", riPoLineItemClausePk);
        query.executeUpdate();

        return true;
    }

    @Transactional
    public boolean checkForExistingReceivers(String poNumber, long poLine, long releaseNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", poLine));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<RiRecord> riRecords = queryList(RiRecord.class, conditions, session);
        return riRecords.size() > 0;
    }

    public RiPoLineItem updatePoLineRecord(PurchasingDetailUpdatePo request, String loginId, String newRouteCode,
            String newInspRequired, String rStatus, String planningStatus, boolean updateInspRequired, boolean updateRouteCode, boolean updateRStatus, boolean updatePlanningStatus, long mtsn, long attachmentGrp) throws Exception {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        RiPoLineItem riPoLineItem = new RiPoLineItem();
        RiPoLineItemAudit riPoLineAudit = new RiPoLineItemAudit();

        try {
            riPoLineItem = getRiPoLineItemRecord(session, request.getBusinessUnit(), request.getPoLine(), request.getPoNumber(), request.getReleaseNumber(), request.getRevision());
            riPoLineItem.setWhoModified(loginId);
            Date currentDate = dateUtils.getCurrentUTCDate();
            riPoLineItem.setDateModified(currentDate);
            long poRevision = request.getRevision() + 1;
            riPoLineItem.setRevision(poRevision);
            if (!StringHelper.isNullorEmpty(newRouteCode) && updateRouteCode) {
                riPoLineItem.setRouteCodeSn(newRouteCode);
            }
            if (!StringHelper.isNullorEmpty(newInspRequired) && updateInspRequired) {
                riPoLineItem.setInspRequired(newInspRequired);
            }
            if(!StringHelper.isNullorEmpty(rStatus) && updateRStatus){
                riPoLineItem.setRStatus(rStatus);
            }
            if(updatePlanningStatus){
                riPoLineItem.setPlanningStatus(planningStatus);
            }
            if (mtsn > -1) {
                riPoLineItem.setPurchNotesMtsn(mtsn);
            }
            if (attachmentGrp > -1) {
                riPoLineItem.setAttachmentGrp(attachmentGrp);
            }

            session.update(riPoLineItem);

            BeanUtils.copyProperties(riPoLineItem, riPoLineAudit);

            session.save(riPoLineAudit);

            tx.commit();
            session.close();
            return riPoLineItem;
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    @Transactional
    public void processPurchasingOutbound(PurchasingDetailUpdatePo request, String newInspRequired) throws IllegalAccessException,
            InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        GHostPurchaseUpdates purchaseUpdates = new GHostPurchaseUpdates();
        
        try {
            long pkValue = checkPurchasingOutbound(request.getPoNumber(), request.getPoLine(), request.getBusinessUnit());

            purchaseUpdates.setBusinessUnit(request.getBusinessUnit());
            if (!StringHelper.isNullorEmpty(request.getHostOrganization())) {
                purchaseUpdates.setHostOrganization(request.getHostOrganization());
            }
            if (!StringHelper.isNullorEmpty(newInspRequired)) {
                purchaseUpdates.setInspRequired(newInspRequired);
            } else {
                if (!StringHelper.isNullorEmpty(request.getInspRequired())) {
                    purchaseUpdates.setInspRequired(request.getInspRequired());
                }
            }
            purchaseUpdates.setPoLine(request.getPoLine());
            if (!StringHelper.isNullorEmpty(request.getPoLineStatus())) {
                purchaseUpdates.setPoLineStatus(request.getPoLineStatus());
            }
            purchaseUpdates.setPoNumber(request.getPoNumber());
            purchaseUpdates.setTranstat("R");

            if (pkValue > 0){
                purchaseUpdates.setGHostPurchaseUpdatesPk(pkValue);
                session.update(purchaseUpdates);
            } else {
                session.save(purchaseUpdates);
            }
                        
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    @Transactional
    public long checkPurchasingOutbound(String poNumber, long poLine, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<GHostPurchaseUpdates> poOutboundRecords = queryList(GHostPurchaseUpdates.class, conditions, session);
        if (poOutboundRecords.size() > 0){
            return poOutboundRecords.get(0).getGHostPurchaseUpdatesPk();
        } else {
            return 0L;
        }          
    }
    
    @Transactional
    public void processRoutingOutbound(String poNumber, long poLine, String businessUnit) throws IllegalAccessException,
            InvocationTargetException {
        boolean routingExists = checkRoutingOutbound(poNumber, poLine, businessUnit);

        if (!routingExists) {
            ZNextId zNextIdRecord = getNext("RI_ROUTINGS_TRANS_TMP", businessUnit, "TRANS_ID");
            long nextId = zNextIdRecord.getNextId();
            Session session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            tx.setTimeout(10000);

            RiRoutingsTransTmp riRouting = new RiRoutingsTransTmp();

            try {
                riRouting.setBusinessUnit(businessUnit);
                riRouting.setPoLine(poLine);
                riRouting.setPoNumber(poNumber);
                riRouting.setRStatus("A");
                riRouting.setTransType("P");
                riRouting.setTransId(nextId);

                session.save(riRouting);

                tx.commit();
                session.close();
            } catch (Exception e) {
                tx.rollback();
                session.close();
                throw e;
            }
        }
    }

    @Transactional
    public boolean checkRoutingOutbound(String poNumber, long poLine, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<RiRoutingsTransTmp> routingRecords = queryList(RiRoutingsTransTmp.class, conditions, session);
        return routingRecords.size() > 0;
    }

    @Transactional
    public RiPoLineItem getRiPoLineItemRecord(String businessUnit, long poLine, String poNumber, long releaseNumber, long poRevision) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNumber));
        if (poRevision > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "revision", poRevision));
        }

        RiPoLineItem poLineItem = querySingle(session, RiPoLineItem.class, conditions);
        return poLineItem;
    }
    
    public RiPoLineItem getRiPoLineItemRecord(Session session, String businessUnit, long poLine, String poNumber, long releaseNumber, long poRevision) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNumber));
        if (poRevision > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "revision", poRevision));
        }

        RiPoLineItem poLineItem = querySingle(session, RiPoLineItem.class, conditions);
        return poLineItem;
    }

    public Boolean updatePoRecord(RiPoLineItem poRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(poRecord); 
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

    @Transactional
    public List<PurchasingDetailAuditTrailDTO> getPoAuditTrail(PurchasingDetailRequestDTO request) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", request.getPoNumber()));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", request.getReleaseNumber()));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", request.getPoLine()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));

        List<RiPoLineItemAudit> qryResponse = queryList(RiPoLineItemAudit.class, conditions, orders, session);
        List<PurchasingDetailAuditTrailDTO> resultList = new ArrayList<>();

        if(!isNull(qryResponse) && !qryResponse.isEmpty()) {
            qryResponse.stream().map((item) -> new PurchasingDetailAuditTrailDTO(item)).forEachOrdered((dto) -> {
                resultList.add(dto);
            });
        }

        return resultList;
    }
    
    @Transactional
    public List<RiPoLineItemAudit> getFullPoAuditTrail(PurchasingDetailRequestDTO request) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", request.getPoNumber()));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", request.getReleaseNumber()));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", request.getPoLine()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));

        return queryList(RiPoLineItemAudit.class, conditions, orders, session);
    }
    
    @Transactional
    public List<InspectionPlanDTO> getInspectionPlanForSpecificCriteria(List<String> businessUnits,  
            String ignorePartRev, String reqCritApproval, InspectionPlanRequestDTO request, String customer, List<String> faiIncomplete) { 
        Session session = sessionFactory.getCurrentSession();
        return getInspectionPlanForSpecificCriteria(session,businessUnits, ignorePartRev, reqCritApproval, request, customer, faiIncomplete);
    }
    
    public List<InspectionPlanDTO> getInspectionPlanForSpecificCriteria(Session session, List<String> businessUnits,  
            String ignorePartRev, String reqCritApproval, InspectionPlanRequestDTO request, String customer, List<String> faiIncomplete) {

        if(isNull(reqCritApproval)) {}

        List<InspectionPlanDTO> response = new ArrayList<>();

        if (!isNull(faiIncomplete) && faiIncomplete.isEmpty()) {
            return response;
        }

        //Criteria may exist without part, supplier and po number
//        if (!StringHelper.isNullorEmpty(request.getPartNumber())
//                && !StringHelper.isNullorEmpty(request.getSupplier())) {
//                && !StringHelper.isNullorEmpty(request.getPoNumber())) {   
            
            StringBuilder sql = new StringBuilder(512);
            //CRIT_TYPE = 'S' - Specific
            sql.append("SELECT RIC.CRIT_CODE, RIC.CRIT_DESC, 'S' as CRIT_TYPE, ");
            sql.append(" RIC.CRIT_REV, RIC.SKILL_LEVEL, RIC.PLAN_CODE, ");
            sql.append(" RIC.AQL, RIC.SAMPLE_SIZE, RIC.MEASUREMENT_REQ, ");
            sql.append(" RIC.MANUFACTURER, RIC.INST_MTSN, NULL AS RECEIVER_NUM,  ");
            sql.append(" RIC.DISPLAY_ORDER, RIC.INSPECTION_LEVEL, RIC.DEFECT_LOCATION, ");
            sql.append(" RIC.CLASSIFICATION, RIC.CRIT_STATUS, RIC.COMPONENT_PART_NUMBER, ");
            sql.append(" GIM.PART_DESC, RIC.REFERENCE_LOCATION, RIC.WHO_MODIFIED, ");
            sql.append(" RIC.CRIT_DATE, RIC.BUSINESS_UNIT, RIC.ATTACHMENT_GRP, ");
            sql.append(" RIC.ATTACHMENT_GRP_TEMPLATE, RIC.ATTACHMENT_GRP_VIEWABLE, \n");
            sql.append(" RIC.PRELOAD_QTY_TYPE, RIC.CRIT_SN, ");
            sql.append(" RIC.SPEC_MIN, RIC.TARGET, RIC.SPEC_MAX, RIC.UNITS2, ");
            sql.append(" RIC.MIN_DECIMAL_PRECISION, RIC.MEASUREMENT_TYPE, ");
            sql.append(" RIC.PERCENT_QTY, RIC.NUMBER_ROWS_PER_PIECE, \n");
            sql.append(" RIC.QUANTITY_COUNT, \n");
            sql.append(" RIC.QUANTITY, \n");
            sql.append(" RIC.PERIOD_TYPE, \n");
            sql.append(" RIC.DATE_NEXT_LOAD, \n");
            sql.append(" RIC.DATE_EXPIRES, \n");  //40
            sql.append(" RIC.QUANTITY_TYPE, \n");
            sql.append(" RIC.TOLERANCE_TYPE, \n");
            sql.append(" RIC.FIRSTARTICLE, \n");
            sql.append(" RIC.MACHINE_CAPABLE, \n");
            sql.append(" RIC.MACHINE_DATA_RETRIEVAL_METHOD, \n"); //45
            sql.append(" RIC.MACHINE_DATA_DEVICE_ID, \n");
            sql.append(" RIC.MACHINE_DATA_TEST_NAME, \n");
            sql.append(" RIC.ACCOUNTABILITY, \n");  //48
            sql.append(" RIC.CHAR_DIMENSION_PROPERTIES, \n");
            sql.append(" RIC.GDT_PRIMARY, \n");
            sql.append(" RIC.GDT_DESCRIPTION, \n");
            sql.append(" RIC.NEGATIVE_TOLERANCE, \n");
            sql.append(" RIC.BILATERAL_TOLERANCE, \n");
            sql.append(" RIC.POSITIVE_TOLERANCE \n");
            sql.append("FROM RI_CRITERIA RIC \n");
            sql.append("LEFT JOIN G_ITEM_MASTER GIM ON GIM.PART_NUMBER = RIC.PART_NUMBER AND GIM.BUSINESS_UNIT IN ( :businessUnits ) \n");
            sql.append("WHERE (RIC.BUSINESS_UNIT in (:businessUnits)) \n");
            sql.append(" AND (RIC.CRIT_STATUS = 'A') \n");
            sql.append(" AND (RIC.R_STATUS = 'A') \n");
                
            if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
                sql.append(" AND ((RIC.PART_NUMBER = :partNumber) ");
                sql.append(" OR (RIC.PART_NUMBER IS NULL)) \n");
            } else {
                sql.append(" AND (RIC.PART_NUMBER IS NULL) \n");
            }

            if (("F".equals(ignorePartRev)) && !StringHelper.isNullorEmpty(request.getPartRev())) {
                sql.append(" AND ((RIC.PART_REVISION = :partRevision) ");
                sql.append(" OR (RIC.PART_REVISION = 'N/A') ");
                sql.append(" OR (RIC.PART_REVISION IS NULL)) \n");
            }
            
            if (!StringHelper.isNullorEmpty(request.getSupplier())) {
                sql.append(" AND ((RIC.SUPPLIER = :supplier) ");
                sql.append(" OR (RIC.SUPPLIER IS NULL)) \n");
            } else {
                sql.append(" AND (RIC.SUPPLIER IS NULL) \n");
            }

            if (!StringHelper.isNullorEmpty(request.getSiteCode())) {
                sql.append(" AND ((RIC.SITE_CODE = :siteCode) ");
                sql.append(" OR (RIC.SITE_CODE IS NULL)) \n");
            } else {
                sql.append(" AND (RIC.SITE_CODE IS NULL) \n");
            }
            
            if (!StringHelper.isNullorEmpty(request.getPoNumber())) {
                sql.append(" AND ((RIC.PO_NUMBER = :poNumber) ");
                sql.append(" OR (RIC.PO_NUMBER IS NULL)) \n");
            } else {
                sql.append(" AND (RIC.PO_NUMBER IS NULL) \n");
            }
            
            Long poLineObj = request.getPoLine();
            if ( poLineObj != null && poLineObj >= 0L) {
                sql.append(" AND ((RIC.PO_LINE = :poLine) ");
                sql.append(" OR (RIC.PO_LINE IS NULL) ) \n");
            } else {
                sql.append(" AND (RIC.PO_LINE IS NULL) \n");
            }
            
            if (StringUtils.isNotEmpty(request.getManufacturer())) {
                sql.append(" AND (RIC.MANUFACTURER = :mfg OR RIC.MANUFACTURER IS NULL) \n");
            } else {
                sql.append(" AND (RIC.MANUFACTURER IS NULL) \n");
            }
            
            if (StringUtils.isNotEmpty(request.getCustomer())) {
                sql.append(" AND (RIC.CUSTOMER_NUMBER = :customer OR RIC.CUSTOMER_NUMBER IS NULL) \n");
            } else {
                sql.append(" AND (RIC.CUSTOMER_NUMBER IS NULL) \n");
            }
            
            if (StringUtils.isNotEmpty(customer)) {
                sql.append(" AND (RIC.CUSTOMER_NUMBER = :restrictCustomer ) \n");
            }
            
            if (StringUtils.isNotEmpty(request.getFirstarticle())) {
                sql.append(" AND RIC.FIRSTARTICLE = 'T' \n");
            }
            if (StringUtils.isNotEmpty(request.getLotByLot())) {
                sql.append(" AND RIC.LOT_BY_LOT = 'T' \n");
            }
            if (StringUtils.isNotEmpty(request.getPeriodicInsp())) {
                sql.append(" AND RIC.PERIODIC_INSP = 'T' \n");
            }
            if (StringUtils.isNotEmpty(request.getEngineering())) {
                sql.append(" AND RIC.ENGINEERING = 'T' \n");
            }
            if (StringUtils.isNotEmpty(request.getSourceInsp())) {
                sql.append(" AND RIC.SOURCE_INSP = 'T' \n");
            }
            if (!isNull(faiIncomplete)) {
                sql.append(" AND RIC.CRIT_CODE IN (:faiIncomplete) \n");
            }
            
            sql.append(" AND RIC.CRIT_CODE <> 'DFLT' \n");
            //If T, then only display certified, else display both certified and noncertified
            if (StringUtils.isNotEmpty(request.getAppliesToCertify()) && "T".equals(request.getAppliesToCertify())) {
                sql.append(" AND RIC.APPLIES_TO_CERTIFY = 'T' \n");
            }
            
//            if (("T").equals(reqCritApproval)) {
            sql.append(" AND CRIT_REV = ");
            sql.append("  (SELECT MAX (CRIT_REV)");
            sql.append("   FROM RI_CRITERIA b");
            sql.append("   WHERE b.CRIT_SN       = RIC.CRIT_SN");
            sql.append("     AND b.BUSINESS_UNIT = RIC.BUSINESS_UNIT");
            sql.append("     AND CRIT_STATUS     = 'A'");
            sql.append("  ) ");
            sql.append("  AND EXISTS ");
            sql.append("  (SELECT CRIT_SN ");
            sql.append("   FROM RI_CRITERIA c");
            sql.append("   WHERE c.CRIT_SN       = RIC.CRIT_SN");
            sql.append("     AND c.BUSINESS_UNIT = RIC.BUSINESS_UNIT");
            sql.append("     AND c.R_STATUS      = 'A' ");
            sql.append("  ) ");
//            }

            sql.append("ORDER BY DISPLAY_ORDER");
            logger.error("Joby SpecificCriteria Query Requestt 1057: " + request.toString());
            logger.error("Joby SpecificCriteria Query 1058: " + sql.toString());
            NativeQuery query = session.createNativeQuery(sql.toString());

            query.setParameterList("businessUnits", businessUnits);

            if (("F".equals(ignorePartRev)) && !StringHelper.isNullorEmpty(request.getPartRev())) {
                query.setParameter("partRevision", request.getPartRev());
            }
            if (!StringHelper.isNullorEmpty(request.getSupplier())) {
                query.setParameter("supplier", request.getSupplier());
            }
            if (!StringHelper.isNullorEmpty(request.getSiteCode())) {
                query.setParameter("siteCode", request.getSiteCode());
            }
            if (!StringHelper.isNullorEmpty(request.getPoNumber())) {
                query.setParameter("poNumber", request.getPoNumber());
            }
            if ( poLineObj != null && poLineObj >= 0L) {
                query.setParameter("poLine", poLineObj);
            }
            if (!StringHelper.isNullorEmpty(request.getPartNumber())) {
                query.setParameter("partNumber", request.getPartNumber());
            }
            if (StringUtils.isNotEmpty(request.getManufacturer())) {
                query.setParameter("mfg", request.getManufacturer());
            }
            if (StringUtils.isNotEmpty(request.getCustomer())) {
                query.setParameter("customer", request.getCustomer());
                logger.error("Joby SpecificCriteria Query restrictCustomer: " + customer);
            }

            if (StringUtils.isNotEmpty(customer)) {
                query.setParameter("restrictCustomer", customer);
            }
            if (!isNull(faiIncomplete)) {
                query.setParameterList("faiIncomplete", faiIncomplete);
            }


            List<Object[]> qryResponse = query.list();

            qryResponse.stream().map((item) -> new InspectionPlanDTO(item)).forEachOrdered((dto) -> {
                response.add(dto);
            });
//        }
        logger.error("Joby SpecificCriteria Query Response: " + response.toString());
        return response;
    }
    
    private StringBuilder getCommonCriteriaSelectSql(INSP_PLAN_CRIT_TYPE critType) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT DISTINCT COMM.CRIT_CODE, COMM.CRIT_DESC, ");
        sql.append(String.format(" '%s' as CRIT_TYPE, ", critType.getValue()));
        sql.append(" COMM.CRIT_REV, COMM.SKILL_LEVEL, COMM.PLAN_CODE, ");
        sql.append(" COMM.AQL, NULL AS SAMPLE_SIZE, COMM.MEASUREMENT_REQ, ");
        sql.append(" NULL AS MANUFACTURER, COMM.INST_MTSN, NULL AS RECEIVER_NUM, ");
        sql.append(" CRIT_CODE_ORDER, COMM.INSPECTION_LEVEL, COMM.DEFECT_LOCATION, ");
        sql.append(" COMM.CLASSIFICATION, COMM.CRIT_STATUS, NULL AS COMPONENT_PART_NUMBER, ");
        sql.append(" NULL AS PART_DESC, COMM.REFERENCE_LOCATION, COMM.WHO_MODIFIED, ");
        sql.append(" COMM.CRIT_DATE, COMM.BUSINESS_UNIT, COMM.ATTACHMENT_GRP, ");
        sql.append(" COMM.ATTACHMENT_GRP_TEMPLATE, COMM.ATTACHMENT_GRP_VIEWABLE, ");
        sql.append(" COMM.PRELOAD_QTY_TYPE, COMM.CRIT_SN, \n");
        sql.append(" COMM.SPEC_MIN, COMM.TARGET, COMM.SPEC_MAX, COMM.UNITS2, \n");
        sql.append(" COMM.MIN_DECIMAL_PRECISION, COMM.MEASUREMENT_TYPE, ");
        sql.append(" COMM.PERCENT_QTY, COMM.NUMBER_ROWS_PER_PIECE, COMM.TOLERANCE_TYPE, \n");
        sql.append(" COMM.FIRSTARTICLE, \n");
        sql.append(" COMM.MACHINE_CAPABLE, \n");
        sql.append(" COMM.MACHINE_DATA_RETRIEVAL_METHOD, \n");
        sql.append(" COMM.MACHINE_DATA_DEVICE_ID, \n"); //40
        sql.append(" COMM.MACHINE_DATA_TEST_NAME, \n");
        sql.append(" COMM.ACCOUNTABILITY, \n");
        sql.append(" COMM.GDT_PRIMARY, \n");
        sql.append(" COMM.GDT_DESCRIPTION, \n");
        sql.append(" COMM.NEGATIVE_TOLERANCE, \n");
        sql.append(" COMM.BILATERAL_TOLERANCE, \n");
        sql.append(" COMM.POSITIVE_TOLERANCE \n");
        return sql;
    }
    
    private StringBuilder getCommonCriteriaApprovalSql() {
        StringBuilder sql = new StringBuilder(256);
        sql.append(" AND CRIT_REV = ");
        sql.append("  (SELECT MAX (CRIT_REV)");
        sql.append("   FROM RI_COMM_CRIT_HIST b");
        sql.append("   WHERE b.CRIT_CODE       = COMM.CRIT_CODE");
        sql.append("     AND b.BUSINESS_UNIT = COMM.BUSINESS_UNIT");
        sql.append("     AND CRIT_STATUS     = 'A')");
        sql.append("  AND EXISTS ");
        sql.append("  (SELECT CRIT_SN ");
        sql.append("   FROM RI_COMM_CRIT c");
        sql.append("   WHERE c.CRIT_CODE     = COMM.CRIT_CODE");
        sql.append("     AND c.BUSINESS_UNIT = COMM.BUSINESS_UNIT) ");
        return sql;
    }
    
    private List<InspectionPlanDTO> getInspectionPlanCommonCriteriaFor(Session session, INSP_PLAN_CRIT_TYPE critType,   
            List<String> businessUnits, String reqCritApproval, InspectionPlanRequestDTO request, String clauseCode, List<String> faiIncomplete) { 

        if(isNull(reqCritApproval)) {}

        List<InspectionPlanDTO> response = new ArrayList<>();

        if (!isNull(faiIncomplete) && faiIncomplete.isEmpty()) {
            return response;
        }

        StringBuilder sql = new StringBuilder(512);

        String criteriaRelationTable = null;
        String criteriaFieldName = null;
        String criteriaObjectValue = null;
        switch (critType) {
            case COMMODITY:
                criteriaRelationTable = "RI_COMM_TO_CRIT";
                criteriaFieldName = "COMM_REF_NUM";
                criteriaObjectValue = request.getCommodity();
                break;
            case PART_GROUP:
                criteriaRelationTable = "RI_PGRP_TO_CRIT";
                criteriaFieldName = "PART_GROUP";
                criteriaObjectValue = request.getPartGroup();
                break;
            case CLAUSE_CODE:
                criteriaRelationTable = "RI_CLAUSE_TO_CRIT";
                criteriaFieldName = "CLAUSE_CODE";
                criteriaObjectValue = clauseCode;
                break;
            default:
                break;
        }
        
        sql.append(getCommonCriteriaSelectSql(critType));

//        if (("T").equals(reqCritApproval)) {
        sql.append("FROM RI_COMM_CRIT_HIST COMM ");
//        }
//        else {
//            sql.append("FROM RI_COMM_CRIT COMM ");
//        }
        sql.append(String.format("INNER JOIN %s CRT ON CRT.CRIT_CODE = COMM.CRIT_CODE AND CRT.BUSINESS_UNIT IN (:businessUnits) ", criteriaRelationTable));
        if(!StringHelper.isNullorEmpty(request.getWarehouse())){
            sql.append("AND (CRT.WAREHOUSE = :warehouse ");
            sql.append("OR CRT.WAREHOUSE IS NULL ");   //TODO - temporory code which needs to be fixed properly
            sql.append("OR CRT.WAREHOUSE = '') ");
        }
        sql.append("WHERE (COMM.BUSINESS_UNIT in (:businessUnits)) \n");
        sql.append(String.format(" AND (CRT.%s = :critObj) \n", criteriaFieldName));
        if (StringUtils.isNotEmpty(request.getFirstarticle())) {
            sql.append(" AND COMM.FIRSTARTICLE = 'T' \n");
        }
        if (StringUtils.isNotEmpty(request.getLotByLot())) {
            sql.append(" AND COMM.LOT_BY_LOT = 'T' \n");
        }
        if (StringUtils.isNotEmpty(request.getPeriodicInsp())) {
            sql.append(" AND COMM.PERIODIC_INSP = 'T' \n");
        }
        if (StringUtils.isNotEmpty(request.getEngineering())) {
            sql.append(" AND COMM.ENGINEERING = 'T' \n");
        }
        if (StringUtils.isNotEmpty(request.getSourceInsp())) {
            sql.append(" AND COMM.SOURCE_INSP = 'T' \n");
        }
        if (StringUtils.isNotEmpty(request.getAppliesToCertify()) && "T".equals(request.getAppliesToCertify())) {
            sql.append(" AND COMM.APPLIES_TO_CERTIFY = 'T' \n");
        }
//            else {
//                sql.append(" AND (COMM.APPLIES_TO_CERTIFY <> 'T' OR COMM.APPLIES_TO_CERTIFY IS NULL) \n");
//            }
//        }

        if (!isNull(faiIncomplete)) {
            sql.append(" AND COMM.CRIT_CODE IN (:faiIncomplete) \n");
        }


//        if (("T").equals(reqCritApproval)) {
        sql.append(getCommonCriteriaApprovalSql());
//

        sql.append("ORDER BY CRT.CRIT_CODE_ORDER");
        
        logger.debug(sql.toString());
        logger.error("Joby CommonCriteria Query Request 1238: " + request.toString());
        logger.error("Joby "+criteriaRelationTable+" Query 1239: "+sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("critObj", criteriaObjectValue);
        if(!StringHelper.isNullorEmpty(request.getWarehouse())){
            query.setParameter("warehouse", request.getWarehouse());
        }
        logger.error("Joby faiIncomplete: " + faiIncomplete);
        if(!isNull(faiIncomplete)) {
            query.setParameterList("faiIncomplete", faiIncomplete);
        }

        List<Object[]> qryResponse = query.list();

        qryResponse.stream().map((item) -> new InspectionPlanDTO(item)).forEachOrdered((dto) -> {
            response.add(dto);
        });

        logger.error("Joby Common Criteria Query Response: " + response.toString());

        return response;
    } 
        
    @Transactional
    public List<InspectionPlanDTO> getInspectionPlanForCommodityToCommonCriteria(List<String> businessUnits,  
            String reqCritApproval, InspectionPlanRequestDTO request, List<String> faiIncomplete) { 
        Session session = sessionFactory.getCurrentSession();
        return getInspectionPlanForCommodityToCommonCriteria(session, businessUnits, reqCritApproval, request, faiIncomplete);
    }
    
    public List<InspectionPlanDTO> getInspectionPlanForCommodityToCommonCriteria(Session session, List<String> businessUnits,  
            String reqCritApproval, InspectionPlanRequestDTO request, List<String> faiIncomplete) { 

        return getInspectionPlanCommonCriteriaFor(session, INSP_PLAN_CRIT_TYPE.COMMODITY, businessUnits, reqCritApproval, request, "", faiIncomplete);
    }
    
    @Transactional
    public List<InspectionPlanDTO> getInspectionPlanForPartGroupToCommonCriteria(List<String> businessUnits,  
            String reqCritApproval, InspectionPlanRequestDTO request, List<String> faiIncomplete) {
        Session session = sessionFactory.getCurrentSession();
        return getInspectionPlanForPartGroupToCommonCriteria(session, businessUnits, reqCritApproval, request, faiIncomplete);
    }
    
    public List<InspectionPlanDTO> getInspectionPlanForPartGroupToCommonCriteria(Session session, List<String> businessUnits,  
            String reqCritApproval, InspectionPlanRequestDTO request, List<String> faiIncomplete) { 
    
        return getInspectionPlanCommonCriteriaFor(session, INSP_PLAN_CRIT_TYPE.PART_GROUP, businessUnits, reqCritApproval, request, "", faiIncomplete);
    }
    
    @Transactional
    public List<InspectionPlanDTO> getInspectionPlanForClauseToCommonCriteria(List<String> businessUnits,  
            String reqCritApproval, InspectionPlanRequestDTO request, String clauseCode, List<String> faiIncomplete) {
        Session session = sessionFactory.getCurrentSession();
        return getInspectionPlanForClauseToCommonCriteria(session, businessUnits, reqCritApproval, request, clauseCode, faiIncomplete);
    }
    
    public List<InspectionPlanDTO> getInspectionPlanForClauseToCommonCriteria(Session session, List<String> businessUnits,  
            String reqCritApproval, InspectionPlanRequestDTO request, String clauseCode, List<String> faiIncomplete) { 
        
        return getInspectionPlanCommonCriteriaFor(session, INSP_PLAN_CRIT_TYPE.CLAUSE_CODE, businessUnits, reqCritApproval, request, clauseCode, faiIncomplete);
    }
    
    @Transactional
    public List<String> getClauseCodesWithHeader(List<String> businessUnits, String poNumber, long poLine, Long releaseNum) {
        Session session = sessionFactory.getCurrentSession();
        return getClauseCodesWithHeader(session, businessUnits, poNumber, poLine, releaseNum);
    }
    
    public List<String> getClauseCodesWithHeader(Session session, List<String> businessUnits, String poNumber, long poLine, Long releaseNum) {
        List<String> clauses = getHeaderClauseCodes(session, businessUnits, poNumber);
        clauses.addAll(getClauseCodes(session, businessUnits, poNumber, poLine, releaseNum));
        return clauses;
    }

    public List<String> getHeaderClauseCodes(Session session, List<String> businessUnits, String poNumber) {
        return getClauseCodes(session, businessUnits, poNumber, 0, null);

    }

    private List<String> getClauseCodes(Session session, List<String> businessUnits, String poNumber, long poLine, Long releaseNum) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT CLAUSE_CODE ");
        sql.append("FROM RI_PO_LINE_ITEM_CLAUSE ");
        sql.append("WHERE BUSINESS_UNIT IN (:businessUnits) ");
        sql.append(" AND PO_NUMBER = :poNumber ");
        sql.append(" AND PO_LINE = :poLine ");
        if (releaseNum != null) {
            sql.append(" AND RELEASE_NUM = :releaseNum ");
        }
        sql.append("ORDER BY CLAUSE_CODE ");
        logger.error("Joby ClauseCode Query 1325: " + sql.toString());
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("poNumber", poNumber);
        query.setParameter("poLine", poLine);
        if (releaseNum != null) {
            query.setParameter("releaseNum", releaseNum);
        }
        
        List<String> qryResponse = query.list();
        
        return qryResponse;
    }
    
    @Transactional
    public List<String> getPgrpClauseCodes(List<String> buList, String partGroup) {
        Session session = sessionFactory.getCurrentSession();
        return getPgrpClauseCodes(session, buList, partGroup);
    }
    
    public List<String> getPgrpClauseCodes(Session session, List<String> buList, String partGroup) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT CLAUSE_CODE ");
        sql.append("FROM G_PART_GROUP_TO_CLAUSE_REL ");
        sql.append("WHERE BUSINESS_UNIT IN (:buList) ");
        sql.append(" AND PART_GROUP = :partGroup ");
        sql.append("order by CLAUSE_CODE ");

        logger.error("Joby PartGroup ClauseCode Query 1354: " + sql.toString());
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", buList);
        query.setParameter("partGroup", partGroup);

        List<String> qryResponse = query.list();
        
        return qryResponse;
    }
    
    @Transactional
    public RiPoLineItem reprocessPoLineItem(PurchasingDetailUpdatePo request, String loginId) throws Exception {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        RiPoLineItem riPoLineItem = new RiPoLineItem();
        RiPoLineItemAudit riPoLineAudit = new RiPoLineItemAudit();

        try {
            riPoLineItem = getRiPoLineItemRecord(session, request.getBusinessUnit(), request.getPoLine(), request.getPoNumber(), request.getReleaseNumber(), request.getRevision());
            riPoLineItem.setWhoModified(loginId);
            Date currentDate = dateUtils.getCurrentUTCDate();
            riPoLineItem.setDateModified(currentDate);
            long poRevision = request.getRevision() + 1;
            riPoLineItem.setRevision(poRevision);
            riPoLineItem.setTranstat("R");

            session.update(riPoLineItem);

            BeanUtils.copyProperties(riPoLineItem, riPoLineAudit);

            session.save(riPoLineAudit);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return riPoLineItem;
    }

    @Transactional
    public List<PurchasingDetailReceipt> getPuchasingDetailReceiptsMbuCbuEnabled(String poNumber, long poLineNumber, List<String> businessUnits) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select RPD.RECEIVER_NUM, RPD.PROJECT, RPD.QUANTITY_ORDERED, RPD.QUANTITY_DELIVERED, ");
        sql.append("RPD.TRANSACTION_TYPE, RPD.HOST_MRP_TYPE, RPD.HOST_LAST_IMPORT_DATE, ");
        sql.append("RPD.HOST_ORGANIZATION, RPD.PO_DISTRIBUTION_ID, RPD.PROJECT_ID, ");
        sql.append("RPD.TASK_ID, RPD.QUANTITY_CANCELLED, RI.LOT_QTY, RI.INSP_STATUS, RI.DATE_REC , RI.PO_NUMBER, RI.LINE_NUMBER, ");
        sql.append("RPD.QTY_OPEN, RPD.QTY_ACCEPTED, RPD.QTY_REJECTED, RPD.QTY_SCRAP, RPD.QTY_MRB, RPD.QTY_DESTROYED ");
        sql.append("from RI_RECORD RI, RI_PO_DISTRIBUTIONS RPD ");
        sql.append("where RI.PO_NUMBER = :poNumber and RI.LINE_NUMBER = :poLine ");
        sql.append("and RI.BUSINESS_UNIT in :businessUnits and RPD.R_STATUS = 'A' ");
        sql.append("and RI.BUSINESS_UNIT = RPD.BUSINESS_UNIT and RI.RECEIVER_NUM = RPD.RECEIVER_NUM");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("poNumber", poNumber);
        query.setParameter("poLine", poLineNumber);
        query.setParameter("businessUnits", businessUnits);

        List<Object[]> qryResponse = query.list();

        List<PurchasingDetailReceipt> resultList = new ArrayList<>();

        for (Object[] item : qryResponse) {
            PurchasingDetailReceipt dto = new PurchasingDetailReceipt(item);
            resultList.add(dto);
        }

        return resultList;
    }
       
}
