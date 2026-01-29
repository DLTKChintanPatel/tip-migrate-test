// LINT_TAG D3E440C88148ADCDFC0A65992525E135E3AEBD057C02079E35DEE1FE3E69B511
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.RiTransactHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import org.apache.commons.lang3.StringUtils;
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
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "RiTransactDAO")
public class RiTransactDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(RiTransactDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UtilDAO utilDAO;

    @Transactional
    public RiTransact getRiTransactByReceiverAndSerialNum(String businessUnit, String receiverNum, String serialNumber) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "beginningSn", serialNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        RiTransact riTransact = querySingle(session, RiTransact.class, conditions);
        return riTransact;
    }

    @Transactional
    public List<RiTransact> getRiTransactByReceiver(String businessUnit, String receiverNum) {
        Session session = sessionFactory.getCurrentSession();
        return getRiTransactByReceiver(businessUnit, receiverNum, session);
    }

    @Transactional
    public List<RiTransact> getRiTransactByReceiver(String businessUnit, String receiverNum, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<RiTransact> riTransactList = queryList(RiTransact.class, conditions, session);
        return riTransactList;
    }

    public static void sortRiTransactForDeltek(List<RiTransact> transactList) {
        transactList.sort((RiTransact a, RiTransact b) -> a.getRiTransactPk() < b.getRiTransactPk() ? -1: 1);
    }
    
    public RiTransact getRiTransactByTransactSn(Session session, String busUnit, long transSn) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("riTransactSn"), transSn));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<RiTransact> list = session.createQuery(criteria).getResultList();
        
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
    
    public List<RiTransact> getRiTransactByValues(Session session, String busUnit, String receiverNum, String sn, String dateCode, String heatCode, String lotCode, String traceCode, long ncsn) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);

        final List<Predicate> predicates = new ArrayList<>(8);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("receiverNum"), receiverNum));
        if(StringUtils.isNotEmpty(sn)) {
            predicates.add(builder.equal(root.get("beginningSn"), sn));
        }
        if(StringUtils.isNotEmpty(dateCode)) {
            predicates.add(builder.equal(root.get("dateCode"), dateCode));
        }
        if(StringUtils.isNotEmpty(heatCode)) {
            predicates.add(builder.equal(root.get("heatCode"), heatCode));
        }
        if(StringUtils.isNotEmpty(lotCode)) {
            predicates.add(builder.equal(root.get("lotCode"), lotCode));
        }
        if(StringUtils.isNotEmpty(traceCode)) {
            predicates.add(builder.equal(root.get("traceCode"), traceCode));
        }
        if(ncsn > 0) {
            predicates.add(builder.equal(root.get("riNcsn"), ncsn));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<RiTransact> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    public List<RiTransact> getRiTransactByValues(String busUnit, String receiverNum, String lotCode) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);

        final List<Predicate> predicates = new ArrayList<>(8);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("receiverNum"), receiverNum));
        predicates.add(builder.equal(root.get("lotCode"), lotCode));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<RiTransact> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    @Transactional
    public List<RiTransact> getRiTransactRec(Session session, String busUnit, String lotCode, String receiverNum, String inventoryItemNumber) {
       StringBuilder sb = new StringBuilder(1048);
        sb.append("Select RI_TRANSACT.* from RI_TRANSACT WHERE RI_TRANSACT.BUSINESS_UNIT = :busUnit \n"
                + " AND RI_TRANSACT.R_STATUS = 'A' \n"
                + " AND RI_TRANSACT.LOT_CODE = :lotCode \n"
                + " AND RI_TRANSACT.RECEIVER_NUM = :receiverNum \n");
        if(isNullorEmpty(inventoryItemNumber)) {
            sb.append( " AND (RI_TRANSACT.INVENTORY_ITEM_NUMBER IS NULL \n");
            sb.append( " OR RI_TRANSACT.INVENTORY_ITEM_NUMBER = '') \n");
        } else {
            sb.append( " AND RI_TRANSACT.INVENTORY_ITEM_NUMBER = :inventoryItemNumber \n");
        }



        // Session session = sessionFactory.openSession();
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(RiTransact.class);
        query.setParameter("busUnit", busUnit);
        query.setParameter("lotCode", lotCode);
        query.setParameter("receiverNum", receiverNum);
        if(!isNullorEmpty(inventoryItemNumber)) {
            query.setParameter("inventoryItemNumber", inventoryItemNumber);
        }
        return query.list();
    }

    @Transactional
    public List<RiTransact> getRiTransactRec(Session session, String busUnit, String lotCode, String receiverNum) {
        StringBuilder sb = new StringBuilder(1048);
        sb.append("Select RI_TRANSACT.* from RI_TRANSACT WHERE RI_TRANSACT.BUSINESS_UNIT = :busUnit \n"
                + " AND RI_TRANSACT.R_STATUS = 'A' \n"
                + " AND RI_TRANSACT.LOT_CODE = :lotCode \n"
                + " AND RI_TRANSACT.RECEIVER_NUM = :receiverNum \n"
                + " ORDER BY RI_TRANSACT.RI_TRANSACT_SN \n");

        // Session session = sessionFactory.openSession();
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(RiTransact.class);
        query.setParameter("busUnit", busUnit);
        query.setParameter("lotCode", lotCode);
        query.setParameter("receiverNum", receiverNum);

        return query.list();
    }

    @Transactional
    public boolean isRIHasDestroyedSerialNumber(String businessUnit, String serialNumber, String partNumber, String snUniqueOrSnPn) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "beginningSn", serialNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "action", "D"));
        if("P".equals(snUniqueOrSnPn)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<RiTransact> riTransactList = queryList(RiTransact.class, conditions, session);
        return (riTransactList.size() > 0);
    }

    @Transactional
    public boolean isRIHasScrappedSerialNumber(String businessUnit, String serialNumber, String partNumber, String snUniqueOrSnPn) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "beginningSn", serialNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "action", "S"));
        if("P".equals(snUniqueOrSnPn)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<RiTransact> riTransactList = queryList(RiTransact.class, conditions, session);
        return (riTransactList.size() > 0);
    }

    @Transactional
    public boolean isRIHasReturnedAndAcceptedSerialNumber(String businessUnit, String serialNumber, String partNumber, String snUniqueOrSnPn) {
        StringBuilder sb = new StringBuilder(1048);
        sb.append("Select RI_TRANSACT.* from RI_TRANSACT WHERE RI_TRANSACT.BUSINESS_UNIT = :businessUnit \n"
                + " AND RI_TRANSACT.R_STATUS = 'A' \n"
                + " AND RI_TRANSACT.BEGINNING_SN = :serialNumber \n"
                + " AND RI_TRANSACT_SN IN \n"
                + " (SELECT MAX(RI_TRANSACT_SN) \n"
                + " FROM RI_TRANSACT\n"
                + " WHERE RI_TRANSACT.BUSINESS_UNIT = :businessUnit \n"
                + " AND RI_TRANSACT.R_STATUS = 'A' \n"
                + " AND RI_TRANSACT.BEGINNING_SN = :serialNumber) \n");

        // Session session = sessionFactory.openSession();
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(RiTransact.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serialNumber", serialNumber);

        RiTransact result = (RiTransact)query.uniqueResult();
        if(isNull(result)) {
            return true; // if we do not find anything, means serial number is valid
        } else {
            if(result.getAction().equals("A")) {
                return true;
            } else {
                return false;
            }
        }
    }

    public RiTransact getRiTransact(Session session, long riTransactPk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);
        criteria.select(root).where(builder.equal(root.get("riTransactPk"), riTransactPk));
        List<RiTransact> tlist = session.createQuery(criteria).getResultList();
        if(tlist.isEmpty()) {
            return null;
        }
        return tlist.get(0);
    }


    public RiTransact getLastRiTransact(Session session, List<String> buList, String partNumber, String serialNum, boolean allPartFilter) {
        StringBuilder sb = new StringBuilder(256);
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append("SELECT \n");
        }else{
            sb.append("SELECT TOP 1 \n");
        }
        sb.append(" RI_TRANS.* \n");
        sb.append("FROM RI_TRANSACT RI_TRANS\n");
        if(allPartFilter) {
            sb.append(getPartNumberInnerJoinSQL("RI_TRANS.PART_NUMBER"));
        }
        sb.append("WHERE RI_TRANS.BUSINESS_UNIT IN ( :buList ) \n");
        sb.append("AND RI_TRANS.BEGINNING_SN = :serialNum \n");
        sb.append("AND RI_TRANS.R_STATUS = 'A' \n");
         if(!allPartFilter) {
            sb.append(" AND RI_TRANS.PART_NUMBER = :partNumber \n");
        }
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append(" AND ROWNUM = 1 \n");
        }
        sb.append("ORDER BY RI_TRANS.DATE_TRANSACT DESC \n");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(RiTransact.class);

        query.setParameterList("buList", buList);
