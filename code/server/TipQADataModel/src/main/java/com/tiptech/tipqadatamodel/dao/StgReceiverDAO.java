// LINT_TAG C36EE63075EEDB38A4AD23780484B77C42B0931B2CB93A5B013A407E5737C17D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDeliver;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.StgBase;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgReceiverDates;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.CriteriaUpdate;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;

@Repository(value = "StgReceiverDAO")
@Transactional
public class StgReceiverDAO {
    final static Logger logger = LogManager.getLogger(StgReceiver.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;


    public Boolean saveReceiver(StgReceiver stgReceiver, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException{
        Boolean response = false;
        Transaction tx = null;
        logger.info("Before Session");
        Session session = sessionFactory.openSession();
        logger.info("After Session");
        try {
            logger.info("Before Validate Reciever");
            validateReceiver(stgReceiver, logId, agentInfo, logs);
             logger.info("After Validate Reciever");
            if(stgReceiver.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    logger.info("Before save: NewRecord" + stgReceiver.toString());
                    session.save(stgReceiver);
                    logger.info("After save: NewRecord" + stgReceiver.toString());
                }
                else{
                    logger.info("Before update" + stgReceiver.toString());
                    session.update(stgReceiver);
                    logger.info("After update" + stgReceiver.toString());
                }

                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Receiver: " + stgReceiver.getReceiverNum() ,logs);
            }
            response = true;
        } catch (Exception e) {
            stgReceiver.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Receiver: " + stgReceiver.getReceiverNum() + "; Exception: " + e.getMessage(),logs);
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return  response;
    }

    public List<StgReceiver> getReceiverList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgReceiver.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgReceiver> response = (List<StgReceiver>) cr.list();
        return response;
    }

    public List<GHostTrans> getGHostTransList(String hostOrderNumber, String businessUnit, String hostOrganization, String moduleType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTrans.class);
        cr.add(Restrictions.eq("hostOrderNumber", hostOrderNumber));
        cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("moduleCode",moduleType));
        return (List<GHostTrans>) cr.uniqueResult();
    }

    public List<GHostTransDisp> getGHostTransDispList(String hostOrderNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTransDisp.class);
        cr.add(Restrictions.eq("hostOrderNumber", hostOrderNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        return (List<GHostTransDisp>) cr.uniqueResult();
    }

    public List<GHostTransDeliver> getHostTransDeliverList(String transId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTransDeliver.class);
        cr.add(Restrictions.eq("GHostTransId", transId));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        return (List<GHostTransDeliver>) cr.uniqueResult();
    }

    private void validateReceiver(StgReceiver receiver, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO>logs) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentDBDate();
        receiver.setReceiverNum(receiver.validate("RECEIVER_NUM", receiver.getReceiverNum(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setBusinessUnit(receiver.validate("BUSINESS_UNIT", receiver.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setPartNumber(receiver.validate("PART_NUMBER", receiver.getPartNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setPartRevision(receiver.validate("PART_REVISION", receiver.getPartRevision(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setSupplier(receiver.validate("SUPPLIER", receiver.getSupplier(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setManufacturer(receiver.validate("MANUFACTURER", receiver.getManufacturer(), 25, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setProject(receiver.validate("PROJECT", receiver.getProject(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setPoNumber(receiver.validate("PO_NUMBER", receiver.getPoNumber(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setCommRefNum(receiver.validate("COMM_REF_NUM", receiver.getCommRefNum(), 81, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setHostOrderNumber(receiver.validate("HOST_ORDER_NUMBER", receiver.getHostOrderNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setInspRequired(receiver.validate("INSP_REQUIRED", receiver.getInspRequired(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setFactoryCode(receiver.validate("FACTORY_CODE", receiver.getFactoryCode(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setLocation(receiver.validate("LOCATION", receiver.getLocation(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setrStatus(receiver.validate("R_STATUS", receiver.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setWarehouse(receiver.validate("WAREHOUSE", receiver.getWarehouse(), 8, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setPartBuyer(receiver.validate("PART_BUYER", receiver.getPartBuyer(), 12, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setSiteCode(receiver.validate("SITE_CODE", receiver.getSiteCode(), 15, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setUnitOfMeasure(receiver.validate("UNIT_OF_MEASURE", receiver.getUnitOfMeasure(), 4, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setInspPriority(receiver.validate("INSP_PRIORITY", receiver.getInspPriority(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setMfgPartNumber(receiver.validate("MFG_PART_NUMBER", receiver.getMfgPartNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setSupplierPartNumber(receiver.validate("SUPPLIER_PART_NUMBER", receiver.getSupplierPartNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setCustomerNumber(receiver.validate("CUSTOMER_NUMBER", receiver.getCustomerNumber(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setAttachmentOnlyUpdate(receiver.validate("ATTACHMENT_ONLY_UPDATE", receiver.getAttachmentOnlyUpdate(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setReceiptNum(receiver.validate("RECEIPT_NUM", receiver.getReceiptNum(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setInspOrigin(receiver.validate("INSP_ORIGIN", receiver.getInspOrigin(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setTransactionType(receiver.validate("TRANSACTION_TYPE", receiver.getTransactionType(), 12, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setParentTransactionId(receiver.validate("PARENT_TRANSACTION_ID", receiver.getParentTransactionId(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setLotNumber(receiver.validate("LOT_NUMBER", receiver.getLotNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setTransType(receiver.validate("TRANS_TYPE", receiver.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setHostMrpType(receiver.validate("HOST_MRP_TYPE", receiver.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setHostOrganization(receiver.validate("HOST_ORGANIZATION", receiver.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setWorkOrder(receiver.validate("WORK_ORDER", receiver.getWorkOrder(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        receiver.setStepOrderDesc(receiver.validate("STEP_ORDER_DESC", receiver.getStepOrderDesc(), 60, false, logId, agentInfo, agentLog, currentTime, logs));
    }
    
    public Boolean updateOrSaveObject(Object object) {
        Boolean isSuccess = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            session.saveOrUpdate(object);
            tx.commit();
            isSuccess = true;
        }catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public RiRecord getCombineRecord(StgReceiver stgReceiver, boolean prefixReceiver) {
        String receiptNumQueryParam = stgReceiver.getReceiptNum() + "-%";
        if(prefixReceiver) {
            receiptNumQueryParam = stgReceiver.getWarehouse()+"-"+receiptNumQueryParam;
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiRecord.class);
        cr.add(Restrictions.like("receiverNum", receiptNumQueryParam));
        if(StringHelper.isNullorEmpty(stgReceiver.getPoNumber())) {
            cr.add(Restrictions.isNull("poNumber"));
        } else{
            cr.add(Restrictions.eq("poNumber", stgReceiver.getPoNumber()));
        }
        if(stgReceiver.getLineNumber() == null) {
            cr.add(Restrictions.isNull("lineNumber"));
        } else{
            cr.add(Restrictions.eq("lineNumber", stgReceiver.getLineNumber()));
        }
        cr.add(Restrictions.eq("inspOrigin","R"));
        cr.add(Restrictions.eq("businessUnit", stgReceiver.getBusinessUnit()));
        cr.add(Restrictions.eq("inspStatus","W"));
        cr.add(Restrictions.eq("RStatus","A"));
        cr.add(Restrictions.eq("hostOrganization", stgReceiver.getHostOrganization()));
        if(StringHelper.isNullorEmpty(stgReceiver.getPartNumber())) {
            cr.add(Restrictions.isNull("partNumber"));
        } else{
            cr.add(Restrictions.eq("partNumber", stgReceiver.getPartNumber()));
        }
        if(StringHelper.isNullorEmpty(stgReceiver.getPartRevision())) {
            cr.add(Restrictions.isNull("partRevision"));
        } else{
            cr.add(Restrictions.eq("partRevision", stgReceiver.getPartRevision()));
        }
        if(StringHelper.isNullorEmpty(stgReceiver.getLocation())) {
            cr.add(Restrictions.isNull("location"));
        } else{
            cr.add(Restrictions.eq("location", stgReceiver.getLocation()));
        }
        if(StringHelper.isNullorEmpty(stgReceiver.getLotNumber())) {
            cr.add(Restrictions.isNull("lotNumber"));
        } else {
            cr.add(Restrictions.eq("lotNumber", stgReceiver.getLotNumber()));
        }
        List<RiRecord> queryResult = cr.list();
        if(queryResult == null || queryResult.isEmpty()) {
            return null;
        }
        return  queryResult.get(0);
    }

    public BigDecimal getTotalLotFromReceiverDates(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<BigDecimal> criteria = builder.createQuery(BigDecimal.class);
        Root<StgReceiverDates> root = criteria.from(StgReceiverDates.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"),businessUnit));
        predicates.add(builder.equal(root.get("receiverNum"), receiverNum));
        predicates.add(builder.equal(root.get("rStatus"), "A"));
        criteria.select(builder.sum(root.<BigDecimal> get("lotQty"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        BigDecimal totalLot = session.createQuery(criteria).getSingleResult();
        if(totalLot == null) {
            totalLot = BigDecimal.ZERO;
        }
        return totalLot;
    }

    public void updateReceiverDateError(String receiverNum, String errorMessage, String businessUnit) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        StgBase base = new StgBase();
        CriteriaBuilder criteriaBuilder = session.getCriteriaBuilder();
        CriteriaUpdate criteria = criteriaBuilder.createCriteriaUpdate(StgReceiverDates.class);
        Root root = criteria.from(StgReceiverDates.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(criteriaBuilder.equal(root.get("businessUnit"),businessUnit));
        predicates.add(criteriaBuilder.equal(root.get("receiverNum"), receiverNum));
        predicates.add(criteriaBuilder.equal(root.get("rStatus"), "A"));
        criteria.set(root.get("rStatus"), "E").set(root.get("errorMsgClob"), base.stringToClob(errorMessage))
                .set(root.get("errorCode"), 2)
                .where(criteriaBuilder.and(predicates.toArray(new Predicate[predicates.size()])));
        session.createQuery(criteria).executeUpdate();
    }

    public List<StgReceiverDates> getStgReceiverDates(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgReceiverDates.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        cr.addOrder(Order.asc("stgReceiverDatesId"));
        List<StgReceiverDates> response = (List<StgReceiverDates>) cr.list();
        return response;
    }

    public void deleteExistingReceiverDatesRecord(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("DELETE FROM SR_RECEIVER ");
        sql.append(" WHERE RECEIVER_NUM = :receiverNum ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("receiverNum", receiverNum);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }

    public Boolean saveReceiverDates(StgReceiverDates stgReceiverDates, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo,
                                     List<AgentLogDTO> logs) throws IOException, SQLException{
        Boolean response = false;
        Transaction tx = null;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            validateReceiverDates(stgReceiverDates, logId, agentInfo, logs);
            if(stgReceiverDates.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgReceiverDates);
                }
                else{
                    session.update(stgReceiverDates);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved ReceiverDates: " + stgReceiverDates.getReceiverNum() ,logs);
            }
            response = true;
        } catch (Exception e) {
            stgReceiverDates.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Receiver: " + stgReceiverDates.getReceiverNum() + "; Exception: " + e.getMessage(),logs);
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return  response;
    }

    public void validateReceiverDates(StgReceiverDates receiverDates, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO>logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentDBDate();
        receiverDates.setReceiverNum(receiverDates.validate("RECEIVER_NUM", receiverDates.getReceiverNum(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        receiverDates.setBusinessUnit(receiverDates.validate("BUSINESS_UNIT", receiverDates.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        receiverDates.setrStatus(receiverDates.validate("R_STATUS", receiverDates.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
    }

}
