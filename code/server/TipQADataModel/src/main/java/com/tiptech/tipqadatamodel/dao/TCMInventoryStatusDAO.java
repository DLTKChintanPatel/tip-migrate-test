// LINT_TAG BA735F2993AE002BCB96C8EE7E3BFDA694E39EB030DFFF859F451BE29127D7D4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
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

@SuppressWarnings("SpringJavaInjectionPointsAutowiringInspection")
@Repository
@Transactional
public class TCMInventoryStatusDAO extends BaseDAO {
    private static final Logger logger = LogManager.getLogger(SupplierPerformanceRIQualityDAO.class);
    private final SessionFactory factory;

    @Autowired
    public TCMInventoryStatusDAO(SessionFactory factory) {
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

    public List<TCMInventoryStatus> getInventoryRecords(List<String> businessUnits, boolean active) {
        if (businessUnits.isEmpty()) {
            throw new IllegalArgumentException("Business Unit can't be empty");
        }

        CriteriaBuilder b = getCriteriaBuilder();
        CriteriaQuery<TCMInventoryStatus> c = b.createQuery(TCMInventoryStatus.class);
        Root<TCMInventoryStatus> r = c.from(TCMInventoryStatus.class);

        Query<TCMInventoryStatus> q = getSession().createQuery(
                c.select(r).where(
                        b.equal(r.get("active"), active ? "A" : "I"),
                        r.get("businessUnit").in(businessUnits)
                )
        );

        logger.debug("sending query to store");
        logger.debug(q.getQueryString());

        return q.getResultList();
    }

    public TCMInventoryStatus getByPk(long id) {
        return getSession().get(TCMInventoryStatus.class, id);
    }

    public TCMInventoryStatus create(TCMInventoryStatus e) {
        getSession().save(e);
        return e;
    }

    public TCMInventoryStatus update(TCMInventoryStatus e) {
        getSession().update(e);
        return e;
    }
    
    public List<TCMInventoryStatus> getInventoryStatusByStatusType(String statusType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if(statusType != null && !statusType.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.EQ, "status", statusType));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "active", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TCMInventoryStatus.class, conditions);
    }
    
    public List<TCMInventoryStatus> getDefaultNewInventoryStatus(List<String> businessUnitList, String status) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defaultForNew", "T"));
        conditions.add(new QueryCondition(ConditionType.EQ, "status", status));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(TCMInventoryStatus.class, conditions);
    }
}