//        query.setParameterList("partList", partList);
        query.setParameter("serialNum", serialNum);
        if(!allPartFilter) {
            query.setParameter( "partNumber", partNumber );
        }

        List<RiTransact> qlist = query.list();
        RiTransact response = null;
        if(qlist != null && qlist.size() > 0) {
            // most recent record
            response = qlist.get(0);
        }
        return response;
    }

    @Transactional
    public List<RiTransact> getRiTransactList(List<String> businessUnitList, String serialNumber, String partNumber) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "beginningSn", serialNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<RiTransact> riTransactList = queryList(RiTransact.class, conditions, session);
        return riTransactList;
    }
    
    public List<RiTransactDTO> getRiTransactList(String businessUnit, String receiverNum) {
        Session session = sessionFactory.getCurrentSession();
        return getRiTransactList(session, businessUnit, receiverNum);
    }
    
    public List<RiTransactDTO> getRiTransactList(Session session, String businessUnit, String receiverNum) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT RI_TRANSACT.ACTION, \n");
        sql.append("RI_TRANSACT.ARD_NUMBER, \n");
        sql.append("RI_TRANSACT.BEGINNING_SN, \n");
        sql.append("RI_TRANSACT.BUSINESS_UNIT, \n");
        sql.append("RI_TRANSACT.CONCATENATED_UID, \n");
        sql.append("RI_TRANSACT.DATE_CODE, \n");
        sql.append("RI_TRANSACT.DATE_CONFIRMED, \n");
        sql.append("RI_TRANSACT.DATE_TRANSACT, \n");
        sql.append("RI_TRANSACT.ENDING_SN, \n");
        sql.append("RI_TRANSACT.HEAT_CODE, \n");
        sql.append("RI_TRANSACT.HOST_ORDER_NUMBER, \n");
        sql.append("RI_TRANSACT.HOST_SERIAL_LOT_SUB_KEY, \n");
        sql.append("RI_TRANSACT.HOST_TRANS_QTY, \n");
        sql.append("RI_TRANSACT.LOT_CODE, \n");
        sql.append("RI_TRANSACT.MANUFACTURER, \n");
        sql.append("RI_TRANSACT.MOD_LINK_TRANSACT_SN, \n");
        sql.append("RI_TRANSACT.PART_NUMBER, \n");
        sql.append("RI_TRANSACT.QTY_SN, \n");
        sql.append("RI_TRANSACT.RAW_UID, \n");
        sql.append("RI_TRANSACT.RECEIVER_NUM, \n");
        sql.append("RI_TRANSACT.REVISION, \n");
        sql.append("RI_TRANSACT.RI_NCSN, \n");
        sql.append("RI_TRANSACT.RI_TRANSACT_PK, \n");
        sql.append("RI_TRANSACT.RI_TRANSACT_SN, \n");
        sql.append("RI_TRANSACT.R_STATUS, \n");
        sql.append("RI_TRANSACT.SHELF_LIFE_EXPIRE, \n");
        sql.append("RI_TRANSACT.SITE_CODE, \n");
        sql.append("RI_TRANSACT.STORED_UID, \n");
        sql.append("RI_TRANSACT.SUPPLIER_SN, \n");
        sql.append("RI_TRANSACT.SYSTEM_LOT, \n");
        sql.append("RI_TRANSACT.TRACE_CODE, \n");
        sql.append("RI_TRANSACT.UID_CONFIRMED, \n");
        sql.append("RI_TRANSACT.USED_IN_RECEIPT, \n");
        sql.append("RI_TRANSACT.WHO_CONFIRMED, \n");
        sql.append("RI_TRANSACT.WHO_RESP, \n");
        sql.append("RI_TRANSACT.INVENTORY_ITEM_NUMBER \n");
        sql.append("FROM RI_TRANSACT \n");
        sql.append("WHERE RI_TRANSACT.BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND RI_TRANSACT.RECEIVER_NUM = :receiverNum ");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", businessUnit);
        query.setParameter("receiverNum", receiverNum);
        
        List<Object[]> queryResponse = query.list();
        List<RiTransactDTO> resList = new ArrayList<>();
        
        for(Object[] item : queryResponse) {
            RiTransactDTO dto = new RiTransactDTO();
            int idx = 0;
            dto.setAction((String) item[idx++]);
            dto.setArdNumber((String) item[idx++]);
            dto.setBeginningSn((String) item[idx++]);
            dto.setBusinessUnit((String) item[idx++]);
            dto.setConcatenatedUid((String) item[idx++]);
            dto.setDateCode((String) item[idx++]);
            dto.setDateConfirmed(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setDateTransact(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setEndingSn((String) item[idx++]);
            dto.setHeatCode((String) item[idx++]);
            dto.setHostOrderNumber((String) item[idx++]);
            dto.setHostSerialLotSubKey(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setHostTransQty(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setLotCode((String) item[idx++]);
            dto.setManufacturer((String) item[idx++]);
            dto.setModLinkTransactSn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setPartNumber((String) item[idx++]);
            dto.setQtySn(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setRawUid((String) item[idx++]);
            dto.setReceiverNum((String) item[idx++]);
            dto.setRevision(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setRiNcsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setRiTransactPk(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setRiTransactSn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setRStatus((String) item[idx++]);
            dto.setShelfLifeExpire(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setSiteCode((String) item[idx++]);
            dto.setStoredUid((String) item[idx++]);
            dto.setSupplierSn((String) item[idx++]);
            dto.setSystemLot((String) item[idx++]);
            dto.setTraceCode((String) item[idx++]);
            dto.setUidConfirmed((String) item[idx++]);
            dto.setUsedInReceipt((String) item[idx++]);
            dto.setWhoConfirmed((String) item[idx++]);
            dto.setWhoResp((String) item[idx++]);
            dto.setInventoryItemNumber((String) item[idx++]);
            
            resList.add(dto);
        }
        
        return resList;
    }

    @Transactional
    public RiTransact saveRiTransact(RiTransact riTransact) {
        Session session = sessionFactory.getCurrentSession();
        return saveRiTransact(session, riTransact);
    }
    
//    @Transactional
//    public RiTransact saveRiTransactRec(RiTransact riTransact) {
//        Session session = sessionFactory.getCurrentSession();
//        return saveRiTransactRec(session, riTransact);
//    }
    
    @Transactional
    public RiTransact saveRiTransactRec(RiTransact riTransact) throws IllegalAccessException, InvocationTargetException {
        boolean isNew = false;
        if(riTransact.getRiTransactSn() == 0) {
            isNew = true;
            // get ritransactSn
            ZNextId zNext = getNext("RI_TRANSACT", riTransact.getBusinessUnit(), "RI_TRANSACT_SN");
            riTransact.setRiTransactSn(zNext.getNextId());
            riTransact.setRevision(1L);
        } else {
            long rev = riTransact.getRevision();
            rev++;
            riTransact.setRevision(rev);
        }
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            if(isNew) {
                session.save(riTransact);
            } else {
                session.update(riTransact);
            }

            RiTransactHist hist = new RiTransactHist();
            PropertyHelper.copyProperties(riTransact, hist, PropertyHelper.getNullPropertyNames(riTransact));
            session.save(hist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return riTransact;
    }

    public RiTransact saveRiTransact(Session session, RiTransact riTransact) {
        boolean isNew = false;
        if(riTransact.getRiTransactSn() == 0) {
            isNew = true;
            // get ritransactSn
            ZNextId zNext = getNext("RI_TRANSACT", riTransact.getBusinessUnit(), "RI_TRANSACT_SN");
            riTransact.setRiTransactSn(zNext.getNextId());
            riTransact.setRevision(1L);
        } else {
            // For updates, fetch the current revision from the database to avoid duplicate history records
            // when the same object is saved multiple times (e.g., during initiation getRiCriteriaList called twice)
            RiTransact existingTransact = getRiTransactByTransactSn(session, riTransact.getBusinessUnit(), riTransact.getRiTransactSn());
            if (existingTransact != null) {
                // Use the revision from the database, not from the object passed in
                long rev = existingTransact.getRevision();
                rev++;
                riTransact.setRevision(rev);
            } else {
                // Fallback: if not found in database, use the revision from the object
                long rev = riTransact.getRevision();
                rev++;
                riTransact.setRevision(rev);
            }
        }
        riTransact.setDateTransact(utilDAO.getCurrentUTCDate());
        session.flush();
        session.clear();
        if(isNew) {
            session.save(riTransact);
        } else {
            session.update(riTransact);
        }

        RiTransactHist hist = new RiTransactHist();
        PropertyHelper.copyProperties(riTransact, hist, PropertyHelper.getNullPropertyNames(riTransact));
        session.save(hist);

        return riTransact;
    }

    public int deleteRiRecordTransacts(Session session, String receiverNum, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_TRANSACT \n");
        sql.append("WHERE RECEIVER_NUM = :rn \n");
        sql.append("AND BUSINESS_UNIT = :bu \n");
        sql.append("AND INVENTORY_ITEM_NUMBER IS NULL ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("rn", receiverNum);
        query.setParameter("bu", businessUnit);

        int cnt = query.executeUpdate();

        return cnt;
    }

    public int deleteRiRecordTransactHists(Session session, String receiverNum, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_TRANSACT_HIST \n");
        sql.append("WHERE RECEIVER_NUM = :rn \n");
        sql.append("AND BUSINESS_UNIT = :bu \n");
        sql.append("AND INVENTORY_ITEM_NUMBER IS NULL ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("rn", receiverNum);
        query.setParameter("bu", businessUnit);

        int cnt = query.executeUpdate();

        return cnt;
    }
    @Transactional
    public void updateHistForTransactExt(String inventoryItemNumber, long riTransactPk){
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            StringBuilder sql = new StringBuilder(500);
            sql.append("UPDATE RI_TRANSACT_HIST SET INVENTORY_ITEM_NUMBER = :INVENTORY_ITEM_NUMBER\n" +
                        "where RI_TRANSACT_HIST_PK =(select max(RI_TRANSACT_HIST_PK) from RI_TRANSACT_HIST where RI_TRANSACT_PK = :RI_TRANSACT_PK)");
            NativeQuery query = session.createNativeQuery(sql.toString());

            query.setParameter("INVENTORY_ITEM_NUMBER",inventoryItemNumber);
            query.setParameter("RI_TRANSACT_PK", riTransactPk);
            query.executeUpdate();
            tx.commit();
        } catch( Exception e){
            tx.rollback();
            throw e;
        }
	return;
    }
    
    @Transactional
    public List<RiTransact> countCompletedRiRecordForSerialNumber(Session session, List<String> buList, String partNumber, String serialNum, String siteCode, String supplierSn, boolean allPartFilter) {
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT rt.* \n");
        sb.append("FROM RI_TRANSACT rt \n");
        sb.append("JOIN RI_RECORD rr \n");
        sb.append("ON (rt.RECEIVER_NUM = rr.RECEIVER_NUM AND rt.BUSINESS_UNIT = rr.BUSINESS_UNIT) \n");
        if(allPartFilter) {
            sb.append(getPartNumberInnerJoinSQL("rt.PART_NUMBER"));
        }
        sb.append("WHERE rt.BEGINNING_SN = :serialNum \n");
        if(!allPartFilter) {
            sb.append("AND rt.PART_NUMBER = :partNumber \n");
        }
        sb.append("AND rt.BUSINESS_UNIT IN ( :buList ) \n");
        sb.append("AND rt.ACTION = 'A' \n");
        if(!isNullorEmpty(siteCode)) {
            sb.append("AND rt.SITE_CODE = :siteCode \n");
        } else {
            sb.append("AND (rt.SITE_CODE IS NULL OR rt.SITE_CODE = '') \n");
        }
        if(!isNullorEmpty(supplierSn)) {
            sb.append("AND rt.SUPPLIER_SN = :supplierSn \n");
        } else {
            sb.append("AND (rt.SUPPLIER_SN IS NULL OR rt.SUPPLIER_SN = '') \n");
        }
        sb.append("AND rr.INSP_STATUS = 'C' ");

        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("serialNum", serialNum);
        if(!allPartFilter) {
            query.setParameter( "partNumber", partNumber );
        }
        query.setParameterList("buList", buList);
        if(!isNullorEmpty(siteCode)){
            query.setParameter("siteCode", siteCode);
        }
        if(!isNullorEmpty(supplierSn)) {
            query.setParameter("supplierSn", supplierSn);
        }

        List<RiTransact> resultList = query.list();

        return resultList;
    }
    
  
    
    
}
