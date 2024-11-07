// LINT_TAG 7890AD2DE81C3C0F553397CB96FE349979AF9331E6C5275BD860A21694DCCF9
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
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
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Order;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Expression;

import java.io.IOException;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

public class BaseDAO {
    
    @Autowired
    SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private NextIdGeneratorFactory nextIdGeneratorFactory;
    
    @Autowired
    ConnectionStats connectionStats;

    @Autowired
    UtilDAO utilDAO;

    final static Logger logger = LogManager.getLogger(BaseDAO.class);

    private SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");

    public ObjectMapper objectMapper = new ObjectMapper();
    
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
        if (session != null) {
            for (Object object: objects) {
                session.saveOrUpdate(object);
            }
            return true;
        } else {
            return saveOrUpdateObjects(objects);
        }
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
        NULL, EQ, IN, LIKE, NE, NOT_IN, NOT_NULL, GE, GT, LE, LT, ILIKE, IEQ, BETWEEN// NOT,
    }

    public static class QueryCondition {
        private ConditionType conditionType;
        private String fieldName;

        private String compositeKeyFieldName;
        private Object fieldValue;
        private Object fieldValue2;

        public QueryCondition(ConditionType conditionType, String fieldName, Object fieldValue) {
            this.conditionType = conditionType;
            this.fieldName = fieldName;
            this.fieldValue = fieldValue;
            this.compositeKeyFieldName = null;
        }

        public QueryCondition(ConditionType conditionType, String fieldName, Object fieldValue, Object fieldValue2) {
            this.conditionType = conditionType;
            this.fieldName = fieldName;
            this.fieldValue = fieldValue;
            this.fieldValue2 = fieldValue2;
            this.compositeKeyFieldName = null;
        }

        public QueryCondition(ConditionType conditionType, String fieldName, Object fieldValue, Object fieldValue2, String compositeKeyFieldName) {
            this.conditionType = conditionType;
            this.fieldName = fieldName;
            this.fieldValue = fieldValue;
            this.fieldValue2 = fieldValue2;
            this.compositeKeyFieldName = compositeKeyFieldName;
        }

        public QueryCondition(ConditionType conditionType, String fieldName, Object fieldValue, String compositeKeyFieldName) {
            this.conditionType = conditionType;
            this.fieldName = fieldName;
            this.fieldValue = fieldValue;
            this.compositeKeyFieldName = compositeKeyFieldName;
        }
    }

    public enum OrderType {
        ORDER_BY_ASC, ORDER_BY_DESC;
    }

    public enum GroupCondtionOperationType {
        AND, OR
    }

    public static class GroupQueryCondition {
        private GroupCondtionOperationType groupConditionOperationType;
        private List<QueryCondition> conditions;

        public GroupQueryCondition(GroupCondtionOperationType groupCondtionOperationType, List<QueryCondition> conditions) {
            this.groupConditionOperationType = groupCondtionOperationType;
            if(conditions != null) {
                this.conditions = conditions;
            } else {
                this.conditions = new ArrayList<>();
            }
        }

        public void addConditionToTheGroup(QueryCondition condition) {
            if(this.conditions == null) {
                this.conditions = new ArrayList<>();
            }
            this.conditions.add(condition);
        }
    }

    public static class OrderCondition {
        private OrderType orderType;
        private String fieldName;

        private String compositeKeyFieldName;

        public OrderCondition(OrderType orderType, String fieldName) {
            this.orderType = orderType;
            this.fieldName = fieldName;
        }

        public OrderCondition(OrderType orderType, String fieldName, String compositeKeyFieldName) {
            this.orderType = orderType;
            this.fieldName = fieldName;
            this.compositeKeyFieldName = compositeKeyFieldName;
        }
    }

    public static Predicate getPredicate(QueryCondition queryCondition, CriteriaBuilder builder, Root root) {
        Comparable comparable, comparable2;
        switch (queryCondition.conditionType) {
            case EQ:
                return builder.equal(getExpressionConsideringCompositeId(queryCondition, root), queryCondition.fieldValue);
            case NE:
                return builder.notEqual(getExpressionConsideringCompositeId(queryCondition, root), queryCondition.fieldValue);
            case IN:
                return builder.in(getExpressionConsideringCompositeId(queryCondition, root)).value(queryCondition.fieldValue);
            case LIKE:
                return builder.like(getExpressionConsideringCompositeId(queryCondition, root), queryCondition.fieldValue.toString());
            case NULL:
                return builder.isNull(getExpressionConsideringCompositeId(queryCondition, root));
            case NOT_IN:
               return builder.not(getExpressionConsideringCompositeId(queryCondition, root).in(queryCondition.fieldValue));
            case NOT_NULL:
                return builder.isNotNull(getExpressionConsideringCompositeId(queryCondition, root));
            case GE:
                comparable = ( Comparable ) queryCondition.fieldValue;
                return builder.greaterThanOrEqualTo(getExpressionConsideringCompositeId(queryCondition, root), comparable);
            case GT:
                comparable = ( Comparable ) queryCondition.fieldValue;
                return builder.greaterThan(getExpressionConsideringCompositeId(queryCondition, root), comparable);
            case LE:
                comparable = ( Comparable ) queryCondition.fieldValue;
                return builder.lessThanOrEqualTo(getExpressionConsideringCompositeId(queryCondition, root), comparable);
            case LT:
                comparable = ( Comparable ) queryCondition.fieldValue;
                return builder.lessThan(getExpressionConsideringCompositeId(queryCondition, root), comparable);
            case ILIKE:
                return builder.like(builder.lower(getExpressionConsideringCompositeId(queryCondition, root)), queryCondition.fieldValue.toString().toLowerCase());
            case IEQ:
                return builder.equal(builder.lower(getExpressionConsideringCompositeId(queryCondition, root)), queryCondition.fieldValue.toString().toLowerCase());
            case BETWEEN:
                comparable = ( Comparable ) queryCondition.fieldValue;
                comparable2 = ( Comparable ) queryCondition.fieldValue2;
                return builder.between(getExpressionConsideringCompositeId(queryCondition, root), comparable, comparable2);
            default:
                return null;
        }
    }

    private static Expression getExpressionConsideringCompositeId(QueryCondition queryCondition, Root root) {
        if(queryCondition.compositeKeyFieldName != null) {
            return root.get(queryCondition.compositeKeyFieldName).get(queryCondition.fieldName);
        } else {
            return root.get(queryCondition.fieldName);
        }
    }

    public String getInClause(String property, List<?> values) {
        StringBuilder sql = new StringBuilder();
        sql.append(" ( \n");
        if(property != null && values!= null && !values.isEmpty()) {
            for (List<?> chunkList: ListUtils.partition(values, 999)) {
                sql.append(" "+ property +" IN (" + StringUtils.join(chunkList, ",") + ") OR \n");
            }
            sql.append(" 1 = 2 \n");   //We need this to handle the OR for last statement in above for loop
        } else {
            sql.append(" 1 = 1 \n");
        }
        sql.append(" ) \n");
        return sql.toString();
    }

    public String getPartNumberInnerJoinSQL(String partNumberColOfBaseTable) {
        return " join G_ITEM_MASTER PART on "  + partNumberColOfBaseTable + " = PART.PART_NUMBER and PART.BUSINESS_UNIT in " +
                "(:buList) AND PART.SERIAL_NUMBER_UNIQUENESS = 'S' \n";
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions,  List<OrderCondition> orders, List<GroupQueryCondition> groupQueryConditionsList) {
        Session session = sessionFactory.getCurrentSession();
        if(orders != null && orders.size() > 0) {
            return createQuery(domain, conditions, orders, session, groupQueryConditionsList).getResultList();
        } else {
            return createQuery(domain, conditions, session, groupQueryConditionsList).getResultList();
        }
    }
    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, session).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, Session session, List<OrderCondition> orders, List<GroupQueryCondition> groupQueryConditionsList) {
        if(orders != null && orders.size() > 0) {
            return createQuery(domain, conditions, orders, session, groupQueryConditionsList).getResultList();
        } else {
            return createQuery(domain, conditions, session, groupQueryConditionsList).getResultList();
        }
    }
    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, Session session) {
        return createQuery(domain, conditions, session).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, orders, session, null).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders, Session session) {
        return createQuery(domain, conditions, orders, session, null).getResultList();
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
        return createQuery(domain, conditions, orders, session, null).setMaxResults(maxLimit).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders, Session session, int maxLimit) {
        return createQuery(domain, conditions, orders, session, null).setMaxResults(maxLimit).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders,
                                 List<GroupQueryCondition> groupQueryConditions, int maxLimit) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, orders, session, groupQueryConditions).setMaxResults(maxLimit).getResultList();
    }

    public <T> List<T> queryList(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders, Session session,
                                 List<GroupQueryCondition> groupQueryConditions, int maxLimit) {
        return createQuery(domain, conditions, orders, session, groupQueryConditions).setMaxResults(maxLimit).getResultList();
    }

    public <T> T querySingle(Class<T> domain, List<QueryCondition> conditions) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, session).uniqueResult();
    }

    public <T> T querySingle(Session session, Class<T> domain, List<QueryCondition> conditions) {
        return createQuery(domain, conditions, session).uniqueResult();
    }

    public <T> T querySingle(Class<T> domain, List<QueryCondition> conditions, List<GroupQueryCondition> groupQueryConditionsList) {
        Session session = sessionFactory.getCurrentSession();
        return createQuery(domain, conditions, session, groupQueryConditionsList).uniqueResult();
    }

    public <T> T querySingle(Session session, Class<T> domain, List<QueryCondition> conditions, List<GroupQueryCondition> groupQueryConditionsList) {
        return createQuery(domain, conditions, session, groupQueryConditionsList).uniqueResult();
    }

    public <T> T querySingle(Session session, Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orderConditions, List<GroupQueryCondition> groupQueryConditionsList) {
        if(orderConditions != null) {
            return createQuery(domain, conditions, orderConditions, session, groupQueryConditionsList).uniqueResult();
        } else {
            return createQuery(domain, conditions, session, groupQueryConditionsList).uniqueResult();
        }
    }

    public <T> T querySingle( Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orderConditions, List<GroupQueryCondition> groupQueryConditionsList) {
        Session session = sessionFactory.getCurrentSession();
        if(orderConditions != null) {
            return createQuery(domain, conditions, orderConditions, session, groupQueryConditionsList).uniqueResult();
        } else {
            return createQuery(domain, conditions, session, groupQueryConditionsList).uniqueResult();
        }
    }

    private <T> org.hibernate.query.Query<T> createQuery(Class<T> domain, List<QueryCondition> conditions, Session session) {
        return createQuery(domain, conditions, session, null);
    }

    private <T> org.hibernate.query.Query<T> createQuery(Class<T> domain, List<QueryCondition> conditions, Session session, List<GroupQueryCondition> groupQueryConditions) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<T> criteria = builder.createQuery(domain);
        Root<T> root = criteria.from(domain);
        List<Predicate> predicates = new ArrayList<>(conditions.size());

        for (QueryCondition condition: conditions) {
            predicates.add(getPredicate(condition, builder, root));
        }

        if(groupQueryConditions != null && groupQueryConditions.size() > 0) {
            for(GroupQueryCondition groupQueryCondition : groupQueryConditions) {
                predicates.add(getPredicateForGroupQueryCondition(groupQueryCondition, builder, root));
            }
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria);
    }



    private <T> org.hibernate.query.Query<T> createQuery(Class<T> domain, List<QueryCondition> conditions, List<OrderCondition> orders, Session session, List<GroupQueryCondition> groupQueryConditions) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<T> criteria = builder.createQuery(domain);
        Root<T> root = criteria.from(domain);
        List<Predicate> predicates = new ArrayList<>(conditions.size());
        List<Order> sortBy = new ArrayList<>(orders.size());

        for (QueryCondition condition: conditions) {
            predicates.add(getPredicate(condition, builder, root));
        }

        if(groupQueryConditions != null && groupQueryConditions.size() > 0) {
            for(GroupQueryCondition groupQueryCondition : groupQueryConditions) {
                predicates.add(getPredicateForGroupQueryCondition(groupQueryCondition, builder, root));
            }
        }

        for(OrderCondition order: orders) {
            Expression exp;
            if(order.compositeKeyFieldName != null) {
                exp = root.get(order.compositeKeyFieldName).get(order.fieldName);
            } else {
                exp = root.get(order.fieldName);
            }
            if(order.orderType.equals(OrderType.ORDER_BY_ASC)) {
                sortBy.add(builder.asc(exp));
            } else {
                sortBy.add(builder.desc(exp));
            }
        }

        if(sortBy.size() > 0) {
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()]))).orderBy(sortBy);
        } else {
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        }

        return session.createQuery(criteria);
    }

    public static Predicate getPredicateForGroupQueryCondition(GroupQueryCondition groupQueryCondition, CriteriaBuilder builder, Root root) {
        List<QueryCondition> conditions = groupQueryCondition.conditions;
        List<Predicate> groupPredicates = new ArrayList<>();
        for(QueryCondition condition : conditions) {
            groupPredicates.add(getPredicate(condition, builder, root));
        }
        switch(groupQueryCondition.groupConditionOperationType) {
            case OR:
                return builder.or(groupPredicates.toArray(new Predicate[groupPredicates.size()]));
            default:
                return builder.and(groupPredicates.toArray(new Predicate[groupPredicates.size()]));
        }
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

    public List<Object[]> getQueryResultFromERP(NativeQuery query, Date lastRan, AgentInfoDTO agentInfo) {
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

    public List<Object[]> getQueryResultFromERP(NativeQuery query, Map<String, Object> queryParams, AgentInfoDTO agentInfo) {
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

    public boolean saveOrUpdateWithHist(Object currentObject, Object histObject){
        Transaction tx = null;
        boolean isSuccess = false;
        try(Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(currentObject);
            copyProperties(currentObject, histObject);
            session.save(histObject);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        }
        return isSuccess;
    }

    @Transactional
    public <E, T> void saveOrUpdateWithAudit(List<E> updatedRecords, boolean isNewRecord, Class<T> auditClass)
            throws InvocationTargetException, InstantiationException, IllegalAccessException, NoSuchMethodException {
        Session session = sessionFactory.getCurrentSession();
        for (E updatedRecord: updatedRecords) {
            if (isNewRecord) {
                session.persist(updatedRecord);
            } else {
                session.merge(updatedRecord);
            }
            T auditRecord = auditClass.getDeclaredConstructor().newInstance();
            BeanUtils.copyProperties(updatedRecord, auditRecord);
            session.persist(auditRecord);
        }
    }

    public String parseFilterOptionsToSqlString (JsonNode filterOptions, Map<String, String> mappedColumn){
        if (filterOptions.isArray() && filterOptions.size() == 3 && filterOptions.get(1).isTextual() &&  isComparisonOperator(filterOptions.get(1).asText())) {
            StringBuilder dbColumnInfo = new StringBuilder();
            StringBuilder dbColumnInfo1 = new StringBuilder();
            StringBuilder baseResultInfo = new StringBuilder();
            String column = filterOptions.get(0).asText();
            String operator = filterOptions.get(1).asText();
            String value = "";
            String[] splitValue = null;

            //Map<String, String> mappedColumn = AuditDAO.AuditListCoulmns.getMappedColumn(column);


            if(mappedColumn.containsKey("dbName") && mappedColumn.get("dbName").startsWith("AC_IDS")){

                dbColumnInfo.append("CONCAT(COALESCE("+mappedColumn.get("dbName")+"."+mappedColumn.get("columnName1")+", ''), ' ',COALESCE("+mappedColumn.get("dbName")+"."+mappedColumn.get("columnName2")+", ''))");
            }else if(mappedColumn.containsKey("dbName") && mappedColumn.containsKey("columnName1") && !mappedColumn.containsKey("columnName2")) {
                dbColumnInfo.append(mappedColumn.get("dbName"));
                dbColumnInfo.append(".");
                dbColumnInfo.append(mappedColumn.get("columnName1"));
            }

            // Handle numbers and strings
            if (filterOptions.get(2).isNumber()) {
                if("contains".equals(operator)){
                    value = "'%" + filterOptions.get(2).asText() + "%'";
                }else{
                    value = filterOptions.get(2).asText();
                }
            } else {
                if("contains".equals(operator)){
                    value = "'%" + filterOptions.get(2).asText() + "%'";
                }else{
                    value = "'" + filterOptions.get(2).asText() + "'";
                }
            }

            if ("contains".equals(operator)) {
                baseResultInfo.append(dbColumnInfo + " " + "LIKE" + " " + value);
            }else{
                baseResultInfo.append(dbColumnInfo + " " + operator + " " + value);
            }

            return baseResultInfo.toString();
        }
        StringBuilder filterString = new StringBuilder();

        for (int i = 0; i < filterOptions.size(); i++) {
            JsonNode element = filterOptions.get(i);

            if (element.isTextual() && isLogicalOperator(element.asText())) {
                // Logical operator (and/or)
                filterString.append(" ").append(element.asText().toUpperCase()).append(" ");
            } else if (element.isArray()) {
                // Recursively handle nested arrays
                filterString.append("(").append(parseFilterOptionsToSqlString(element, mappedColumn)).append(")");
            }
        }

        return filterString.toString();
    }

    public static boolean isComparisonOperator(String operator) {
        return operator.equals("=") || operator.equals("<") || operator.equals(">") || operator.equals("<=") || operator.equals(">=") || operator.equals("<>") || operator.equals("contains");
    }

    public static boolean isLogicalOperator(String operator) {
        return operator.equalsIgnoreCase("and") || operator.equalsIgnoreCase("or");
    }

    public void getSortOptions(String sortOptionsString, String sortSelector, String sortOrder) {
        try {
            //ObjectMapper objectMapper = new ObjectMapper();
            JsonNode rootNode = objectMapper.readTree(sortOptionsString);

            if (rootNode.isArray() && rootNode.size() > 0) {
                JsonNode firstElement = rootNode.get(0);

                sortSelector = firstElement.get("selector").asText();
                boolean desc = firstElement.get("desc").asBoolean();
                if(desc){
                    sortOrder = "DESC";
                }
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    public void getFilterString(String filterOption, String filterString, Map<String, String> mappedColumn) {
         try{
            //ObjectMapper objectMapper = new ObjectMapper();
            JsonNode rootNode = objectMapper.readTree(filterOption);
            filterString = parseFilterOptionsToSqlString(rootNode, mappedColumn);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    public void getSortString(Map<String, String> columnInfo, String sortOrder, StringBuilder sql) {
        if(columnInfo.containsKey("columnName1") && !columnInfo.containsKey("columnName2"))
        {
            sql.append("ORDER BY PR."+columnInfo.get("columnName1")+" "+sortOrder);
        }else if ((columnInfo.containsKey("columnName1") && columnInfo.containsKey("columnName2")) ||
                (columnInfo.containsKey("aliasName1") && columnInfo.containsKey("aliasName2"))){
            if(columnInfo.containsKey("dbName") && columnInfo.get("dbName").startsWith("AC_IDS"))
            {
                sql.append("ORDER BY CONCAT(COALESCE(PR."+columnInfo.get("aliasName1")+", ''), ' ',COALESCE(PR."+columnInfo.get("aliasName2")+", '')) "+sortOrder);
            }else{
                sql.append("ORDER BY CONCAT(COALESCE(PR."+columnInfo.get("columnName1")+", ''), ' ',COALESCE(PR."+columnInfo.get("columnName2")+", '')) "+sortOrder);
            }
        }
    }

    public void getSkipAndTakeRowSql(Map<String, String> loadOptions,StringBuilder sql) {
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            Long skipRows = Long.parseLong(loadOptions.get("skip"));
        }
        sql.append(" OFFSET :skipRows ROWS ");
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            Long takeRows = Long.parseLong(loadOptions.get("take"));
            sql.append(" FETCH NEXT :takeRows ROWS ONLY ");
        }
    }

    public String getFilterColumn(Map<String, String> loadOptions) {
        String column = "";
        try {
           //ObjectMapper objectMapper = new ObjectMapper();
            JsonNode rootNode = objectMapper.readTree(loadOptions.get("filter"));
            column = rootNode.get(0).asText();
        } catch (IOException e) {
            e.printStackTrace();
        }
        return column;
    }
}
