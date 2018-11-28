// LINT_TAG 64B9C32F6AEA66261CFA33C117BF680B30AC025040347A3DF5858749C10EDCB
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiCriteria;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository(value = "RiCriteriaDAO")
@Transactional
public class RiCriteriaDAO {

    final static Logger logger = LogManager.getLogger(RiCriteriaDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public RiCriteria getRiCriteria(long critSn, long critRev, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);

        final List<Predicate> predicates = new ArrayList<>(4);
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("critSn"), critSn));
        predicates.add(builder.equal(root.get("critRev"), critRev));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<RiCriteria> critList = session.createQuery(criteria).getResultList();

        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }

}
