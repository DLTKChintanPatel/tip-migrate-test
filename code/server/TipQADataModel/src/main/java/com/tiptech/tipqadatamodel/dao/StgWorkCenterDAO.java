// LINT_TAG EA2C7EBB255F55AE35DFCF557CD7C5FFACC2F56C738F897A9495E775099B8E8C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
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

@Repository(value = "StgWorkCenterDAO")
@Transactional
public class StgWorkCenterDAO {
    final static Logger logger = LogManager.getLogger(StgWorkCenterDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgWorkCenter> getStgWorkCenterList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(StgWorkCenter.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgWorkCenter> workCenterList = (List<StgWorkCenter>) cr.list();
        return  workCenterList;
    }

    public GWorkCenter getGWorkCenter(String workCenter, String businessUnit){
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GWorkCenter.class);

        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("workCenter", workCenter));
        cr.add(Restrictions.eq("RStatus", "A"));

        GWorkCenter gWorkCenter = (GWorkCenter) cr.uniqueResult();

        if (Objects.isNull(gWorkCenter)) {
            gWorkCenter = new GWorkCenter();
            gWorkCenter.setRStatus("A");
            gWorkCenter.setBusinessUnit(businessUnit);
        }

        return gWorkCenter;
    }

    public Boolean saveStgWorkCenter(StgWorkCenter stgWorkCenter, Boolean isNewRecord, long logId,
                                     AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            validateStgWorkCenter(stgWorkCenter, logId, agentInfo, logs);
            if (stgWorkCenter.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgWorkCenter);
                } else {
                    session.update(stgWorkCenter);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Work Center record: " + stgWorkCenter.getWorkCenter(), logs);
            }
            response = true;
        } catch (Exception e) {
            stgWorkCenter.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            if(tx != null){
                tx.rollback();
            }
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Work Center record: " + stgWorkCenter.getWorkCenter() + "; Exception: " + e.getMessage(), logs, stackTrace);
        } finally {
            session.close();
        }
        return response;
    }

    private void validateStgWorkCenter(StgWorkCenter stgWorkCenter, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Date currentTime = dateUtils.getCurrentDBDate();
        stgWorkCenter.setWorkCenter(stgWorkCenter.validate("WORK_CENTER", stgWorkCenter.getWorkCenter(), 30, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkCenter.setWcDesc(stgWorkCenter.validate("WC_DESC", stgWorkCenter.getWcDesc(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkCenter.setrStatus(stgWorkCenter.validate("R_STATUS", stgWorkCenter.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkCenter.setTransType(stgWorkCenter.validate("TRANS_TYPE", stgWorkCenter.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkCenter.setBusinessUnit(stgWorkCenter.validate("BUSINESS_UNIT", stgWorkCenter.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkCenter.setHostMrpType(stgWorkCenter.validate("HOST_MRP_TYPE", stgWorkCenter.getHostMrpType(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        stgWorkCenter.setHostOrganization(stgWorkCenter.validate("HOST_ORGANIZATION", stgWorkCenter.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
    }
}
