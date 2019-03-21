package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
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
@Repository(value = "TCMAllocationStatusDAO")
@Transactional
public class TCMAllocationStatusDAO {
    private final static Logger logger = LogManager.getLogger(SupplierPerformanceRIQualityDAO.class);
    @Autowired
    private SessionFactory factory;

    public List<TCMAllocationStatus> getAllocRecords(String businessUnit) {
        Session session = factory.getCurrentSession();
        CriteriaBuilder builder = factory.getCriteriaBuilder();
        CriteriaQuery<TCMAllocationStatus> criteria = builder.createQuery(TCMAllocationStatus.class);
        Root<TCMAllocationStatus> root = criteria.from(TCMAllocationStatus.class);

        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        return session.createQuery(criteria).getResultList();
    }
}
