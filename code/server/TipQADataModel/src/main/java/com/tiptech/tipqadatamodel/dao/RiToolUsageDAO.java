// LINT_TAG 1FF38D1F1C1EC917BBFEBFB2FE7853D6CBCE3BC0AC7ED6051D39307D1E5BB68C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiResultToolUsage;
import com.tiptech.tipqadatamodel.domain.RiResultToolUsageHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import java.util.ArrayList;
import java.util.List;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Root;
import org.apache.commons.beanutils.BeanUtils;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository(value = "RiToolUsageDAO")
public class RiToolUsageDAO extends BaseDAO {

    @Transactional
    public List<RiToolUsageDTO> getRiToolUsage(String businessUnit, Long risn) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return getRiToolUsage(session, businessUnit, risn);
    }
    
    public List<RiToolUsageDTO> getRiToolUsage(Session session, String businessUnit, Long risn) throws Exception {
        if(businessUnit == null) {
            return null;//Malformed input.
        }
        StringBuilder sql = new StringBuilder(2048);

        //session.beginTransaction();
        NativeQuery query;
        List<RiToolUsageDTO> response = new ArrayList();

        sql.append("SELECT RI.USAGE_SN, RI.RISN, RI.TOOL_NUM, RI.CRIT_CODE, ");
        sql.append("RI.CRIT_TYPE, RI.CRIT_SN, RI.LOGINID, RI.DATE_USED, ");
        sql.append("RI.BUSINESS_UNIT, RI.REVISION, RI.REASON_MODIFIED, ");
        sql.append("RI.RI_RESULT_TOOL_USAGE_PK, GT.TOOL_NUM_DESC, ");
        sql.append("GT.TOOL_FAMILY ");
        sql.append("FROM RI_RESULT_TOOL_USAGE RI ");
        sql.append("LEFT OUTER JOIN GT_MASTER GT ");
        sql.append("  ON RI.BUSINESS_UNIT = GT.BUSINESS_UNIT ");
        sql.append("  AND RI.TOOL_NUM = GT.TOOL_NUM ");
        sql.append("WHERE RI.RISN = :risn ");
        sql.append("AND RI.BUSINESS_UNIT = :businessUnit ");
        sql.append("ORDER BY RI.TOOL_NUM");

        query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("businessUnit", businessUnit);

        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for(Object[] queryResponse : queryResponseList) {
            response.add(new RiToolUsageDTO(queryResponse));
        }
        return response;
    }

    @Transactional
    public RiResultToolUsage getRiResultToolUsage(long usageSn, String businessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiResultToolUsage> criteria = builder.createQuery(RiResultToolUsage.class);
        Root<RiResultToolUsage> root = criteria.from(RiResultToolUsage.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("usageSn"), usageSn)
        );
        List<RiResultToolUsage> critList = session.createQuery(criteria).getResultList();

        if(critList.isEmpty()) {
            return null;
        }
        return critList.get(0);
    }
    
    @Transactional
    public RiResultToolUsage saveTool(RiResultToolUsage riResultToolUsage) throws Exception {
        
        Session session = sessionFactory.getCurrentSession();
        
        return saveTool(session, riResultToolUsage);
    }

    public RiResultToolUsage saveTool(Session session, RiResultToolUsage riResultToolUsage) throws Exception {

        RiResultToolUsageHist riResultToolUsageHist = new RiResultToolUsageHist();
        BeanUtils.copyProperties(riResultToolUsageHist, riResultToolUsage);

        ZNextId nextId = null;
        if(riResultToolUsage.getUsageSn() == 0) {
            nextId = getNext("RI_RESULT_TOOL_USAGE", riResultToolUsage.getBusinessUnit(), "USAGE_SN");
            riResultToolUsage.setUsageSn(nextId.getNextId());
        }

        nextId = null;
        nextId = getNext("RI_RESULT_TOOL_USAGE_HIST", riResultToolUsage.getBusinessUnit(), "USAGE_SN");
        riResultToolUsageHist.setUsageSn(nextId.getNextId());

        session.saveOrUpdate(riResultToolUsage);
        session.save(riResultToolUsageHist);

        return riResultToolUsage;
    }

    public void deleteTool(RiResultToolUsage riResultToolUsage, RiResultToolUsageHist riResultToolUsageHist) throws Exception {
        if(riResultToolUsage != null) {
            ZNextId nextId = getNext("RI_RESULT_TOOL_USAGE_HIST", riResultToolUsage.getBusinessUnit(), "USAGE_SN");
            riResultToolUsageHist.setUsageSn(nextId.getNextId());

            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                session.delete(riResultToolUsage);
                session.save(riResultToolUsageHist);
                tx.commit();
            } catch (Exception e) {
                if(tx != null) {
                    tx.rollback();
                }
                throw e;
            } finally {
                if (session != null) {
                    session.close();
                }
            }
        }
    }
    
    public int deleteHardRiResultToolUsage(Session session, Long risn, String businessUnit ) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_RESULT_TOOL_USAGE \n");
        sql.append("WHERE RISN = :rn \n");
        sql.append("AND BUSINESS_UNIT = :bu ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("rn", risn);
        query.setParameter("bu", businessUnit);

        int cnt = query.executeUpdate();

        return cnt;
    }

    public int deleteHardRiResultToolUsageHist(Session session, Long risn, String businessUnit ) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_RESULT_TOOL_USAGE_HIST \n");
        sql.append("WHERE RISN = :rn \n");
        sql.append("AND BUSINESS_UNIT = :bu ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("rn", risn);
        query.setParameter("bu", businessUnit);

        int cnt = query.executeUpdate();

        return cnt;
    }

    @Transactional
    public List<RiResultToolUsageHist> getRiAssteRecordedHistList(Long risn, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "risn", risn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(RiResultToolUsageHist.class, conditions);
    }
}
