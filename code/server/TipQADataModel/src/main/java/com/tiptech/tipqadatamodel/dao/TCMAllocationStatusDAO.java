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

@SuppressWarnings("SpringJavaInjectionPointsAutowiringInspection")
@Repository
@Transactional
public class TCMAllocationStatusDAO {
    private static final Logger l = LogManager.getLogger(SupplierPerformanceRIQualityDAO.class);
    private final SessionFactory sf;

    @Autowired
    public TCMAllocationStatusDAO(SessionFactory sf) {
        this.sf = sf;
    }

    public Session getSession() {
        Session s = sf.getCurrentSession();
        if (!s.isConnected()) {
            return sf.openSession();
        }

        return s;
    }

    public CriteriaBuilder getCriteriaBuilder() {
        return sf.getCriteriaBuilder();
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
                        b.equal(r.get("active"), active),
                        r.get("businessUnit").in(businessUnits)
                )
        );

        l.debug("sending query to store");
        l.debug(q.getQueryString());

        return q.getResultList();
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
}
