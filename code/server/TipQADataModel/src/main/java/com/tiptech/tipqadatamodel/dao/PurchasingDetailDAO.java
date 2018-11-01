// LINT_TAG 72101472128FBC3B9A0B92A850BF4258942DE329567FE596D16F80F317028CBA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostPurchaseUpdates;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailClause;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailUpdatePo;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailReceipt;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailShipment;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemAudit;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiRoutingsTransTmp;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailAuditTrailDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseCreateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "PurchasingDetailDAO")
@Transactional
public class PurchasingDetailDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(PurchasingDetailDAO.class);
    
    public List<PurchasingDetailListResponseDTO> getPuchasingDetailList(PurchasingDetailListRequestDTO request, Boolean allowProprietary, List<String> businessUnitList) {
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
        if(!Objects.isNull(supplierSiteCodeMap) && !supplierSiteCodeMap.isEmpty()){
            Set<String> suppliers = supplierSiteCodeMap.keySet();
            
            if(suppliers.size() > 0){
                sql.append("and(");
            }
            int count = 0;
            for(String supplier : supplierSiteCodeMap.keySet()){
                StringBuilder siteCodes = new StringBuilder(2048);   
                List<String> siteCodesList = new ArrayList<>();
                siteCodesList.addAll(supplierSiteCodeMap.get(supplier));
                for (int i=0; i<siteCodesList.size(); i++){
                    if (i<siteCodesList.size()-1){
                        siteCodes.append("'").append(siteCodesList.get(i)).append("', ");
                    } else {
                        siteCodes.append("'").append(siteCodesList.get(i)).append("'");
                    }
                }
            
                if(count > 0){
                    sql.append(" OR ");
                }
                if(request.isManageSupplierBySiteCode()){
                    sql.append("(RI.SUPPLIER = '").append(supplier).append("' and RI.SITE_CODE IN (").append(siteCodes).append("))");
                }else{
                    sql.append("(RI.SUPPLIER = '").append(supplier).append("')");
                }
                count++;
            }
            if(suppliers.size() > 0){
                sql.append(") ");
            }
        } else{
            if (supList != null && supList.size() > 0) {
                if (supList.size() > 1) {
                    sql.append("and RI.SUPPLIER IN (:supplier) ");
                } 
                else if ((!StringHelper.isNullorEmpty(supList.get(0)))
                    && (supList.get(0).contains("%") || supList.get(0).contains("_"))) {
                        sql.append("and RI.SUPPLIER like :supplier ");
                    
                }
            } 
            if (!StringHelper.isNullorEmpty(request.getSiteCode())) {
                if (request.getSiteCode().contains("%") || request.getSiteCode().contains("_")) {
                    sql.append("and RI.SITE_CODE like :siteCode ");
                } else {
                    sql.append("and RI.SITE_CODE = :siteCode ");
                }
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
            sql.append("and RIS.SCHEDULE_DATE = :dateScheduled ");
        }

        if (request.getDateOriginallyPromised() != null) {
            sql.append("and RIS.DATE_ORG_PROMISED = :datePromised ");
        }

        if (request.getDateProcessed() != null) {
            sql.append("and RI.PROCESS_DATE = :dateProcessed ");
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
            sql.append("and RIS.DATE_MRP_NEEDED = :dateMrpNeeded ");
        }

        logger.debug(sql.toString());
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        
        if (Objects.isNull(supplierSiteCodeMap) || supplierSiteCodeMap.isEmpty()){
            if (supList != null && supList.size() > 0) {
                if (supList.size() > 1) {
                    query.setParameterList("supplier", supList);
                } else if ((!StringHelper.isNullorEmpty(supList.get(0)))
                    && (supList.get(0).contains("%") || supList.get(0).contains("_"))) {
                        query.setParameter("supplier", supList.get(0)); 
                }
            } 

            if (!StringHelper.isNullorEmpty(request.getSiteCode())) {
                query.setParameter("siteCode", request.getSiteCode());
            } 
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

        List<Object[]> qryResponse = query.list();

        List<PurchasingDetailListResponseDTO> resultList = new ArrayList<>();

        for (Object[] item : qryResponse) {
            PurchasingDetailListResponseDTO dto = new PurchasingDetailListResponseDTO(item);
            resultList.add(dto);
        }

        return resultList;
    }

    public List<PurchasingDetailReceipt> getPuchasingDetailReceipts(String poNumber, long poLineNumber, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select RPD.RECEIVER_NUM, RPD.PROJECT, RPD.QUANTITY_ORDERED, RPD.QUANTITY_DELIVERED, ");
        sql.append("RPD.TRANSACTION_TYPE, RPD.HOST_MRP_TYPE, RPD.HOST_LAST_IMPORT_DATE, ");
        sql.append("RPD.HOST_ORGANIZATION, RPD.PO_DISTRIBUTION_ID, RPD.PROJECT_ID, ");
        sql.append("RPD.TASK_ID, RPD.QUANTITY_CANCELLED, RI.LOT_QTY, RI.INSP_STATUS, RI.DATE_REC ");
        sql.append("from RI_RECORD RI, RI_PO_DISTRIBUTIONS RPD ");
        sql.append("where RI.PO_NUMBER = :poNumber and RI.LINE_NUMBER = :poLine ");
        sql.append("and RI.BUSINESS_UNIT = :businessUnit and RPD.R_STATUS = 'A' ");
        sql.append("and RI.BUSINESS_UNIT = RPD.BUSINESS_UNIT and RI.RECEIVER_NUM = RPD.RECEIVER_NUM");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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

    public List<PurchasingDetailClause> getPuchasingDetailClause(String poNumber, long poLineNumber, List<String> businessUnits, Long releaseNum) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select RC.BUSINESS_UNIT, RC.CLAUSE_CODE, RC.ORIG_BUSINESS_UNIT, ");
        sql.append("GC.CLAUSE_DESC, GC.CLAUSE_MTSN, GC.ATTACHMENT_GRP, RC.RI_PO_LINE_ITEM_CLAUSE_PK, RC.SHIPMENT_NUM ");
        sql.append("from RI_PO_LINE_ITEM_CLAUSE RC, G_CLAUSE_CODE GC ");
        sql.append("where RC.CLAUSE_CODE = GC.CLAUSE_CODE and GC.BUSINESS_UNIT IN :businessUnits ");
        sql.append("and RC.PO_NUMBER = :poNumber and RC.PO_LINE = :poLine and RC.RELEASE_NUM = :releaseNum ");
        sql.append("and RC.BUSINESS_UNIT IN :businessUnits ");
        sql.append("order by RC.CLAUSE_CODE");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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

    public List<PurchasingDetailShipment> getPuchasingDetailShipment(String poNumber, long poLineNumber,
            long releaseNumber, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select SHIPMENT_NUM, SHIPMENT_QTY, SCHEDULE_DATE, ");
        sql.append("DATE_MRP_NEEDED, DATE_ORG_PROMISED, BUSINESS_UNIT ");
        sql.append("from RI_PO_LINE_SHIPMENT ");
        sql.append("where PO_NUMBER = :poNumber and PO_LINE = :poLine and RELEASE_NUM = :releaseNum ");
        sql.append("and BUSINESS_UNIT = :businessUnit ");
        sql.append("order by SHIPMENT_NUM");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("poNumber", poNumber);
        query.setParameter("poLine", poLineNumber);
        query.setParameter("releaseNum", releaseNumber);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> qryResponse = query.list();

        List<PurchasingDetailShipment> resultList = new ArrayList<>();

        for (Object[] item : qryResponse) {
            PurchasingDetailShipment dto = new PurchasingDetailShipment(item);
            resultList.add(dto);
        }

        return resultList;
    }

    public List<PurchasingDetailClauseListResponseDTO> getClauseCodes(List<String> businessUnits) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select CLAUSE_CODE, CLAUSE_DESC, CLAUSE_MTSN, ATTACHMENT_GRP, BUSINESS_UNIT, G_CLAUSE_CODE_PK ");
        sql.append("from G_CLAUSE_CODE ");
        sql.append("where BUSINESS_UNIT IN :businessUnits ");
        sql.append("and R_STATUS = 'A' ");
        sql.append("order by CLAUSE_CODE");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        SQLQuery query = session.createSQLQuery(sql.toString());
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

            RiPoLineItemClause newClause = new RiPoLineItemClause();

            newClause.setBusinessUnit(businessUnit);
            newClause.setPoNumber(poNum);
            newClause.setPoLine(poLine);
            newClause.setClauseCode(clause);
            newClause.setOrigBusinessUnit(origBU);
            newClause.setShipmentNum(shipmentNumber);

            session.save(newClause);

            StringBuilder sql = new StringBuilder(2048);
            sql.append("select RC.BUSINESS_UNIT, RC.CLAUSE_CODE, RC.ORIG_BUSINESS_UNIT, ");
            sql.append("GC.CLAUSE_DESC, GC.CLAUSE_MTSN, GC.ATTACHMENT_GRP, RC.RI_PO_LINE_ITEM_CLAUSE_PK ");
            sql.append("from RI_PO_LINE_ITEM_CLAUSE RC, G_CLAUSE_CODE GC ");
            sql.append("where RC.CLAUSE_CODE = :CLAUSE ");
            sql.append("and RC.CLAUSE_CODE = GC.CLAUSE_CODE and GC.BUSINESS_UNIT IN (:businessUnit, :mbu) ");
            sql.append("and RC.PO_NUMBER = :poNumber and RC.PO_LINE = :poLine ");
            sql.append("and RC.BUSINESS_UNIT IN (:businessUnit, :mbu) ");
            sql.append("order by RC.CLAUSE_CODE");
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("poNumber", poNum);
            query.setParameter("poLine", poLine);
            query.setParameter("CLAUSE", clause);
            query.setParameter("mbu", origBU);

            List<Object[]> dtos = query.list();
            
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

    public boolean deleteClause(long riPoLineItemClausePk) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("DELETE FROM RI_PO_LINE_ITEM_CLAUSE WHERE RI_PO_LINE_ITEM_CLAUSE_PK = :PK");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("PK", riPoLineItemClausePk);
        query.executeUpdate();

        return true;
    }

    public boolean checkForExistingReceivers(String poNumber, long poLine, long releaseNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiRecord.class);
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("lineNumber", poLine));
        cr.add(Restrictions.eq("releaseNum", releaseNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<RiRecord> riRecords = cr.list();
        return riRecords.size() > 0;
    }

    public RiPoLineItem updatePoLineRecord(PurchasingDetailUpdatePo request, String loginId, String newRouteCode,
            String newInspRequired, String rStatus, String planningStatus, boolean updateInspRequired, boolean updateRouteCode, boolean updateRStatus, boolean updatePlanningStatus, long mtsn) throws Exception {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        RiPoLineItem riPoLineItem = new RiPoLineItem();
        RiPoLineItemAudit riPoLineAudit = new RiPoLineItemAudit();

        try {
            riPoLineItem = getRiPoLineItemRecord(request.getBusinessUnit(), request.getPoLine(), request.getPoNumber(), request.getReleaseNumber(), request.getRevision());
            riPoLineItem.setWhoModified(loginId);
            Date currentDate = dateUtils.getCurrentDBDate();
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

    public long checkPurchasingOutbound(String poNumber, long poLine, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostPurchaseUpdates.class);
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("poLine", poLine));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<GHostPurchaseUpdates> poOutboundRecords = cr.list();
        if (poOutboundRecords.size() > 0){
            return poOutboundRecords.get(0).getGHostPurchaseUpdatesPk();
        } else {
            return 0L;
        }          
    }
    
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

    public boolean checkRoutingOutbound(String poNumber, long poLine, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiRoutingsTransTmp.class);
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("poLine", poLine));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<RiRoutingsTransTmp> routingRecords = cr.list();
        return routingRecords.size() > 0;
    }

    public RiPoLineItem getRiPoLineItemRecord(String businessUnit, long poLine, String poNumber, long releaseNumber, long poRevision) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoLineItem.class);
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("poLine", poLine));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("releaseNum", releaseNumber));
        if (poRevision > 0) {
            cr.add(Restrictions.eq("revision", poRevision));
        }    
        RiPoLineItem poLineItem = (RiPoLineItem) cr.uniqueResult();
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

    public List<PurchasingDetailAuditTrailDTO> getPoAuditTrail(PurchasingDetailRequestDTO request) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoLineItemAudit.class);
        cr.add(Restrictions.eq("poNumber", request.getPoNumber()));
        cr.add(Restrictions.eq("releaseNum", request.getReleaseNumber()));
        cr.add(Restrictions.eq("poLine", request.getPoLine()));
        cr.add(Restrictions.eq("businessUnit", request.getBusinessUnit()));

        List<RiPoLineItemAudit> qryResponse = cr.list();

        List<PurchasingDetailAuditTrailDTO> resultList = new ArrayList<>();

        qryResponse.stream().map((item) -> new PurchasingDetailAuditTrailDTO(item)).forEachOrdered((dto) -> {
            resultList.add(dto);
        });

        return resultList;
    }
    
}
