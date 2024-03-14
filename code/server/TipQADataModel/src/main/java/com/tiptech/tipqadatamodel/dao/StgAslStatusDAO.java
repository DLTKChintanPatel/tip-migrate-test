// LINT_TAG A6106162D5DCAF65A60521944EABD3F3FFE62764405C9F7FF401B891FCA3F7F2
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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

/**
 * @author touhid
 */
@Repository(value = "StgAslStatusDAO")
@Transactional
public class StgAslStatusDAO extends BaseDAO {

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

   @Autowired
   private SessionFactory factory;

    public SrValidStatus getById(long id, String businessUnit) {
        Session session = factory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "srPartNumberStatusPk", id));
        return querySingle(session, SrValidStatus.class, conditions);
    }

    public List<StgAslStatus> getList(String businessUnit) {
        Session session = factory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        return queryList(StgAslStatus.class, conditions, session);
    }

    public void save(SrValidStatus b) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(b);
    }

    public void create(StgAslStatus e) throws Exception {
        Session session = factory.getCurrentSession();
        session.save(e);
    }

    public void update(StgAslStatus e) throws Exception {
        Session session = factory.getCurrentSession();
        session.update(e);
    }

    public Boolean saveASLStatus(StgAslStatus asl, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;

        Session session = factory.openSession();
        Transaction tx = null;
        try {
            validateAslStatus(asl, logId, agentInfo, logs);
            if (asl.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(asl);
                } else {
                    session.update(asl);
                }
                tx.commit();
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved asl status: "+ asl.getSupplierStatus());
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail: "+ asl);
            }
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }

            asl.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,String.format("Save stg asl status: (%s, %s); Exception: %s",
                            asl.getStatusCode(),
                            asl.getSupplierStatus(),
                            e.getMessage()), stackTrace);
        } finally {
            session.close();
        }

        return response;
    }
    private void validateAslStatus(StgAslStatus stgAslStatus, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgAslStatus, logId, agentInfo, currentTime, logs);
        stgAslStatus.validateAllStringColumns(validationDto);
    }

    public SrValidStatus getSrValidStatus(String statusCode, String supplierStatus, String businessUnit) {
        Session session = factory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "statusCode", statusCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierStatus", supplierStatus));

        List<SrValidStatus> result = queryList(SrValidStatus.class, conditions, session);
        SrValidStatus response = new SrValidStatus();
        if(result != null && !result.isEmpty()) {
            response = result.get(0);
        } else {
            response.setRStatus("A");
            response.setAppliesToCommodity("T");
            response.setAppliesToPart("T");
            response.setAppliesToSupplier("T");
            response.setTipDefault("F");
        }
        return response;
    }
}
