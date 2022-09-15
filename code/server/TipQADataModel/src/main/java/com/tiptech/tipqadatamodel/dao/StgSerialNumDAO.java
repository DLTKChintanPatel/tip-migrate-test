// LINT_TAG FBD5E58D57730CD63D33D0E32B549BF36AAD4E785F39A59C7D1EF6319B3C3BF8
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
import java.util.Date;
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + serialNum,logs);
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
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(serialNum, logId, agentInfo, currentTime, logs);
        serialNum.validateAllStringColumns(validationDto);
    }
}
