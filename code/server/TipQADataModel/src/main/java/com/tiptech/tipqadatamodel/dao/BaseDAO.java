// LINT_TAG A14BA3041C5A06EE0807DD8A2D8FB0FAA2DB8C7EAF3B0BBE8538C6C48788025D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

public class BaseDAO {
    
    @Autowired
    SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private NextIdGeneratorFactory nextIdGeneratorFactory;
    
    @Autowired
    ConnectionStats connectionStats;
    
    public ZNextId getNext(String tableName, String businessUnit, String fieldId) {
        return getNext(tableName, businessUnit, fieldId, 1);
    }
    
    public synchronized ZNextId getNext(String tableName, String businessUnit, String fieldId, long anIncrement) {
        NextIdGenerator nextIdGenerator = nextIdGeneratorFactory.getNextIdGenerator(tableName, businessUnit, fieldId);
        StatelessSession mySession = sessionFactory.openStatelessSession();
        ZNextId zNextId = nextIdGenerator.getNext(mySession, anIncrement);
        return zNextId;
    }
    
    public Boolean saveOrUpdate(Object object){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(object); 
            tx.commit(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            }
            throw e; 
        } finally {
            session.close();
        }
        return isSuccess;
    }
    
    public Boolean saveObject(Object object){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.save(object); 
            tx.commit(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            isSuccess = false;
            throw e; 
        } finally {
            session.close();
        }
        return isSuccess;
    }
    
    public boolean deleteObject(Object object) {
        Transaction tx = null;
        boolean success = true;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(object);
            tx.commit();
            session.close();
            success = true;
        } catch (Exception e) {
            tx.rollback();
            success = false;
            session.close();
            throw e;
        } finally {
            session.close();
        }
        return success;
    }
    
    public boolean deleteObjects(List<? extends Object> objects) {
        Transaction tx = null;
        boolean success = true;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(Object object : objects) {
                session.delete(object);
            }
            tx.commit();
            success = true;
        } catch (Exception e) {
            tx.rollback();
            success = false;
            session.close();
            throw e;
        } finally {
            session.close();
        }
        return success;
    }

    public Boolean saveOrUpdateObjects(List<? extends Object> objects){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (Object object: objects) {
                session.saveOrUpdate(object);
            }
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public enum ConditionType {
        NULL, EQ, IN, LIKE, NE, NOT_IN, NOT_NULL //, GE, GT, LE, LT, NOT,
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
            case NE:
                return builder.notEqual(root.get(queryCondition.fieldName), queryCondition.fieldValue);
            case IN:
                return builder.in(root.get(queryCondition.fieldName)).value(queryCondition.fieldValue);
            case LIKE:
                return builder.like(root.get(queryCondition.fieldName), queryCondition.fieldValue.toString());
            case NULL:
                return builder.isNull(root.get(queryCondition.fieldName));
            case NOT_IN:
               return builder.not(root.get(queryCondition.fieldName).in(queryCondition.fieldValue));
            case NOT_NULL:
                return builder.isNotNull(root.get(queryCondition.fieldName));
            default:
                return null;
        }
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, session).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, Session session) {
        return createQuery(domain, conditions, session).getResultList();
    }

    public <T> T querySingle(Class<T> domain, List<QueryCondition> conditions) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, session).uniqueResult();
    }
    
    public <T> T querySingle(Session session, Class<T> domain, List<QueryCondition> conditions) {
        return createQuery(domain, conditions, session).uniqueResult();
    }

    private <T> org.hibernate.query.Query<T> createQuery(Class<T> domain, List<QueryCondition> conditions, Session session) {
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
/*    
    public void saveNext(ZNextId zNextId, Session session) {
        //session.saveOrUpdate(zNextId);
    }
*/

    public Boolean saveOrUpdateWithoutTransaction(Object object){
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try  {
            session.saveOrUpdate(object);
            isSuccess = true;
        } catch (Exception e) {

            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    @Transactional
    public Boolean updateOrSaveObject(Object object) {
        Boolean isSuccess = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            session.saveOrUpdate(object);
            tx.commit();
            isSuccess = true;
        }catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

}
