// LINT_TAG 9A392D8871717EB5FD18F935A3F1128BA35651824E37B3126064D6DC096ECC79
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanDTO;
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

@Repository(value = "FmeTaskPlanDAO")
@Transactional
public class FmeTaskPlanDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(FmeTaskPlanDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<FmeTaskPlanDTO> convertFmeTaskPlanDTOList(List<FmeTaskPlan> taskPlanList) {
        Map<Triple<String, Long, Long>, FmeTaskPlanDTO> dtoMap = new HashMap<>();
        Map<String, Set<Long>> businessUnitMap = new HashMap<>();
        for(FmeTaskPlan taskPlan : taskPlanList) {
            FmeTaskPlanDTO dto = new FmeTaskPlanDTO();
            copyProperties(taskPlan, dto);
            // Mark as existing in DB so subsequent saves don't try to INSERT again
            dto.setExistInDb("T");
            dtoMap.put(new ImmutableTriple<String, Long, Long>(taskPlan.getBusinessUnit(), taskPlan.getFmesn(), taskPlan.getTpsn()), dto);
            if (!businessUnitMap.containsKey(taskPlan.getBusinessUnit())) {
                businessUnitMap.put(taskPlan.getBusinessUnit(), new HashSet<>());
            }
            businessUnitMap.get(taskPlan.getBusinessUnit()).add(taskPlan.getFmesn());
        }
        Session session = sessionFactory.getCurrentSession();
        for(Map.Entry<String, Set<Long>> entry : businessUnitMap.entrySet()) {
            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT DISTINCT FME_TASK_PLAN.FMESN, FME_TASK_PLAN.TPSN, CORRECT.CA_STATUS \n");
            sql.append("FROM FME_TASK_PLAN \n");
            sql.append("INNER JOIN CORRECT \n");
            sql.append("ON FME_TASK_PLAN.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
            sql.append("AND FME_TASK_PLAN.CANUMBER = CORRECT.CANUMBER \n");
            sql.append("WHERE FME_TASK_PLAN.FMESN IN (:fmesnList) \n");
            sql.append("AND FME_TASK_PLAN.BUSINESS_UNIT = :businessUnit \n");
            NativeQuery<Object[]> query = session.createNativeQuery(sql.toString());
            query.setParameterList("fmesnList", entry.getValue().toArray());
            query.setParameter("businessUnit", entry.getKey());
            List<Object[]> items = query.list();
            if (!isNull(items)) {
                for (Object[] item : items) {
                    Long fmesn = ((Number)item[0]).longValue();
                    Long tpsn = ((Number)item[1]).longValue();
                    String caStatus = (String) item[2];
                    Triple<String, Long, Long> key = new ImmutableTriple<String, Long, Long>(entry.getKey(), fmesn, tpsn);
                    FmeTaskPlanDTO dto = dtoMap.get(key);
                    if (!isNull(dto)) {
                        dto.setCaStatus(caStatus);
                    }
                }
            }
        }
        List<FmeTaskPlanDTO> dtoList = new ArrayList<>();
        dtoList.addAll(dtoMap.values());
        return dtoList;
    }

    public List<FmeTaskPlan> getFmeTaskPlanListForEscalation(String businessUnit) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.NOT_NULL, "nextEscDate", null));
        return queryList(FmeTaskPlan.class, queryConditionList);
    }

    public void saveOrUpdateFmeTaskPlan(FmeTaskPlan fmeTaskPlan) {
        Transaction tx = null;
        ZNextId zNextId = null;
        if(fmeTaskPlan.getTpsn() == 0) {
            zNextId = getNext("FME_TASK_PLAN", fmeTaskPlan.getBusinessUnit(), "TPSN");
            fmeTaskPlan.setTpsn(zNextId.getNextId());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            saveOrUpdateFmeTaskPlan(session, fmeTaskPlan);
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

    public void saveOrUpdateFmeTaskPlan(Session session, FmeTaskPlan fmeTaskPlan) {
        ZNextId zNextIdFme;
        if(fmeTaskPlan.getTpsn() == 0){
            zNextIdFme = getNext("FME_TASK_PLAN", fmeTaskPlan.getBusinessUnit(), "TPSN");
            fmeTaskPlan.setTpsn(zNextIdFme.getNextId());
        }
        FmeTaskPlanHist fmeTaskPlanHist = new FmeTaskPlanHist();
        // Use merge() instead of saveOrUpdate() to handle detached entities and avoid stale state exceptions
        FmeTaskPlan mergedEntity = (FmeTaskPlan) session.merge(fmeTaskPlan);
        fmeTaskPlan.setFmeTaskPlanPk(mergedEntity.getFmeTaskPlanPk());
        copyProperties(mergedEntity, fmeTaskPlanHist);
        session.save(fmeTaskPlanHist);
    }

    public List<FmeTaskPlan> getFmeTaskPlanListByFmesn(String businessUnit, Long fmesn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));
        return queryList(FmeTaskPlan.class, conditions);
    }

    public List<FmeTaskPlan> getFmeTaskPlanListByFmesn(Session session, String businessUnit, Long fmesn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));
        return queryList(FmeTaskPlan.class, conditions, session);
    }
}
