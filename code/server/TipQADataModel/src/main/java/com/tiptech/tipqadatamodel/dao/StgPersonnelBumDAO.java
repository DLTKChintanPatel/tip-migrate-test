// LINT_TAG B1ECE1A692C79A35D6FA5DAC8F88EE4A2B2C91EEB366BB9499900AFCD2E9A761
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.Arrays;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
@Repository(value = "StgPersonnelBumDAO")
public class StgPersonnelBumDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger(StgPersonnelBumDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public Boolean saveOrUpdatePersonnelBum(StgPersonnelBum personnelBum, Boolean isNewRecord, long logId,
                                            AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            validateStgPersonnelBum(personnelBum, logId, agentInfo, logs);
            if (isNewRecord) {
                session.save(personnelBum);
            } else {
                session.update(personnelBum);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            if(tx != null){
                tx.rollback();
            }
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Failed Saving PersonnelBum record Dept Num: " + personnelBum.getDeptNum() + "; Exception: " + e.getMessage(), logs, stackTrace);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Saved Record Detail: " + personnelBum, logs, stackTrace);
        } finally {
            session.close();
        }
        return response;
    }

    public Boolean saveOrUpdatePersonnelBum(StgPersonnelBum personnelBum) throws Exception {
        Boolean response = false;

        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(personnelBum);
            tx.commit();
            response = true;

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e);
            throw e;
        } finally {
            session.close();
        }

        return response;
    }

    private void validateStgPersonnelBum(StgPersonnelBum stgPersonnelBum, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgPersonnelBum, logId, agentInfo, currentTime, logs);
        stgPersonnelBum.validateAllStringColumns(validationDto);
    }

    public List<StgPersonnelBum> getStgPersonnelBumList(String businessUnit) {
        Session session = sessionFactory.openSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgPersonnelBum> stgPersonnelBumList = queryList(StgPersonnelBum.class, conditions, session);

        session.close();
        return  stgPersonnelBumList;
    }

}
