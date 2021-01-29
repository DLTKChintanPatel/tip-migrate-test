// LINT_TAG 84ED85714D5DF2A78FC089581F6595030DDDD0DFDD6C0E1FE86AC39586AEB254
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoDistributions;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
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
        return session.createQuery(criteria).list();
    }

}
