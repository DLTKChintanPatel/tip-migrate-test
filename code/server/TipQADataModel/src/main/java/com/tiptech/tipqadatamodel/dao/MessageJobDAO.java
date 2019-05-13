// LINT_TAG FF9C4683614A4C7F56C7C24DA5E85D86928B923837EBD582D6900CB23459280F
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
import java.util.Date;
import java.util.List;
import java.util.UUID;

/**
 * @author touhid
 */
@Repository(value = "MessageJobDAO")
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

    public List<MessageJob> getPendingJobs(String nodeId) {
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
        job.setCreatedAt(new Date().getTime());

        session = sessionFactory.getCurrentSession();
        session.save(job);
        return job.getId();
    }

    public void completeJob(String id) {
        Session session;
        MessageJob job;

        job = new MessageJob(id);
        session = sessionFactory.getCurrentSession();

        session.delete(job);
    }
}
