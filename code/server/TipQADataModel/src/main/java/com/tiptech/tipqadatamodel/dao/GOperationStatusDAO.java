// LINT_TAG 1B16E57B8EC8DD220F5AA71843405883059A31B0E1F4F94E31945607FEA14DFB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;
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
 * @author Dhaivat
 */
@Repository(value = "GOperationStatusDAO")
@Transactional
public class GOperationStatusDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(GOperationStatusDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    //TODO: Convert into Dynamic module list
    @Transactional
    public List<String> getOperationStatusCodeListForIp(List<String> businessUnitList, String applyToModule) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> criteria = builder.createQuery(String.class);
        Root<GOperationStatus> root = criteria.from(GOperationStatus.class);
        criteria.select(root.get("statusCode")).where(
                builder.in(root.get("businessUnit")).value(businessUnitList),
                builder.equal(root.get("appliesToIp"), "T")
        );
        List<String> statusList = session.createQuery(criteria).getResultList();

        return statusList;
    }

    @Transactional
    public List<GOperationStatus> getOperationStatusList(List<String> buList, String applyToModule) {
        Session session = sessionFactory.getCurrentSession();
        return getOperationStatusList(session, buList, applyToModule);
    }

    public List<GOperationStatus> getOperationStatusList(Session session, List<String> buList, String applyToModule) {

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperationStatus> criteria = builder.createQuery(GOperationStatus.class);
        Root<GOperationStatus> root = criteria.from(GOperationStatus.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("rStatus"), "A"));
        switch(applyToModule) {
            case "IP":
                predicates.add(builder.equal(root.get("appliesToIp"), "T"));
                break;
            case "RI":
                predicates.add(builder.equal(root.get("appliesToRi"), "T"));
                break;
            case "AM":
                predicates.add(builder.equal(root.get("appliesToAm"), "T"));
                break;
            case "GT":
                predicates.add(builder.equal(root.get("appliesToGt"), "T"));
                break;
            default:
                break;
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("statusCode")));

        List<GOperationStatus> statusList = session.createQuery(criteria).getResultList();

        return statusList;
    }
}
