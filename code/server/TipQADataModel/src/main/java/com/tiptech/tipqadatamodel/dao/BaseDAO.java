// LINT_TAG 2E7533FD9CEAE73964ADF6820A72A49502D0C1E2192CA30B32F503B77DA39753
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import org.apache.commons.collections4.ListUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Order;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;

public class BaseDAO {
    
    @Autowired
    SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private NextIdGeneratorFactory nextIdGeneratorFactory;
    
    @Autowired
    ConnectionStats connectionStats;

    final static Logger logger = LogManager.getLogger(BaseDAO.class);

    private SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");
    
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

    public Boolean saveOrUpdate(Session session, Object object){
        Boolean isSuccess = false;
        try {
            session.saveOrUpdate(object);
            isSuccess = true;
        } catch (Exception e) {
            isSuccess = false;
            throw e;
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
            success = true;
        } catch (Exception e) {
            tx.rollback();
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }

    public boolean deleteObject(Object object, Session session) {
        session.delete(object);
        return true;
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
            throw e;
        } finally {
            session.close();
        }
        return success;
    }

    public boolean deleteObjects(List<? extends Object> objects, Session session) {
        for(Object object : objects) {
            session.delete(object);
        }
        return true;
    }

    public Boolean saveOrUpdateObjects(Session session, List<?> objects){
        for (Object object: objects) {
            session.saveOrUpdate(object);
        }
        return true;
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
        NULL, EQ, IN, LIKE, NE, NOT_IN, NOT_NULL, GE, GT, LE, LT,// NOT,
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

    public enum OrderType {
        ORDER_BY_ASC, ORDER_BY_DESC;
    }

    public static class OrderCondition {
        private OrderType orderType;
        private String fieldName;

        public OrderCondition(OrderType orderType, String fieldName) {
            this.orderType = orderType;
            this.fieldName = fieldName;
        }
    }

    private static Predicate getPredicate(QueryCondition queryCondition, CriteriaBuilder builder, Root root) {
        Comparable comparable;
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
            case GE:
                comparable = ( Comparable ) queryCondition.fieldValue;
                return builder.greaterThanOrEqualTo(root.get(queryCondition.fieldName), comparable);
            case GT:
                comparable = ( Comparable ) queryCondition.fieldValue;
                return builder.greaterThan(root.get(queryCondition.fieldName), comparable);
            case LE:
                comparable = ( Comparable ) queryCondition.fieldValue;
                return builder.lessThanOrEqualTo(root.get(queryCondition.fieldName), comparable);
            case LT:
                comparable = ( Comparable ) queryCondition.fieldValue;
                return builder.lessThan(root.get(queryCondition.fieldName), comparable);
            default:
                return null;
        }
    }

    public String getInClause(String property, List<?> values) {
        StringBuilder sql = new StringBuilder();
        sql.append(" ( \n");
        for (List<?> chunkList: ListUtils.partition(values, 999)) {
            sql.append(" "+ property +" IN (" + StringUtils.join(chunkList, ",") + ") OR \n");
        }
        sql.append(" 1 = 2 \n");   //We need this to handle the OR for last statement in above for loop
        sql.append(" ) \n");
        return sql.toString();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, session).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, Session session) {
        return createQuery(domain, conditions, session).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, orders, session).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders, Session session) {
        return createQuery(domain, conditions, orders, session).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, int maxLimit) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, session).setMaxResults(maxLimit).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, Session session, int maxLimit) {
        return createQuery(domain, conditions, session).setMaxResults(maxLimit).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders, int maxLimit) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, orders, session).setMaxResults(maxLimit).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders, Session session, int maxLimit) {
        return createQuery(domain, conditions, orders, session).setMaxResults(maxLimit).getResultList();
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

    private <T> org.hibernate.query.Query<T> createQuery(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<T> criteria = builder.createQuery(domain);
        Root<T> root = criteria.from(domain);
        List<Predicate> predicates = new ArrayList<>(conditions.size());
        List<Order> sortBy = new ArrayList<>(orders.size());

        for (QueryCondition condition: conditions) {
            predicates.add(getPredicate(condition, builder, root));
        }

        for(OrderCondition order: orders) {
            if(order.orderType.equals(OrderType.ORDER_BY_ASC)) {
                sortBy.add(builder.asc(root.get(order.fieldName)));
            } else {
                sortBy.add(builder.desc(root.get(order.fieldName)));
            }
        }

        if(sortBy.size() > 0) {
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()]))).orderBy(sortBy);
        } else {
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        }

        return session.createQuery(criteria);
    }

