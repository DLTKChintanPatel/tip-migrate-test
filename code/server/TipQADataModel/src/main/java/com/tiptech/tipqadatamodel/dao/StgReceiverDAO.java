// LINT_TAG 991EF90543CE992083C564CCCC1A0F835311CE1F1A22AB962431EA7EC1F99D0C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDeliver;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.List;

@Repository(value = "StgReceiverDAO")
@Transactional
public class StgReceiverDAO {
    final static Logger logger = LogManager.getLogger(StgReceiver.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;


    @Transactional
    public Boolean saveReceiver(StgReceiver stgReceiver, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateReceiver(stgReceiver, logId, agentInfo);
            if(stgReceiver.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(stgReceiver);
                }
                else{
                    session.update(stgReceiver);
                }

                tx.commit();
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(),
                        "Saved Receiver: " + stgReceiver.getReceiverNum()));
            }
            response = true;
        } catch (Exception e) {
            stgReceiver.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved Receiver: " + stgReceiver.getReceiverNum() + "; Exception: " + e.getMessage()));
            if (tx != null) {
                tx.rollback();
            }
            session.close();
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

    private void validateReceiver(StgReceiver receiver, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        receiver.setReceiverNum(receiver.validate("RECEIVER_NUM", receiver.getReceiverNum(), 50, true, logId, agentInfo, agentLog));
        receiver.setBusinessUnit(receiver.validate("BUSINESS_UNIT", receiver.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        receiver.setPartNumber(receiver.validate("PART_NUMBER", receiver.getPartNumber(), 50, false, logId, agentInfo, agentLog));
        receiver.setPartRevision(receiver.validate("PART_REVISION", receiver.getPartRevision(), 10, false, logId, agentInfo, agentLog));
        receiver.setSupplier(receiver.validate("SUPPLIER", receiver.getSupplier(), 30, false, logId, agentInfo, agentLog));
        receiver.setManufacturer(receiver.validate("MANUFACTURER", receiver.getManufacturer(), 25, false, logId, agentInfo, agentLog));
        receiver.setProject(receiver.validate("PROJECT", receiver.getProject(), 50, false, logId, agentInfo, agentLog));
        receiver.setPoNumber(receiver.validate("PO_NUMBER", receiver.getPoNumber(), 20, false, logId, agentInfo, agentLog));
        receiver.setCommRefNum(receiver.validate("COMM_REF_NUM", receiver.getCommRefNum(), 81, false, logId, agentInfo, agentLog));
        receiver.setHostOrderNumber(receiver.validate("HOST_ORDER_NUMBER", receiver.getHostOrderNumber(), 50, false, logId, agentInfo, agentLog));
        receiver.setInspRequired(receiver.validate("INSP_REQUIRED", receiver.getInspRequired(), 1, false, logId, agentInfo, agentLog));
        receiver.setFactoryCode(receiver.validate("FACTORY_CODE", receiver.getFactoryCode(), 10, false, logId, agentInfo, agentLog));
        receiver.setLocation(receiver.validate("LOCATION", receiver.getLocation(), 20, false, logId, agentInfo, agentLog));
        receiver.setrStatus(receiver.validate("R_STATUS", receiver.getrStatus(), 1, true, logId, agentInfo, agentLog));
        receiver.setWarehouse(receiver.validate("WAREHOUSE", receiver.getWarehouse(), 8, false, logId, agentInfo, agentLog));
        receiver.setPartBuyer(receiver.validate("PART_BUYER", receiver.getPartBuyer(), 12, false, logId, agentInfo, agentLog));
        receiver.setSiteCode(receiver.validate("SITE_CODE", receiver.getSiteCode(), 15, false, logId, agentInfo, agentLog));
        receiver.setUnitOfMeasure(receiver.validate("UNIT_OF_MEASURE", receiver.getUnitOfMeasure(), 4, false, logId, agentInfo, agentLog));
        receiver.setInspPriority(receiver.validate("INSP_PRIORITY", receiver.getInspPriority(), 1, false, logId, agentInfo, agentLog));
        receiver.setMfgPartNumber(receiver.validate("MFG_PART_NUMBER", receiver.getMfgPartNumber(), 50, false, logId, agentInfo, agentLog));
        receiver.setSupplierPartNumber(receiver.validate("SUPPLIER_PART_NUMBER", receiver.getSupplierPartNumber(), 50, false, logId, agentInfo, agentLog));
        receiver.setCustomerNumber(receiver.validate("CUSTOMER_NUMBER", receiver.getCustomerNumber(), 30, false, logId, agentInfo, agentLog));
        receiver.setAttachmentOnlyUpdate(receiver.validate("ATTACHMENT_ONLY_UPDATE", receiver.getAttachmentOnlyUpdate(), 1, true, logId, agentInfo, agentLog));
        receiver.setReceiptNum(receiver.validate("RECEIPT_NUM", receiver.getReceiptNum(), 20, false, logId, agentInfo, agentLog));
        receiver.setInspOrigin(receiver.validate("INSP_ORIGIN", receiver.getInspOrigin(), 1, false, logId, agentInfo, agentLog));
        receiver.setTransactionType(receiver.validate("TRANSACTION_TYPE", receiver.getTransactionType(), 12, false, logId, agentInfo, agentLog));
        receiver.setParentTransactionId(receiver.validate("PARENT_TRANSACTION_ID", receiver.getParentTransactionId(), 50, false, logId, agentInfo, agentLog));
        receiver.setLotNumber(receiver.validate("LOT_NUMBER", receiver.getLotNumber(), 50, false, logId, agentInfo, agentLog));
        receiver.setTransType(receiver.validate("TRANS_TYPE", receiver.getTransType(), 1, true, logId, agentInfo, agentLog));
        receiver.setHostMrpType(receiver.validate("HOST_MRP_TYPE", receiver.getHostMrpType(), 20, true, logId, agentInfo, agentLog));
        receiver.setHostOrganization(receiver.validate("HOST_ORGANIZATION", receiver.getHostOrganization(), 10, false, logId, agentInfo, agentLog));
        receiver.setWorkOrder(receiver.validate("WORK_ORDER", receiver.getWorkOrder(), 50, false, logId, agentInfo, agentLog));
        receiver.setStepOrderDesc(receiver.validate("STEP_ORDER_DESC", receiver.getStepOrderDesc(), 60, false, logId, agentInfo, agentLog));
    }
}
