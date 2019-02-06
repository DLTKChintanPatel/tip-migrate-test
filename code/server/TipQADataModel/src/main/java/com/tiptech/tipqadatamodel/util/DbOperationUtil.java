// LINT_TAG 867A4084AF53DF49BBEB23AF6BCDA37668E13E88ED1BB2BC182E981F68B8B41B
package com.tiptech.tipqadatamodel.util;

import org.hibernate.Session;
import org.hibernate.Transaction;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

public class DbOperationUtil {
    public enum ConditionType {
        EQ, IN, GE, GT, LE, LT, NOT, NE
    }

    public static class QueryCondition {
        private ConditionType conditionType;
        private String fieldName;
        private Object fieldValue;

        public QueryCondition(ConditionType conditionType, String fieldName, Object fieldValue) {
            this.conditionType = conditionType;
            this.fieldName = fieldName;
            this.fieldValue = fieldValue;
        }
    }

    private static Predicate getPredicate(QueryCondition queryCondition, CriteriaBuilder builder, Root root) {
        switch (queryCondition.conditionType) {
            case EQ:
                return builder.equal(root.get(queryCondition.fieldName), queryCondition.fieldValue);
            case IN:
                return builder.in(root.get(queryCondition.fieldName)).value(queryCondition.fieldValue);
            default:
                return null;
        }
    }

    public static <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, Session session) {
        return createQuery(domain, conditions, session).getResultList();
    }

    public static <T> T querySingle(Class<T> domain, List<QueryCondition> conditions, Session session) {
        return createQuery(domain, conditions, session).uniqueResult();
    }

    public static <T> org.hibernate.query.Query<T> createQuery(Class<T> domain, List<QueryCondition> conditions, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<T> criteria = builder.createQuery(domain);
        Root<T> root = criteria.from(domain);
        List<Predicate> predicates = new ArrayList<>(conditions.size());

        for (QueryCondition condition: conditions) {
            predicates.add(getPredicate(condition, builder, root));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria);
    }

    public static void saveOrUpdateEntity(Object entity, Session session, int timeout) throws Exception {
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(timeout);
            session.saveOrUpdate(entity);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }

    public static void saveOrUpdateEntity(Object entity, Session session) throws Exception {
        final int DEFAULT_TIMEOUT = 1000;
        saveOrUpdateEntity(entity, session, DEFAULT_TIMEOUT);
    }

    public static void saveOrUpdateEntities(List<Object> entities, Session session, int timeout) throws Exception {
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(timeout);
            for (Object entity: entities) {
                session.saveOrUpdate(entity);
            }
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }

    public static void saveOrUpdateEntities(List<Object> entities, Session session) throws Exception {
        final int DEFAULT_TIMEOUT = 1000;
        saveOrUpdateEntities(entities, session, DEFAULT_TIMEOUT);
    }
}
