// LINT_TAG 7E5646CA19B2B225F49AA0FC08AC9443269E101E421A2DB0BEC1BEB410D74453
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ServiceRegistry;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import java.util.Objects;

/**
 * @author touhid
 */
@Service
@Transactional
public class ServiceRegistryDAO {
    private final static Logger logger = LogManager.getLogger(ServiceRegistryDAO.class);
    private static long contextStartsAt;
    private final SessionFactory sessionFactory;

    @Autowired
    public ServiceRegistryDAO(SessionFactory sessionFactory) {
        contextStartsAt = new Date().getTime();
        this.sessionFactory = sessionFactory;
    }

    public long registerNode(String ip, int port) {
        long time;
        long generatedId;
        ServiceRegistry entity;
        Session session;

        time = contextStartsAt;
        generatedId = new BigDecimal(time + ip.replaceAll("[.]", "") + port).longValue();

        entity = new ServiceRegistry();
        entity.setId(generatedId);
        entity.setIpAddress(ip);
        entity.setPortAddress(port);
        entity.setCreatedAt(time);
        entity.setUpdatedAt(time);

        session = sessionFactory.getCurrentSession();
        session.save(entity);

        return entity.getId();
    }

    public long renewNode(long id) {
        Session session;
        ServiceRegistry entity;
        long time;

        session = sessionFactory.getCurrentSession();
        entity = session.get(ServiceRegistry.class, id);

        if (Objects.isNull(entity)) {
            return 0L;
        }

        time = new Date().getTime();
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
                        criteriaBuilder.lessThan(root.get("updatedAt"), lowerBound)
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
