package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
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

/**
 * @author touhid
 */
@SuppressWarnings("SpringJavaInjectionPointsAutowiringInspection")
@Repository
@Transactional
public class TCMAllocationStatusDAO {
    private final static Logger logger = LogManager.getLogger(SupplierPerformanceRIQualityDAO.class);
    private final SessionFactory factory;

    @Autowired
    public TCMAllocationStatusDAO(SessionFactory f) {
        this.factory = f;
    }

    /**
     * @param u BusinessUnit
     * @return List<TCMAllocationStatus></>
     */
    public List<TCMAllocationStatus> getAllocRecords(List<String> u) {
        Session s = factory.getCurrentSession();
        CriteriaBuilder b = factory.getCriteriaBuilder();
        CriteriaQuery<TCMAllocationStatus> c = b.createQuery(TCMAllocationStatus.class);
        Root<TCMAllocationStatus> root = c.from(TCMAllocationStatus.class);

        c.select(root).where(b.in(root.get("businessUnit").in(u)));

        Query<TCMAllocationStatus> q = s.createQuery(c);

        logger.debug("sending query to store");
        logger.debug(q.getQueryString());

        return q.getResultList();
    }
}
