// LINT_TAG B612F627729B05A7AED950CAF3D3533F0023D34A2DEABFD25BD8BE0E5D4C05A0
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
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.Arrays;

@Repository(value = "StgSerialNumDAO")
@Transactional
public class StgSerialNumDAO extends BaseDAO{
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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Serial Num: Receiver Num " + serialNum.getReceiverNum(),logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + serialNum,logs);
            }
            response = true;
        } catch (Exception e) {
            serialNum.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
        return getSerialNumList(receiverNum , businessUnit, Boolean.TRUE);
    }

    public List<StgSerialNum> getSerialNumList(String receiverNum ,String businessUnit, Boolean includeRStatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        if(Boolean.TRUE.equals(includeRStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        }
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        return queryList(StgSerialNum.class, conditions, session);
    }

    public RiSerial getRiSerial(String receiverNum, String serialNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        if(serialNum != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "riSerialSn", serialNum));
        }
        return querySingle(session, RiSerial.class, conditions);
    }

    public RiTransact getRiTranscat(StgSerialNum stgSerialNum, StgReceiver stgReceiver) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", stgSerialNum.getReceiverNum()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", stgSerialNum.getBusinessUnit()));
        if(!Objects.isNull(stgSerialNum.getLotCode())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "lotCode", stgSerialNum.getLotCode()));
        }
        if(!Objects.isNull(stgSerialNum.getSystemLot())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "systemLot", stgSerialNum.getSystemLot()));
        }
        if(!Objects.isNull(stgSerialNum.getHeatCode())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "heatCode", stgSerialNum.getHeatCode()));
        }
        if(!Objects.isNull(stgSerialNum.getDateCode())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dateCode", stgSerialNum.getDateCode()));
        }
        if(!Objects.isNull(stgSerialNum.getSerialNumber())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "beginningSn", stgSerialNum.getSerialNumber()));
        }
        if(!Objects.isNull(stgReceiver.getLotNumber()) && !Objects.isNull(stgSerialNum.getLotCode())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "hostOrderNumber", stgSerialNum.getHostOrderNumber()));
        }
        return  querySingle(session, RiTransact.class, conditions);
    }

    private void validateSerialNum(StgSerialNum serialNum, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs ) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(serialNum, logId, agentInfo, currentTime, logs);
        serialNum.validateAllStringColumns(validationDto);
    }
}