/*
    public void saveNext(ZNextId zNextId, Session session) {
        //session.saveOrUpdate(zNextId);
    }
*/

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

    public List<Object[]> getQueryResultFromERP(SQLQuery query, Date lastRan, AgentInfoDTO agentInfo) {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        String databaseType = (interfaceProfile == null) ? null : interfaceProfile.getInterfaceDbType();
        if("MSSQL".equals(databaseType)) {
            String lastRanString = dateFormatter.format(lastRan);
            query.setParameter("lastRan", lastRanString);
        } else {
            query.setParameter("lastRan", lastRan);
        }
        return query.list();
    }

    public List<Object[]> getQueryResultFromERP(SQLQuery query, Map<String, Object> queryParams, AgentInfoDTO agentInfo) {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        String databaseType = (interfaceProfile == null) ? null : interfaceProfile.getInterfaceDbType();
        for(String queryParamName : queryParams.keySet()) {
            Object queryParam = queryParams.get(queryParamName);
            if("MSSQL".equals(databaseType) && (queryParam instanceof Date)) {
                String dateString = dateFormatter.format((Date)queryParam);
                query.setParameter(queryParamName, dateString);
            } else {
                query.setParameter(queryParamName, queryParam);
            }
        }
        return query.list();
    }

    public Boolean saveObjects(List<? extends Object> objects){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (Object object: objects) {
                session.save(object);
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

    public <T> List<Object[]> rawQueryList(String sql, Map<String, Object> parameters, String inQueryParameterName, List<T> inQueryParameterList) {
        Session session = sessionFactory.getCurrentSession();
        return rawQueryList(session, sql, parameters, inQueryParameterName, inQueryParameterList);
    }

    public <T> List<Object[]> rawQueryList(Session session, String sql, Map<String, Object> parameters, String inQueryParameterName, List<T> inQueryParameterList) {
        List<Object[]> response = new ArrayList<>();
        List<Object> currentInQueryParameterList = new ArrayList<>();
        for(T object : inQueryParameterList) {
            currentInQueryParameterList.add(object);
            if(currentInQueryParameterList.size() == 900) {
                NativeQuery query = createQuery(session, sql, parameters, inQueryParameterName, currentInQueryParameterList);
                response.addAll(query.list());
                currentInQueryParameterList.clear();
            }
        }
        if(!currentInQueryParameterList.isEmpty()) {
            NativeQuery query = createQuery(session, sql, parameters, inQueryParameterName, currentInQueryParameterList);
            response.addAll(query.list());
        }
        return response;
    }

    private NativeQuery createQuery(Session session, String sql, Map<String, Object> parameters, String inQueryParameterName, List<Object> inQueryParameterList) {
        NativeQuery query = session.createNativeQuery(sql);
        for(String key : parameters.keySet()) {
            query.setParameter(key, parameters.get(key));
        }
        query.setParameterList(inQueryParameterName, inQueryParameterList);
        return query;
    }

    public void setComparisonConditionForNumericField(List<QueryCondition> conditions, String fieldName, String value) {
        try {
            value = value.replaceAll("\\s+","");
            if (value.length() <= 2) {
                conditions.add(new QueryCondition(ConditionType.EQ, fieldName, new BigDecimal(value)));
            } else {
                String compSymbol = "";
                String firstOne = value.substring(0, 1);
                String firstTwo = value.substring(0, 2);
                String lastOne = value.substring(value.length() - 1);
                String lastTwo = value.substring(value.length() - 2);
                BigDecimal newValue = new BigDecimal(0);

                if (isComparisonSymbol(firstTwo)) {
                    compSymbol = firstTwo;
                    newValue =  new BigDecimal(value.substring(2));
                } else if (isComparisonSymbol(firstOne)) {
                    compSymbol = firstOne;
                    newValue =  new BigDecimal(value.substring(1));
                } else if (isComparisonSymbol(lastTwo)) {
                    compSymbol = lastTwo;
                    newValue =  new BigDecimal(value.substring(0, value.length() - 2));
                } else if (isComparisonSymbol(lastOne)) {
                    compSymbol = lastOne;
                    newValue =  new BigDecimal(value.substring(0, value.length() - 1));
                } else {
                    compSymbol = null;
                }

                if (compSymbol != null) {
                    switch (compSymbol) {
                        case "=" -> conditions.add(new QueryCondition(ConditionType.EQ, fieldName, newValue));
                        case ">" -> conditions.add(new QueryCondition(ConditionType.GT, fieldName, newValue));
                        case "<" -> conditions.add(new QueryCondition(ConditionType.LT, fieldName, newValue));
                        case ">=", "=>" -> conditions.add(new QueryCondition(ConditionType.GE, fieldName, newValue));
                        case "<=", "=<" -> conditions.add(new QueryCondition(ConditionType.LE, fieldName, newValue));
                    }
                } else {
                    conditions.add(new QueryCondition(ConditionType.EQ, fieldName, new BigDecimal(value)));
                }
            }
        } catch (NumberFormatException e) {
            logger.error("Number Format Exception: " + e.getMessage());
        }
    }

    private boolean isComparisonSymbol(String symbol) {
        final List<String> compSymbols = Arrays.asList(">", ">=", "=>", "<", "<=", "=<", "=");
        return compSymbols.contains(symbol);
    }

    @Transactional
    public <T> List<T> queryCode(Class<T> domain, List<String> businessUnitList, String propertyName, String value) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, propertyName, value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<T> result = queryList(domain, conditions);
        return result;
    }
}
