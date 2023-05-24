// LINT_TAG 255A079A217A6ECE7A088B472124C874BB51D146915D879C8F9A92684E9E3E29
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
import java.util.Arrays;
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

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "StgWorkCenterDAO")
@Transactional
public class StgWorkCenterDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgWorkCenterDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgWorkCenter> getStgWorkCenterList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgWorkCenter> workCenterList = queryList(StgWorkCenter.class, conditions, session);
        return  workCenterList;
    }

    public GWorkCenter getGWorkCenter(String workCenter, String businessUnit, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "workCenter", workCenter));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<GWorkCenter> gWorkCenterList = queryList(GWorkCenter.class, conditions, session);
        GWorkCenter gWorkCenter;

        if (isNull(gWorkCenterList) || gWorkCenterList.isEmpty()) {
            gWorkCenter = new GWorkCenter();
            gWorkCenter.setRStatus("A");
            gWorkCenter.setBusinessUnit(businessUnit);
        } else {
            gWorkCenter = gWorkCenterList.stream()
                    .filter( workCenterObj -> businessUnit.equals(workCenterObj.getBusinessUnit()) ).findAny().orElse(null);
            gWorkCenter = isNull(gWorkCenter) ? gWorkCenterList.get(0) : gWorkCenter;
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
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Work Center record: " + stgWorkCenter.getWorkCenter(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgWorkCenter, logs);
            }
            response = true;
        } catch (Exception e) {
            stgWorkCenter.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            if(tx != null){
                tx.rollback();
            }
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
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
