// LINT_TAG D853209DAAD596CFE26F26EAA57E7C1CAB533FD72A10C8BD938B4F5064CE99FE
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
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
import java.util.Objects;

@Repository(value = "StgSerialNumDAO")
@Transactional
public class StgSerialNumDAO {
    final static Logger logger = LogManager.getLogger(StgSerialNum.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Transactional
    public Boolean saveSerialNum(StgSerialNum serialNum, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws IOException, SQLException {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validateSerialNum(serialNum,logId,agentInfo);
            if (serialNum.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(serialNum);
                } else {
                    session.update(serialNum);
                }

                tx.commit();
                logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG.getValue(),
                        "Saved Serial Num: " + serialNum.getSerialNumber()));
            }
            response = true;
        } catch (Exception e) {
            serialNum.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved Serial Num: " + serialNum.getSerialNumber() + "; Exception: " + e.getMessage()));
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

    public RiSerial getRiSerial(String receiverNum, String businessUnit, String serialNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiSerial.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        cr.add(Restrictions.eq("riSerialSn", serialNum));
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

    private void validateSerialNum(StgSerialNum serialNum, long logId, AgentInfoDTO agentInfo ) throws IOException, SQLException {
        serialNum.setReceiverNum(serialNum.validate("RECEIVER_NUM", serialNum.getReceiverNum(), 50, true, logId, agentInfo, agentLog));
        serialNum.setBusinessUnit(serialNum.validate("BUSINESS_UNIT", serialNum.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        serialNum.setSerialNumber(serialNum.validate("SERIAL_NUMBER", serialNum.getSerialNumber(), 40, false, logId, agentInfo, agentLog));
        serialNum.setrStatus(serialNum.validate("R_STATUS", serialNum.getrStatus(), 1, true, logId, agentInfo, agentLog));
        serialNum.setDateCode(serialNum.validate("DATE_CODE", serialNum.getDateCode(), 20, false, logId, agentInfo, agentLog));
        serialNum.setLotCode(serialNum.validate("LOT_CODE", serialNum.getLotCode(), 50, false, logId, agentInfo, agentLog));
        serialNum.setTransType(serialNum.validate("TRANS_TYPE", serialNum.getTransType(), 1, false, logId, agentInfo, agentLog));
        serialNum.setHeatCode(serialNum.validate("HEAT_CODE", serialNum.getHeatCode(), 20, false, logId, agentInfo, agentLog));
        serialNum.setSystemLot(serialNum.validate("SYSTEM_LOT", serialNum.getSystemLot(), 30, false, logId, agentInfo, agentLog));
        serialNum.setManufacturer(serialNum.validate("MANUFACTURER", serialNum.getManufacturer(), 25, false, logId, agentInfo, agentLog));
        serialNum.setHostMrpType(serialNum.validate("HOST_MRP_TYPE", serialNum.getHostMrpType(), 20, true, logId, agentInfo, agentLog));
        serialNum.setHostOrganization(serialNum.validate("HOST_ORGANIZATION", serialNum.getHostOrganization(), 10, false, logId, agentInfo, agentLog));
        serialNum.setAction(serialNum.validate("ACTION", serialNum.getAction(), 1, false, logId, agentInfo, agentLog));
        serialNum.setHostOrderNumber(serialNum.validate("HOST_ORDER_NUMBER", serialNum.getHostOrderNumber(), 50, false, logId, agentInfo, agentLog));
    }
}
