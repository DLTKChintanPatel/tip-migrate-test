// LINT_TAG 3290C3185313AEDE0CB897F6674D1BB8E87718A708FB84B77D7EB626F8A87865
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import java.util.ArrayList;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import java.util.List;
import javax.persistence.criteria.Predicate;

@SuppressWarnings("SpringJavaInjectionPointsAutowiringInspection")
@Repository
@Transactional
public class TCMAllocationStatusDAO extends BaseDAO{
    private static final Logger logger = LogManager.getLogger(SupplierPerformanceRIQualityDAO.class);
    private final SessionFactory factory;

    @Autowired
    public TCMAllocationStatusDAO(SessionFactory factory) {
        this.factory = factory;
    }

    public Session getSession() {
        Session s = factory.getCurrentSession();
        if (!s.isConnected()) {
            return factory.openSession();
        }

        return s;
    }

    public CriteriaBuilder getCriteriaBuilder() {
        return factory.getCriteriaBuilder();
    }

    public List<TCMAllocationStatus> getAllocRecords(List<String> businessUnits, boolean active) {
        if (businessUnits.isEmpty()) {
            throw new IllegalArgumentException("Business Unit can't be empty");
        }

        CriteriaBuilder b = getCriteriaBuilder();
        CriteriaQuery<TCMAllocationStatus> c = b.createQuery(TCMAllocationStatus.class);
        Root<TCMAllocationStatus> r = c.from(TCMAllocationStatus.class);

        Query<TCMAllocationStatus> q = getSession().createQuery(
                c.select(r).where(
                        b.equal(r.get("active"), active ? "A" : "I"),
                        r.get("businessUnit").in(businessUnits)
                )
        );

        logger.debug("sending query to store");
        logger.debug(q.getQueryString());

        return q.getResultList();
    }
    
        public TCMAllocationStatus getTCMAllocationToCheckValidation(String allocStatus, String desc) {
        
        CriteriaBuilder builder = getCriteriaBuilder();
        CriteriaQuery<TCMAllocationStatus> criteria = builder.createQuery(TCMAllocationStatus.class);
        Root<TCMAllocationStatus> root = criteria.from(TCMAllocationStatus.class);
        List<Predicate> predicates = new ArrayList<>(2);
        
        predicates.add(builder.equal(root.get("title"), allocStatus));
        
        predicates.add(builder.equal(root.get("description"), desc));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        TCMAllocationStatus tcmAllocStatus = getSession().createQuery(criteria).uniqueResult();
        return tcmAllocStatus;
    }
    

    public TCMAllocationStatus getByPk(long id) {
        return getSession().get(TCMAllocationStatus.class, id);
    }

    public TCMAllocationStatus create(TCMAllocationStatus e) {
        getSession().save(e);
        return e;
    }

    public TCMAllocationStatus update(TCMAllocationStatus e) {
        getSession().update(e);
        return e;
    }
    
    public List<TCMAllocationStatus> getDefaultNewAllocRecords(List<String> businessUnits) {
        if (businessUnits.isEmpty()) {
            throw new IllegalArgumentException("Business Unit can't be empty");
        }

        CriteriaBuilder b = getCriteriaBuilder();
        CriteriaQuery<TCMAllocationStatus> c = b.createQuery(TCMAllocationStatus.class);
        Root<TCMAllocationStatus> r = c.from(TCMAllocationStatus.class);

        Query<TCMAllocationStatus> q = getSession().createQuery(
                c.select(r).where(
                        b.equal(r.get("defaultForNewAllocation"), "T"),
                        r.get("businessUnit").in(businessUnits)
                )
        );

        logger.debug("sending query to store");
        logger.debug(q.getQueryString());

        return q.getResultList();
    }

    public TCMAllocationStatus getAllocationStatus(String title, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "title", title));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        return querySingle(TCMAllocationStatus.class, conditions);
    }
}
