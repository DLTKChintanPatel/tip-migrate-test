// LINT_TAG 8DAD7D4AB563970ACC466B42886A12D564D81FEF2A754FFCB60E4978541E3D12
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartDataDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPoValidationDTO;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import com.tiptech.tipqadatamodel.dto.TCMInventoryRecordDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.commons.lang.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

/**
 *
 * @author rafiul
 */
@Repository(value = "TcmInventoryDAO")
public class TcmInventoryDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public List<TCMInventoryRecordDTO> queryTcmInventoryList(List<String> buList, QueryOptionsDTO qOptions, String businessUnit, String rStatus) throws Exception {
        List<SelectDTO> selects = qOptions.getSelects();
        StringBuilder sql = new StringBuilder(6144);
        
        sql.append("SELECT TCM_INVENTORY.INVENTORY_ITEM_NUMBER, \n");
        sql.append("	TCM_INVENTORY.LOT_CODE, \n");
        sql.append("	TCM_INVENTORY.CONTAINER, \n");
        sql.append("	TCM_INVENTORY.INVENTORY_STATUS, \n");
        sql.append("	TCM_INVENTORY.ASSET_NUMBER, \n");
        sql.append("	TCM_INVENTORY.PO_NUMBER, \n");
        sql.append("	TCM_INVENTORY.DATE_OF_INVENTORY, \n");
        sql.append("	TCM_INVENTORY.RECEIVED_BY, \n");
        sql.append("	TCM_INVENTORY.REQUALIFICATION_LIMIT, \n");
        sql.append("	TCM_INVENTORY.REQUALIFICATION_PERFORMED, \n");
        sql.append("	TCM_INVENTORY.COMMENT_MTSN, \n");
        sql.append("	TCM_INVENTORY.REVISION, \n");
        sql.append("	TCM_INVENTORY.REVISED_BY, \n");
        sql.append("	TCM_INVENTORY.DATE_REVISED, \n");
        sql.append("	TCM_INVENTORY.RECEIVER_DISPOSITION, \n");
        sql.append("	TCM_INVENTORY.CERTIFICATE_NUMBER, \n");
        sql.append("	TCM_INVENTORY.PRE_RELEASE_NUMBER, \n");
        sql.append("	TCM_INVENTORY.R_STATUS, \n");
        sql.append("	TCM_INVENTORY.BUSINESS_UNIT, \n");
        sql.append("	G_ITEM_MASTER.PART_NUMBER, \n");
        sql.append("	G_ITEM_MASTER.PART_BUYER, \n");
        sql.append("	COALESCE(G_ITEM_MASTER.PART_DESC,G_ITEM_MASTER.PART_DESC2) as PART_DESC, \n");
        sql.append("	G_ITEM_MASTER.PART_PLANNER, \n");
        sql.append("    TCM_INVENTORY.INSPECTED_BY, \n");
        sql.append("    TCM_INVENTORY.RECEIVER_NUMBER, \n");
        sql.append("    RI_PO_LINE_ITEM.SUPPLIER, \n");
        sql.append("    RI_PO_LINE_ITEM.SITE_CODE, \n");
        sql.append("    RI_PO_LINE_ITEM.RELEASE_NUM, \n");
        sql.append("    RI_PO_LINE_ITEM.PO_LINE, \n");
        sql.append("    G_ITEM_MASTER.SHELF_LIFE, \n");
        sql.append("    TCM_INVENTORY.TCM_INVENTORY_PK, \n");
        sql.append("    G_VENDOR.V_NAME, \n");
        sql.append("    TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, \n");
        sql.append("    G_ITEM_MASTER.MSDS_NUMBER \n");
        
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");
        
