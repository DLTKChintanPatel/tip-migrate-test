// LINT_TAG 6C2C9F35E5D6768110D6F7264A3BC756CA3A7779864847622A79E98172E6E8A1
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiResultToolUsage;
import com.tiptech.tipqadatamodel.domain.RiResultToolUsageHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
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
        if(businessUnit == null) {
            return null;//Malformed input.
        }
        StringBuilder sql = new StringBuilder(2048);

        Session session = sessionFactory.getCurrentSession();
        //session.beginTransaction();
        NativeQuery query;
        List<RiToolUsageDTO> response = new ArrayList();

        sql.append("SELECT RI.USAGE_SN, RI.RISN, RI.TOOL_NUM, RI.CRIT_CODE, ");
        sql.append("RI.CRIT_TYPE, RI.CRIT_SN, RI.LOGINID, RI.DATE_USED, ");
        sql.append("RI.BUSINESS_UNIT, RI.REVISION, RI.REASON_MODIFIED, ");
        sql.append("RI.RI_RESULT_TOOL_USAGE_PK, GT.TOOL_NUM_DESC ");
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

    public RiResultToolUsage saveTool(RiResultToolUsage riResultToolUsage) throws Exception {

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

        Transaction tx = null;
        try(Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(riResultToolUsage);
            session.save(riResultToolUsageHist);

            tx.commit();

            riResultToolUsage = getRiResultToolUsage(riResultToolUsage.getUsageSn(), riResultToolUsage.getBusinessUnit());  //return back record with PK.

        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        }
        return riResultToolUsage;
    }

    public void deleteTool(RiResultToolUsage riResultToolUsage, RiResultToolUsageHist riResultToolUsageHist) throws Exception {
        if(riResultToolUsage != null) {
            ZNextId nextId = getNext("RI_RESULT_TOOL_USAGE_HIST", riResultToolUsage.getBusinessUnit(), "USAGE_SN");
            riResultToolUsageHist.setUsageSn(nextId.getNextId());

            Transaction tx = null;
            try(Session session = sessionFactory.openSession()) {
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
            }
        }
    }

}
