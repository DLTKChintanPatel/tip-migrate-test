// LINT_TAG 77C8DD6BE5282EB0DC844BAE185337C8C4BE1B4E04756404D421459FE4B124BA
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.RskTaskPlanDTO;
import org.apache.commons.lang3.tuple.ImmutableTriple;
import org.apache.commons.lang3.tuple.Triple;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

@Repository(value = "RskTaskPlanDAO")
@Transactional
public class RskTaskPlanDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(RskTaskPlanDAO.class);

    @Autowired
    private SessionFactory sessionFactory;


    public List<RskTaskPlanDTO> convertRskTaskPlanDTOList(List<RskTaskPlan> taskPlanList) {
        Map<Triple<String, Long, Long>, RskTaskPlanDTO> dtoMap = new HashMap<>();
        Map<String, Set<Long>> businessUnitMap = new HashMap<>();
        for(RskTaskPlan taskPlan : taskPlanList) {
            RskTaskPlanDTO dto = new RskTaskPlanDTO();
            copyProperties(taskPlan, dto);
            dtoMap.put(new ImmutableTriple<String, Long, Long>(taskPlan.getBusinessUnit(), taskPlan.getRsksn(), taskPlan.getTpsn()), dto);
            if (!businessUnitMap.containsKey(taskPlan.getBusinessUnit())) {
                businessUnitMap.put(taskPlan.getBusinessUnit(), new HashSet<>());
            }
            businessUnitMap.get(taskPlan.getBusinessUnit()).add(taskPlan.getRsksn());
        }
        Session session = sessionFactory.getCurrentSession();
        for(Map.Entry<String, Set<Long>> entry : businessUnitMap.entrySet()) {
            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT DISTINCT RSK_TASK_PLAN.RSKSN, RSK_TASK_PLAN.TPSN, CORRECT.CA_STATUS \n");
            sql.append("FROM RSK_TASK_PLAN \n");
            sql.append("INNER JOIN CORRECT \n");
            sql.append("ON RSK_TASK_PLAN.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            sql.append("AND RSK_TASK_PLAN.CANUMBER = CORRECT.CANUMBER \n");
            sql.append("WHERE RSK_TASK_PLAN.RSKSN IN (:fmesnList) \n");
            sql.append("AND RSK_TASK_PLAN.BUSINESS_UNIT = :businessUnit \n");
            NativeQuery<Object[]> query = session.createNativeQuery(sql.toString());
            query.setParameterList("fmesnList", entry.getValue().toArray());
            query.setParameter("businessUnit", entry.getKey());
            List<Object[]> items = query.list();
            if (!isNull(items)) {
                for (Object[] item : items) {
                    Long fmesn = (Long) item[0];
                    Long tpsn = (Long) item[1];
                    String caStatus = (String) item[2];
                    Triple<String, Long, Long> key = new ImmutableTriple<String, Long, Long>(entry.getKey(), fmesn, tpsn);
                    RskTaskPlanDTO dto = dtoMap.get(key);
                    if (!isNull(dto)) {
                        dto.setCaStatus(caStatus);
                    }
                }
            }
        }
        List<RskTaskPlanDTO> dtoList = new ArrayList<>();
        dtoList.addAll(dtoMap.values());
        return dtoList;
    }

    public List<RskTaskPlan> getRskTaskPlanListForEscalation(String businessUnit) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.NOT_NULL, "nextEscDate", null));
        return queryList(RskTaskPlan.class, queryConditionList);
    }

    public void saveOrUpdateRskTaskPlan(RskTaskPlan rskTaskPlan) {
        Transaction tx = null;
        ZNextId zNextId = null;
        if(rskTaskPlan.getTpsn() == 0) {
            zNextId = getNext("RSK_TASK_PLAN", rskTaskPlan.getBusinessUnit(), "TPSN");
            rskTaskPlan.setTpsn(zNextId.getNextId());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            saveOrUpdateRskTaskPlan(session, rskTaskPlan);
            tx.commit();
        }catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveOrUpdateRskTaskPlan(Session session, RskTaskPlan rskTaskPlan) {
        ZNextId zNextIdRsk;
        if(rskTaskPlan.getTpsn() == 0){
            zNextIdRsk = getNext("RSK_TASK_PLAN", rskTaskPlan.getBusinessUnit(), "TPSN");
            rskTaskPlan.setTpsn(zNextIdRsk.getNextId());
        }
        RskTaskPlanHist rskTaskPlanHist = new RskTaskPlanHist();
        copyProperties(rskTaskPlan, rskTaskPlanHist);
        session.saveOrUpdate(rskTaskPlan);
        session.save(rskTaskPlanHist);
    }

    public List<RskTaskPlan> getRskTaskPlanListByRsksn(String businessUnit, Long rsksn) {
        return getRskTaskPlanListByRsksn(null, businessUnit, rsksn);
    }

    public List<RskTaskPlan> getRskTaskPlanListByRsksn(Session session, String businessUnit, Long rsksn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));
        return session != null ? queryList(RskTaskPlan.class, conditions, session) : queryList(RskTaskPlan.class, conditions);
    }

    public void saveOrUpdateRskTaskPlanList(List<RskTaskPlan> rskTaskPlanList) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            for (RskTaskPlan rskTaskPlan : rskTaskPlanList) {
                saveOrUpdateRskTaskPlan(session, rskTaskPlan);
            }
            tx.commit();
        }catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }
}
