// LINT_TAG D228C034705D2EC27F3C5A606174D1D52CEC88C68E82712DADE3DD2175EB88BC
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.MessageJob;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
@Repository(value = "MessageJobDAO")
@Transactional
public class MessageJobDAO {
    private final static Logger logger = LogManager.getLogger(MessageJobDAO.class);

    private final SessionFactory sessionFactory;

    @Autowired
    DateUtils dateUtils;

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
        job.setCreatedAt(dateUtils.getCurrentUTCDate());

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
