// LINT_TAG 5EFC21CE2BF206DCCFC117BE8C5CE4F4BAC777DC8030B16A9CFC1494717529D5
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.MessageJob;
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
import java.util.UUID;

/**
 * @author touhid
 */
@Repository
@Transactional
public class MessageJobDAO {
    private final static Logger logger = LogManager.getLogger(MessageJobDAO.class);

    private final SessionFactory sessionFactory;

    @Autowired
    public MessageJobDAO(
            SessionFactory sessionFactory
    ) {
        this.sessionFactory = sessionFactory;
    }

    public List<MessageJob> getPendingJobs(long nodeId) {
        CriteriaBuilder criteriaBuilder;
        CriteriaQuery<MessageJob> criteriaQuery;
        Root<MessageJob> root;
        Query<MessageJob> query;
        Session session;

        criteriaBuilder = sessionFactory.getCriteriaBuilder();
        criteriaQuery = criteriaBuilder.createQuery(MessageJob.class);
        root = criteriaQuery.from(MessageJob.class);

        session = sessionFactory.getCurrentSession();
        query = session.createQuery(
                criteriaQuery.select(root).where(
                        criteriaBuilder.equal(root.get("nodeId"), nodeId)
                )
        );

        logger.debug(query.getQueryString());
        return query.getResultList();
    }

    public String enqueue(MessageJob job) {
        Session session;

        job.setId(UUID.randomUUID().toString());

        session = sessionFactory.getCurrentSession();
        session.save(job);
        return job.getId();
    }

    public void completeJob(String id) {
        Session session;
        MessageJob job;

        job = MessageJob.withID(id);
        session = sessionFactory.getCurrentSession();

        session.delete(job);
    }
}
