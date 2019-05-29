// LINT_TAG 58BADD8814D931CB0D9E995E0196CAA03707BD54E88D7D213E91DAB6C3B8B9D4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ServiceRegistry;
import com.tiptech.tipqadatamodel.util.NodeStatus;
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
import java.util.Date;
import java.util.List;
import java.util.Objects;

/**
 * @author touhid
 */
@Repository(value = "ServiceRegistryDAO")
@Transactional
public class ServiceRegistryDAO {
    private final static Logger logger = LogManager.getLogger(ServiceRegistryDAO.class);
    private final SessionFactory sessionFactory;

    @Autowired
    public ServiceRegistryDAO(
            SessionFactory sessionFactory
    ) {
        this.sessionFactory = sessionFactory;
    }

    public String registerNode() {
        String generatedId;
        ServiceRegistry entity;
        Session session;

        generatedId = NodeStatus.getNodeId();

        entity = new ServiceRegistry();
        entity.setId(generatedId);
        entity.setCreatedAt(NodeStatus.isAliveSince());
        entity.setUpdatedAt(NodeStatus.isAliveSince());

        session = sessionFactory.getCurrentSession();
        session.save(entity);

        return entity.getId();
    }

    public Date renewNode(String id) {
        Session session;
        ServiceRegistry entity;
        Date time;

        session = sessionFactory.getCurrentSession();
        entity = session.get(ServiceRegistry.class, id);

        if (Objects.isNull(entity)) {
            throw new IllegalArgumentException();
        }

        time = new Date();
        entity.setUpdatedAt(time);
        session.update(entity);

        return time;
    }

    public List<ServiceRegistry> getOrphanNodes(int delMinutes) {
        long lowerBound;
        CriteriaBuilder criteriaBuilder;
        CriteriaQuery<ServiceRegistry> criteriaQuery;
        Root<ServiceRegistry> root;
        Query<ServiceRegistry> query;
        Session session;

        lowerBound = new Date().getTime() - delMinutes * 60000;

        criteriaBuilder = sessionFactory.getCriteriaBuilder();
        criteriaQuery = criteriaBuilder.createQuery(ServiceRegistry.class);
        root = criteriaQuery.from(ServiceRegistry.class);

        session = sessionFactory.getCurrentSession();
        query = session.createQuery(
                criteriaQuery.select(root).where(
                        criteriaBuilder.lessThan(root.get("updatedAt"), new Date(lowerBound))
                )
        );

        logger.debug(query.getQueryString());
        return query.getResultList();
    }

    public List<ServiceRegistry> getSiblings(String nodeId) {
        CriteriaBuilder criteriaBuilder;
        CriteriaQuery<ServiceRegistry> criteriaQuery;
        Root<ServiceRegistry> root;
        Query<ServiceRegistry> query;
        Session session;

        criteriaBuilder = sessionFactory.getCriteriaBuilder();
        criteriaQuery = criteriaBuilder.createQuery(ServiceRegistry.class);
        root = criteriaQuery.from(ServiceRegistry.class);

        session = sessionFactory.getCurrentSession();
        query = session.createQuery(
                criteriaQuery.select(root).where(
                        criteriaBuilder.notEqual(root.get("id"), nodeId)
                )
        );

        logger.debug(query.getQueryString());
        return query.getResultList();
    }

    public void removeNodes(List<ServiceRegistry> nodes) {
        Session session;

        if (nodes.isEmpty()) {
            return;
        }

        session = sessionFactory.getCurrentSession();
        for (ServiceRegistry node : nodes) {
            session.delete(node);
        }
    }
}
