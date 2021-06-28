// LINT_TAG 1F1A2B9CF27B1F7802154D08064DD1F700661E217C9C927D0D7EC581E0988168
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoDistributions;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import javax.transaction.Transactional;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "RiPoDistributionsDAO")
@Transactional
public class RiPoDistributionsDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public RiPoDistributions getRiPodistributions(String receiverNum, String businessUnit, long poDistribuionId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoDistributions.class);
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poDistributionId", poDistribuionId));
        return (RiPoDistributions) cr.uniqueResult();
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
        Criteria cr = session.createCriteria(RiPoDistributions.class);
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poDistributionId", poDistribuionId));
        cr.add(Restrictions.eq("hostOrderNumber", hostOrderNum));
        return (RiPoDistributions) cr.uniqueResult();
    }

    public RiPoDistributions getRiPodistributionsByPoDistId( String businessUnit, long poDistribuionId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoDistributions.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poDistributionId", poDistribuionId));
        cr.addOrder(Order.desc("riPoDistributionsPk"));
        List<RiPoDistributions> results = cr.list();
        if(results.isEmpty()) {
            return null;
        } else {
            return results.get(0);
        }
    }

    public List<RiPoDistributions> getRiPodistributionsByPoDistIdList( String businessUnit, long poDistribuionId, String receiverNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoDistributions.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poDistributionId", poDistribuionId));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
//        cr.add(Restrictions.gt("riPoDistributionsPk", riPoDistributionsPk));
        List<RiPoDistributions> results = cr.list();
        for (RiPoDistributions status: results) {
            session.detach(status);
        }
        return results;
    }
}
