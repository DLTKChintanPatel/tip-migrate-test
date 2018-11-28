// LINT_TAG 2C73F82BC6747B27F47797E53DBC82FAD38F63B9F8BDD0662C51E1D48D6FBC27
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiCriteria;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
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
    
    public RiCriteria getRiCriteria(long critSn, long critRev, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("critSn"), critSn),
                builder.equal(root.get("critRev"), critRev)
        );
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();
        
        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }
    
}
