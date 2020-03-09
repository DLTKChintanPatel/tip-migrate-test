// LINT_TAG 3C357FD4A967562099DF0B58EC7BB596E3D0C8AC0470331E0DA9D2585B29C615
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.StgDepartment;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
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
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.hibernate.Transaction;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StgDepartmentDAO")
@Transactional
public class StgDepartmentDAO {
    final static Logger logger = LogManager.getLogger(StgWorkOrderDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgDepartment> getStgDepartmentList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(StgDepartment.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgDepartment> departmentList = (List<StgDepartment>) cr.list();
        return  departmentList;
    }

    public GDepartments getGDepartment(String deptNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GDepartments.class);

        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("deptNumber", deptNumber));

        GDepartments department = (GDepartments) cr.uniqueResult();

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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Department record: " + stgDepartment.getDeptCode(), logs);
            }
            response = true;
        } catch (Exception e) {
            if(tx != null){
                tx.rollback();
            }
            stgDepartment.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Department record: " + stgDepartment.getDeptCode() + "; Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("StgDepartmentDAO.saveStgDepartment Exception ", e);
        } finally {
            session.close();
        }
        return response;
    }

    private void validateStgDepartment(StgDepartment stgDepartment, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgDepartment.setDeptCode(stgDepartment.validate("DEPT_CODE", stgDepartment.getDeptCode(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgDepartment.setDeptNumber(stgDepartment.validate("DEPT_NUMBER", stgDepartment.getDeptNumber(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgDepartment.setDeptName(stgDepartment.validate("DEPT_NAME", stgDepartment.getDeptName(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        stgDepartment.setHostMrpType(stgDepartment.validate("HOST_MRP_TYPE", stgDepartment.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgDepartment.setHostOrganization(stgDepartment.validate("HOST_ORGANIZATION", stgDepartment.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
        stgDepartment.setTransType(stgDepartment.validate("TRANS_TYPE", stgDepartment.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgDepartment.setrStatus(stgDepartment.validate("R_STATUS", stgDepartment.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
    }
}
