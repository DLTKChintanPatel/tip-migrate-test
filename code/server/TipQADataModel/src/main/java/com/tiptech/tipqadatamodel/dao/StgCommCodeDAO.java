// LINT_TAG C8D2B54F857BE43D326E9BADBDBFFF6D39AE2F97CF7673B9E0C03B9C7E549CCD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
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
import org.hibernate.query.NativeQuery;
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

/**
 *
 * @author mob
 */
@Repository(value = "StgCommCodeDAO")
@Transactional
public class StgCommCodeDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(StgCommCodeDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public List<StgCommCode> getCommodities(String businessUnit){

        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));

        List<StgCommCode> response = queryList(StgCommCode.class, conditions, session);
        return response;
    }

//    //This can be moved to StgBaseDAO, maybe?
//    public long getNextId(String businessUnit) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(StgCommCode.class);
//        cr.setProjection(Projections.max("intCommodityCodeSn"));
//
//        Long maxId = (Long) cr.uniqueResult();
//        long response = (isNull(maxId)) ? 1 : maxId + 1;
//        return response;
//    }

    public Boolean saveCommodityCode(StgCommCode commCode, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;


        Session session = sessionFactory.openSession();
        try {
            validateCommodity(commCode, logId, agentInfo, logs);
            if (commCode.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(commCode);
                }
                else{
                    session.update(commCode);
                }

                tx.commit();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved commodity: " + commCode.getCommRefNum(), logs);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail: " + commCode, logs);
            }
            response = true;
        }
        catch (Exception e) {
            commCode.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved commodity: " + commCode.getCommRefNum() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            throw e;

        } finally {
            session.close();
        }

        return response;
    }

    public boolean updateOpportunityCount(StgCommCode commCode) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("UPDATE G_ITEM_MASTER SET RECEIVING_OPPORTUNITY_COUNT = :roc ");
        sb.append("WHERE (COMM_REF_NUM = :commodityCode) and (RECEIVING_OPPORTUNITY_COUNT is null) and (BUSINESS_UNIT = :businessUnit)");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("roc", 1);  //default 1
        query.setParameter("commodityCode", commCode.getCommRefNum());
        query.setParameter("businessUnit", commCode.getBusinessUnit());
        query.executeUpdate();
        return true;
    }

    private void validateCommodity(StgCommCode commCode, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws SQLException, IOException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(commCode, logId, agentInfo, currentTime, logs);
        commCode.validateAllStringColumns(validationDto);
    }

    public GCommCode getCommodityCode(List<String> businessUnits, String commodityCode){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", commodityCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GCommCode commCode = querySingle(session, GCommCode.class, conditions);
        if (Objects.isNull(commCode)) {
            commCode = new GCommCode();
            commCode.setCommRefNum(commodityCode);
            //commCode.setBusinessUnit(businessUnit);

            //defaults for new record
            commCode.setRStatus("A");
            commCode.setOpportunityCount(1);
        }
        return commCode;
    }

//    public StgCommCode getCommodityCode(String businessUnit){
//        Session session = sessionFactory.getCurrentSession();
//
//        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(StgCommCode.class);
//        Projection proj = Projections.max("intCommodityCodeSn");
//        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
//        maxRevisionQuery.setProjection(proj);
//
//        Criteria cr = session.createCriteria(StgCommCode.class);
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Subqueries.propertyEq("intCommodityCodeSn", maxRevisionQuery));
//        StgCommCode commCode = (StgCommCode) cr.uniqueResult();
//        if (Objects.isNull(commCode)) {
//            commCode = new StgCommCode();
//        }
//        return commCode;
//    }

}
