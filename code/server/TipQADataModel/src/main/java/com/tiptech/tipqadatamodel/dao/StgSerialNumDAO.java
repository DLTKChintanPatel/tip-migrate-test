// LINT_TAG 3A0AFCD3E725FB33F66314A6DEDE3EC118BEBB2703DCE4BA777FE1D1D59FEE29
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.hibernate.Transaction;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StgSerialNumDAO")
@Transactional
public class StgSerialNumDAO {
    final static Logger logger = LogManager.getLogger(StgSerialNum.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public Boolean saveSerialNum(StgSerialNum serialNum, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateSerialNum(serialNum,logId,agentInfo,logs);
            if (serialNum.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(serialNum);
                } else {
                    session.update(serialNum);
                }

                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Serial Num: Receiver Num " + serialNum.getReceiverNum(),logs);
            }
            response = true;
        } catch (Exception e) {
            serialNum.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Serial Num: Receiver Num " + serialNum.getReceiverNum() + "; Exception: " + e.getMessage(),logs);
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public List<StgSerialNum> getSerialNumList(String receiverNum ,String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgSerialNum.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        return (List<StgSerialNum>) cr.list();
    }

    public RiSerial getRiSerial(String receiverNum, String serialNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiSerial.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        if(serialNum != null) {
            cr.add(Restrictions.eq("riSerialSn", serialNum));
        }
        return( RiSerial) cr.uniqueResult();
    }

    public RiTransact getRiTranscat(StgSerialNum stgSerialNum, StgReceiver stgReceiver) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("receiverNum", stgSerialNum.getReceiverNum()));
        cr.add(Restrictions.eq("businessUnit", stgSerialNum.getBusinessUnit()));
        if(!Objects.isNull(stgSerialNum.getLotCode())) {
            cr.add(Restrictions.eq("lotCode", stgSerialNum.getLotCode()));
        }
        if(!Objects.isNull(stgSerialNum.getSystemLot())) {
            cr.add(Restrictions.eq("systemLot", stgSerialNum.getSystemLot()));
        }
        if(!Objects.isNull(stgSerialNum.getHeatCode())) {
            cr.add(Restrictions.eq("heatCode", stgSerialNum.getHeatCode()));
        }
        if(!Objects.isNull(stgSerialNum.getDateCode())) {
            cr.add(Restrictions.eq("dateCode", stgSerialNum.getDateCode()));
        }
        if(!Objects.isNull(stgSerialNum.getSerialNumber())) {
            cr.add(Restrictions.eq("beginningSn", stgSerialNum.getSerialNumber()));
        }
        if(!Objects.isNull(stgReceiver.getLotNumber()) && !Objects.isNull(stgSerialNum.getLotCode())) {
            cr.add(Restrictions.eq("hostOrderNumber", stgSerialNum.getHostOrderNumber()));
        }
        return  (RiTransact) cr.uniqueResult();
    }

    private void validateSerialNum(StgSerialNum serialNum, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs ) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentDBDate();
        serialNum.setReceiverNum(serialNum.validate("RECEIVER_NUM", serialNum.getReceiverNum(), 50, true, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setBusinessUnit(serialNum.validate("BUSINESS_UNIT", serialNum.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setSerialNumber(serialNum.validate("SERIAL_NUMBER", serialNum.getSerialNumber(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setrStatus(serialNum.validate("R_STATUS", serialNum.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setDateCode(serialNum.validate("DATE_CODE", serialNum.getDateCode(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setLotCode(serialNum.validate("LOT_CODE", serialNum.getLotCode(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setTransType(serialNum.validate("TRANS_TYPE", serialNum.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setHeatCode(serialNum.validate("HEAT_CODE", serialNum.getHeatCode(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setSystemLot(serialNum.validate("SYSTEM_LOT", serialNum.getSystemLot(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setManufacturer(serialNum.validate("MANUFACTURER", serialNum.getManufacturer(), 25, false, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setHostMrpType(serialNum.validate("HOST_MRP_TYPE", serialNum.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setHostOrganization(serialNum.validate("HOST_ORGANIZATION", serialNum.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setAction(serialNum.validate("ACTION", serialNum.getAction(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
        serialNum.setHostOrderNumber(serialNum.validate("HOST_ORDER_NUMBER", serialNum.getHostOrderNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
    }
}
