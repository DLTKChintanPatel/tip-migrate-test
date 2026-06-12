// LINT_TAG FBE91FDDF87DD47A78ADDE84CA0A77FAA49BF0959318B8236B2E6730B93AC33F
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;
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

@Repository(value = "StgPersonnelDAO")

@Transactional
public class StgPersonnelDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(StgPersonnelDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ZGlobalIdDAO zGlobalIdDAO;

    public String generateLoginId(int maxLengthOfField) {
        long nextId =  zGlobalIdDAO.getNextId("STG_PERSONNEL");
        String loginId = String.valueOf(nextId);
        loginId = "p" + StringUtils.repeat("0", maxLengthOfField-loginId.length()) + loginId;
        return loginId;
    }

    public Boolean saveOrUpdatePersonnel(StgPersonnel personnel, Boolean isNewRecord, long logId,
                                         AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            validateStgPersonnel(personnel, logId, agentInfo, logs);
            if (isNewRecord) {
                session.save(personnel);
            } else {
                session.update(personnel);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Personnel record: " + personnel.getFirstname() + "; Exception: " + e.getMessage(), logs);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Saved Record Detail: " + personnel, logs);
            logger.error(e);
            if(tx!= null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
    private List<String> getPropertiesToSkip(){
        List<String> propertiesToSkip = new ArrayList<>();
        propertiesToSkip.add("hostOrganization");
        return propertiesToSkip;
    }

    private void validateStgPersonnel(StgPersonnel stgPersonnel, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(stgPersonnel, logId, agentInfo, currentTime, logs, getPropertiesToSkip(), null);
        stgPersonnel.validateAllStringColumns(validationDto);
    }

    public List<StgPersonnel> getStgPersonnelList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dfltBusinessUnit", businessUnit));
        String rStatusArr[] = {"A", "I"};
        conditions.add(new QueryCondition(ConditionType.IN, "rStatus", Arrays.asList(rStatusArr)));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        // Process staging records in the chronological order they were imported from the host,
        // so an earlier Update is always applied before a later Delete for the same employee.
        // Without an explicit order the rows come back in an undefined sequence (e.g. via the
        // (DFLT_BUSINESS_UNIT, R_STATUS, TRANS_TYPE) index, where 'D' sorts before 'U'), which
        // processed the Delete before the Update and left deactivated users active. (Bug 2644860)
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "hostLastImportDate"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "stgPersonnelId"));
        return queryList(StgPersonnel.class, conditions, orders, session);
    }
}
