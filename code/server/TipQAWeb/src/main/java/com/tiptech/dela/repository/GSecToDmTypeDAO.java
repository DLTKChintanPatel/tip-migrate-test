package com.tiptech.dela.repository;

import com.tiptech.tipqadatamodel.domain.GSecToDmType;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 * DAO for G_SEC_TO_DM_TYPE — DM Type Security Group Relations.
 * Used by DelaPermissionFilterService (Rule 6 / JMW-0003) to build
 * a per-request deny set of DM Type codes for the user's security groups.
 *
 * Intentionally placed in TipQAWeb (com.tiptech.dela.repository) rather than
 * TipQADataModel to avoid impacting TipQADataModel's test suite.
 * Does not extend BaseDAO (package-private sessionFactory) — injects SessionFactory directly.
 *
 * @author Ramesh Kumar S
 */
@Repository("GSecToDmTypeDAO")
@Transactional
public class GSecToDmTypeDAO {

    @Autowired
    private SessionFactory sessionFactory;

    /**
     * Returns all G_SEC_TO_DM_TYPE rows for the given security groups and business units.
     * Returns an empty list if either input is null or empty (safe default — no rows = allow all).
     */
    @Transactional(readOnly = true)
    public List<GSecToDmType> getSecToDmTypeForSecurityGroups(
            List<String> securityGroups, List<String> businessUnits) {

        if (securityGroups == null || securityGroups.isEmpty()
                || businessUnits == null || businessUnits.isEmpty()) {
            return new ArrayList<>();
        }

        Session session = sessionFactory.getCurrentSession();
        String hql = "FROM GSecToDmType s " +
                     "WHERE s.securityGroup IN (:securityGroups) " +
                     "AND s.businessUnit IN (:businessUnits)";
        Query<GSecToDmType> query = session.createQuery(hql, GSecToDmType.class);
        query.setParameterList("securityGroups", securityGroups);
        query.setParameterList("businessUnits", businessUnits);
        return query.getResultList();
    }
}
