// LINT_TAG 4B9B4F77C4DC63F91E3F164EF895931C7ECF8688E0506DC3AE2712AA9BAB860D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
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

import java.util.Date;
import java.util.List;
import java.util.Objects;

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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgWorkCenter, logs);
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
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgWorkCenter, logId, agentInfo, currentTime, logs);
        stgWorkCenter.validateAllStringColumns(validationDto);
    }
}
