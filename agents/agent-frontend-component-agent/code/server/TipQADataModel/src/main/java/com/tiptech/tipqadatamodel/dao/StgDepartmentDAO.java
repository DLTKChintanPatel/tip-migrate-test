// LINT_TAG 2A3DA9D3B81FACD758A2D782BA77DC779445A1A100FBF35857B21A6F3E2340B7
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.StgDepartment;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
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

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.Arrays;

@Repository(value = "StgDepartmentDAO")
@Transactional
public class StgDepartmentDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgDepartment> getStgDepartmentList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));

        List<StgDepartment> departmentList = queryList(StgDepartment.class, conditions, session);
        return  departmentList;
    }

    public GDepartments getGDepartment(String deptNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "deptNumber", deptNumber));

        GDepartments department = querySingle(session, GDepartments.class, conditions);

        if (Objects.isNull(department)) {
            department = new GDepartments();
            department.setRStatus("A");
            department.setBusinessUnit(businessUnit);
        }

        return department;
    }

    public Boolean saveStgDepartment(StgDepartment stgDepartment, Boolean isNewRecord, long logId,
                                     AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            validateStgDepartment(stgDepartment, logId, agentInfo, logs);
            if (stgDepartment.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(10000);
                if (isNewRecord) {
                    session.save(stgDepartment);
                } else {
                    session.update(stgDepartment);
                }
                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Department record: " + stgDepartment.getDeptCode(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved record Detail: " + stgDepartment, logs);
            }
            response = true;
        } catch (Exception e) {
            if(tx != null){
                tx.rollback();
            }
            stgDepartment.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Department record: " + stgDepartment.getDeptCode() + "; Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("StgDepartmentDAO.saveStgDepartment Exception ", e);
        } finally {
            session.close();
        }
        return response;
    }

    private void validateStgDepartment(StgDepartment stgDepartment, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgDepartment, logId, agentInfo, currentTime, logs);
        stgDepartment.validateAllStringColumns(validationDto);
    }
}
