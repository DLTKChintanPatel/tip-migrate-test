// LINT_TAG 1F1A2B9CF27B1F7802154D08064DD1F700661E217C9C927D0D7EC581E0988168
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoDistributions;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.transaction.Transactional;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "RiPoDistributionsDAO")
@Transactional
public class RiPoDistributionsDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public RiPoDistributions getRiPodistributions(String receiverNum, String businessUnit, long poDistribuionId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "poDistributionId", poDistribuionId));

        return querySingle(session, RiPoDistributions.class, conditions);
    }

    public RiPoDistributions getRiPodistributionsByReceiverNum(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiPoDistributions> criteria = builder.createQuery(RiPoDistributions.class);
        Root<RiPoDistributions> root = criteria.from(RiPoDistributions.class);

        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("receiverNum"), receiverNum)
        );
        List<RiPoDistributions> poDistributionsList = session.createQuery(criteria).list();
        if(poDistributionsList == null || poDistributionsList.isEmpty()) {
            return null;
        }
        return poDistributionsList.get(0);
    }

    public Boolean savePoDistribution(RiPoDistributions riPoDistributions) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(riPoDistributions);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public List<RiPoDistributions> getRiPoDistributionList(String hostOrderNumber, Long projectId, Long taskId, String hostOrganization, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiPoDistributions> criteria = builder.createQuery(RiPoDistributions.class);
        Root<RiPoDistributions> root = criteria.from(RiPoDistributions.class);

        criteria.select(root).where(
                builder.equal(root.get("hostOrderNumber"), hostOrderNumber),
                builder.equal(root.get("projectId"), projectId),
                builder.equal(root.get("taskId"), taskId),
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("hostOrganization"), hostOrganization)
        );
        List<RiPoDistributions> poDistributionsList = session.createQuery(criteria).list();
        return poDistributionsList;
    }

    public List<RiPoDistributions> getRiPoDistributionListByReceiverAndHostOrderNum(String receiverNum, String hostOrderNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiPoDistributions> criteria = builder.createQuery(RiPoDistributions.class);
        Root<RiPoDistributions> root = criteria.from(RiPoDistributions.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("receiverNum"), receiverNum));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if(!"MULTIPLE".equals(hostOrderNum)) {
            predicates.add(builder.equal(root.get("hostOrderNumber"), hostOrderNum));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("riPoDistributionsPk")));
        List<RiPoDistributions> riPoDistributionsList = session.createQuery(criteria).list();
        for(RiPoDistributions riPO:riPoDistributionsList) {
            session.evict(riPO);
        }
        return riPoDistributionsList;
    }

    public RiPoDistributions getRiPoDistributionsByPoDistIdAndHostOrderNum(String receiverNum, String hostOrderNum, String businessUnit, long poDistribuionId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "poDistributionId", poDistribuionId));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostOrderNumber", hostOrderNum));

        return querySingle(session, RiPoDistributions.class, conditions);
    }

    public RiPoDistributions getRiPodistributionsByPoDistId( String businessUnit, long poDistribuionId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "poDistributionId", poDistribuionId));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "riPoDistributionsPk"));

        List<RiPoDistributions> results = queryList(RiPoDistributions.class, conditions, orders, session);
        if(results.isEmpty()) {
            return null;
        } else {
            return results.get(0);
        }
    }

    public List<RiPoDistributions> getRiPodistributionsByPoDistIdList( String businessUnit, long poDistribuionId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "poDistributionId", poDistribuionId));
        // conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        // conditions.add(new QueryCondition(ConditionType.GT, "riPoDistributionsPk", riPoDistributionsPk));

        List<RiPoDistributions> results = queryList(RiPoDistributions.class, conditions, session);
        for (RiPoDistributions status: results) {
            session.detach(status);
        }
        return results;
    }
}