        sql.append("FROM TCM_INVENTORY \n");
        sql.append("LEFT JOIN RI_PO_LINE_ITEM ON TCM_INVENTORY.PO_NUMBER = RI_PO_LINE_ITEM.PO_NUMBER AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = RI_PO_LINE_ITEM.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN G_VENDOR ON G_VENDOR.V_NUMBER = RI_PO_LINE_ITEM.SUPPLIER AND G_VENDOR.BUSINESS_UNIT IN ( :buList ) \n");
        
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }
        
        sql.append("WHERE TCM_INVENTORY.R_STATUS = :rStatus \n");
        sql.append("  AND TCM_INVENTORY.BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND G_ITEM_MASTER.R_STATUS = 'A' \n");
        sql.append("  AND RI_PO_LINE_ITEM.R_STATUS = 'A' \n");
        sql.append("  AND G_VENDOR.R_STATUS = 'A' \n");
        
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("busUnit", businessUnit);
        query.setParameter("rStatus", rStatus);
        query.setParameterList("buList", buList);
        
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        
        List<Object[]> queryResponse = query.list();
        
        List<TCMInventoryRecordDTO> results = new ArrayList<>();
        
        for(Object item[] : queryResponse) {
            TCMInventoryRecordDTO inventory = new TCMInventoryRecordDTO();
            inventory.setInventoryItemNumber((String) item[0]);
            inventory.setLotCode((String) item[1]);
            inventory.setContainer(item[2] != null ? ((BigDecimal) item[2]).longValue() : null);
            inventory.setInventoryStatus((String) item[3]);
            inventory.setAssetNumber((String) item[4]);
            inventory.setPoNumber((String) item[5]);
            inventory.setDateOfInventory((item[6] != null) ? (Date)item[6] : null);
            inventory.setReceivedBy((String) item[7]);
            inventory.setRequalificationLimit(item[8] != null ? ((BigDecimal) item[8]).longValue() : null);
            inventory.setRequalificationPerformed(item[9] != null ? ((BigDecimal) item[9]).longValue() : null);
            if(item[10] != null) {
                inventory.setCommentMtsn(((BigDecimal) item[10]).longValue());
            }
            inventory.setRevision(item[11] != null ? ((BigDecimal) item[11]).longValue() : null);
            inventory.setRevisedBy((String) item[12]);
            inventory.setDateRevised((item[13] != null) ? (Date)item[13] : null);
            inventory.setReceiverDisposition((String) item[14]);
            inventory.setCertificateNumber((String) item[15]);
            inventory.setPreReleaseNumber((String) item[16]);
            inventory.setrStatus((String) item[17]);
            inventory.setBusinessUnit((String) item[18]);
            inventory.setPartNumber((String) item[19]);
            inventory.setPartBuyer((String) item[20]);
            inventory.setPartDesc((String) item[21]);
            inventory.setPartPlanner((String) item[22]);
            inventory.setInspectedBy((String) item[23]);
            inventory.setReceiverNumber((String) item[24]);
            inventory.setSupplier((String) item[25]);
            inventory.setSiteCode((String) item[26]);
            if(item[27] != null) {
                inventory.setReleaseNum(((BigDecimal) item[27]).longValue());
            }
            if(item[28] != null) {
                inventory.setPoLine(((BigDecimal) item[28]).longValue());
            }
            if(item[29] != null) {
                inventory.setShelfLife(((BigDecimal) item[29]).longValue());
            }
            inventory.setTcmInventoryPk(item[30] != null ? ((BigDecimal) item[30]).longValue() : null);
            inventory.setSupplierName((String) item[31]);
            inventory.setShelfLifeExpirationDate((item[32] != null) ? (Date)item[32] : null);
            inventory.setMsdsNumber((String) item[33]);
            results.add(inventory);
        }
        
        return results;
    }
    
    @Transactional
    public TcmInventory getTCMInventory(List<String> businessUnitList, String inventoryItemNumber, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(TcmInventory.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rStatus)) {
            cr.add(Restrictions.in("rStatus", "A","I"));
        }
        cr.add(Restrictions.eq("inventoryItemNumber", inventoryItemNumber));
        TcmInventory inventory = (TcmInventory) cr.uniqueResult();
        if(isNull(inventory)){
            return null;
        }
        return inventory;
    }
    
    @Transactional
    public TcmInventory getTCMInventoryRecord(List<String> businessUnitList, String inventoryItemNumber, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        if (StringUtils.isNotEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        }
        TcmInventory inventory = (TcmInventory) querySingle(TcmInventory.class, conditions);
        return inventory;
    }

    @Transactional
    public boolean saveOrUpdateInventory(TcmInventory inventory, boolean isNew) throws Throwable{
        Transaction tx = null;
        try(Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.persist(inventory);
            } else {
                session.update(inventory);
            }
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            throw (e);
        }
        return true;
    }
    
    @Transactional
    public long getNextContainerVal() {
        StringBuilder sql = new StringBuilder(200);
        sql.append("select MAX(CONTAINER) from TCM_INVENTORY");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        long response = -1;
        try{
            List<Object[]> queryList = query.list();
            Object resObject = queryList.get(0);
            BigDecimal res = (BigDecimal) resObject;
            response = res.longValue();
        } catch (Exception e) {
            throw e;
        }
        return response;
    }

    @Transactional
    public BaseDTO deleteOrReactivateInventory(long tcmInventoryPk) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TcmInventory> criteria = builder.createQuery(TcmInventory.class);
        Root<TcmInventory> root = criteria.from(TcmInventory.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("tcmInventoryPk"), tcmInventoryPk));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<TcmInventory> recordList = session.createQuery(criteria).getResultList();

        if (!isNull(recordList) && !recordList.isEmpty()) {
            TcmInventory record = recordList.get(0);
            if ("A".equals(record.getrStatus())) {
                record.setrStatus("I");
            } else {
                record.setrStatus("A");
            }
            session.update(record);
        } else {
            response.setMessage("TCM_INVENTORY_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @Transactional
    public boolean validatePoData(TCMInventoryPoValidationDTO req) {
        StringBuilder sql = new StringBuilder(6144);
        
        sql.append("SELECT * FROM RI_PO_LINE_ITEM \n");
        sql.append("WHERE PO_LINE = :poLine \n");
        sql.append("AND RELEASE_NUM = :releaseNum \n");
        sql.append("AND PO_NUMBER = :poNumber");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("poLine", req.getPoLine());
        query.setParameter("releaseNum", req.getReleaseNum());
        query.setParameter("poNumber", req.getPoNumber());
        
        List<Object[]> queryResponse = query.list();
        
        if(queryResponse.isEmpty()) {
            return false;
        }
        return true;
    }

    @Transactional
    public TCMInventoryPartResponseDTO getAdditionalPartData(TCMInventoryPartDataDTO req, List<String> buList) {
        StringBuilder sql = new StringBuilder(6144);
        
        sql.append("SELECT \n");
        sql.append("	COALESCE(G_ITEM_MASTER.PART_DESC, \n");
        sql.append("	G_ITEM_MASTER.PART_DESC2) AS PART_DESC, \n");
        sql.append("	G_ITEM_MASTER.PART_BUYER, \n");
        sql.append("	G_ITEM_MASTER.PART_PLANNER, \n");
        sql.append("	G_ITEM_MASTER.SHELF_LIFE, \n");
        sql.append("	G_ITEM_MASTER.MSDS_NUMBER, \n");
        sql.append("	G_VENDOR.V_NAME \n");
        sql.append("FROM \n");
        sql.append("	G_ITEM_MASTER \n");
        sql.append("LEFT JOIN G_VENDOR ON \n");
        sql.append("	1 = 1 \n");
        sql.append("WHERE \n");
        sql.append("	G_ITEM_MASTER.PART_NUMBER = :partNumber \n");
        sql.append("	AND G_VENDOR.V_NUMBER = :supplier \n");
        sql.append("	AND G_VENDOR.R_STATUS = 'A' \n");
        sql.append("	AND G_ITEM_MASTER.R_STATUS = 'A' \n");
        sql.append("	AND G_VENDOR.BUSINESS_UNIT IN (:buList) \n");
        sql.append("	AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("partNumber", req.getPartNumber());
        query.setParameter("supplier", req.getSupplier());
        query.setParameter("buList", buList);
        
        List<Object[]> queryResponse = query.list();
        
        TCMInventoryPartResponseDTO result = new TCMInventoryPartResponseDTO();
        
        Object item[] = queryResponse.get(0);
        
        result.setPartDesc((String) item[0]);
        result.setPartBuyer((String) item[1]);
        result.setPartPlanner((String) item[2]);
        if(item[3] != null) {
            result.setShelfLife(((BigDecimal) item[3]).longValue());
        };
        result.setMsdsNumber((String) item[4]);
        result.setSupplierName((String) item[5]);
        
        return result;
    }
}
