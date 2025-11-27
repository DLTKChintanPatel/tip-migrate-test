// LINT_TAG 7890AD2DE81C3C0F553397CB96FE349979AF9331E6C5275BD860A21694DCCF9
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import com.tiptech.tipqadatamodel.util.StringHelper;
import jakarta.persistence.TemporalType;
import jakarta.persistence.criteria.CriteriaDelete;
import org.apache.commons.collections4.ListUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.stat.Statistics;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Order;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Expression;

import java.lang.reflect.Field;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

public class BaseDAO {
    static final String COMMA_DELIMITER = ",";
    static final String NEW_LINE_SEPARATOR = "\n";
    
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
            Statistics stats = sessionFactory.getStatistics();
            stats.clear();
            stats.setStatisticsEnabled(true);
            tx.setTimeout(1000);
            for(Object object : objects) {
                session.delete(object);
            }
            tx.commit();
            success = true;
            System.out.println("For Loop Delete Stat of query execution: " + stats);
            System.out.println("Query: " + Arrays.toString(stats.getQueries()));
            stats.setStatisticsEnabled(false);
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
                if(queryCondition.fieldValue instanceof Collection<?>){
                    return builder.not(getExpressionConsideringCompositeId(queryCondition, root).in((Collection<?>) queryCondition.fieldValue));
                }
                else{
                    return builder.not(getExpressionConsideringCompositeId(queryCondition, root).in(queryCondition.fieldValue));
                }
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
                trimObjectProperties(Arrays.asList(updatedRecord));
                session.merge(updatedRecord);
            }
            T auditRecord = auditClass.getDeclaredConstructor().newInstance();
            BeanUtils.copyProperties(updatedRecord, auditRecord);
            session.persist(auditRecord);
        }
    }

    public <T> void evictEntities(Session session, List<T> entities) {
        if (session != null && entities != null && !entities.isEmpty()) {
            for (T entity : entities) {
                session.evict(entity);
            }
        }
    }

    public String getNotInClause(String property, List<?> values) {
        StringBuilder sql = new StringBuilder();
        sql.append(" ( \n");
        if (property != null && values!= null && !values.isEmpty()) {
            for (List<?> chunkList: ListUtils.partition(values, 999)) {
                sql.append(" "+ property +" NOT IN (" + StringUtils.join(chunkList, ",") + ") AND \n");
            }
            sql.setLength(sql.length() - 6);
        } else {
            sql.append(" 1 = 1 \n");
        }
        sql.append(" ) \n");
        return sql.toString();
    }

    /**
     * Checks if a trimmed string starts with "AND " or "OR " (case-insensitive).
     *
     * @param input The string to check. Can be null or contain leading/trailing spaces.
     * @return true if the trimmed string starts with "AND" or "OR" (case-insensitive), false otherwise.
     *         Returns false if the input is null.
     */
    public static boolean startsWithAndOr(String input) {
        if (input == null) {
            return false;
        }
        input = input.trim();
        String lowerInput = input.toLowerCase();
        return lowerInput.startsWith("and ") || lowerInput.startsWith("or ");
    }

    public String getCaseSensitiveCollation() {
        return isMSSQLDatabase() ? " COLLATE SQL_Latin1_General_Cp1_CS_AS " : " ";
    }

    public String getNolockString() {
        return isMSSQLDatabase() ? " WITH (NOLOCK)\n" : "\n";
    }

    public String getCurrentDateSQLFunction() {
        return isMSSQLDatabase() ? " GETDATE() " : " SYSDATE ";
    }

    public boolean isMSSQLDatabase() {
        return ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL);
    }


    /**
     * Trims string properties of objects in a list, ignoring properties that contain only spaces.
     * Modifies objects in place.
     * @param objects List of objects to process
     * @param <T> Type of objects in the list
     */
    public <T> void trimObjectProperties(List<T> objects) {
        objects.forEach(this::trimSingleObject);
    }

    /**
     * Trims string properties of a single object, including inherited properties.
     * Modifies the object in place.
     * @param object Object to process
     * @param <T> Type of the object
     */
    private <T> void trimSingleObject(T object) {
        try {
            Class<?> currentClass = object.getClass();
            while (currentClass != null && currentClass != Object.class) {
                processFieldsForClass(object, currentClass);
                currentClass = currentClass.getSuperclass();
            }
        } catch (Exception e) {
            throw new RuntimeException("Error processing object: " + e.getMessage(), e);
        }
    }

    /**
     * Processes all fields for a specific class in the hierarchy.
     * @param object Object to modify
     * @param classToProcess The class whose fields need to be processed
     */
    private void processFieldsForClass(Object object, Class<?> classToProcess) {
        try {
            Field[] fields = classToProcess.getDeclaredFields();

            for (Field field : fields) {
                field.setAccessible(true);
                Object value = field.get(object);

                if (value instanceof String && value != null) {
                    String stringValue = (String) value;
                    if (!stringValue.isBlank()) {
                        field.set(object, stringValue.trim());
                    }
                }
            }
        } catch (Exception e) {
            throw new RuntimeException("Error processing fields for class " + classToProcess.getName() + ": " + e.getMessage(), e);
        }
    }

    public <T, K> List<K> extractPropertyValues(List<T> entityList, Class<T> entityClass, String propertyName) {
        return entityList.stream()
                .map(entity -> {
                    try {
                        Field field = entityClass.getDeclaredField(propertyName);
                        field.setAccessible(true);
                        return (K) field.get(entity);
                    } catch (NoSuchFieldException | IllegalAccessException e) {
                        throw new RuntimeException("Error accessing property: " + propertyName, e);
                    }
                })
                .collect(Collectors.toList());
    }

    /**
     * Deletes objects based on their unique key like primary key values.
     *
     * @param <T> The type of the object.
     * @param <K> The type of the object's unique. E.g: primary key as long.
     * @param objectList The list of objects to delete.
     * @param domain The class of the object.
     * @param primaryKeyProperty The name of the primary key property.
     */

    public <T, K> boolean deleteObjectsUsingPkList(List<T> objectList, Class<T> domain, String primaryKeyProperty) {
        List<K> primaryKeyList = extractPropertyValues(objectList, domain, primaryKeyProperty);
        if (primaryKeyList == null || primaryKeyList.isEmpty()|| primaryKeyProperty == null) {
            return false;
        }
        try (Session session = sessionFactory.openSession()) {
            Statistics stats =  sessionFactory.getStatistics();
            stats.clear();
            stats.setStatisticsEnabled(true);
            Transaction tx = session.beginTransaction();
            tx.setTimeout(1000);
            CriteriaBuilder cb = session.getCriteriaBuilder();
            CriteriaDelete<T> cd = cb.createCriteriaDelete(domain);
            Root<T> root = cd.from(domain);
            cd.where(root.get(primaryKeyProperty).in(primaryKeyList));
            long deleteCount = session.createMutationQuery(cd).executeUpdate();
            tx.commit();
            System.out.println("Deleted " + deleteCount + " rows from " + domain.getSimpleName());
            System.out.println("Pk based Delete Stat of query execution: " + stats);
            System.out.println("Query: " + Arrays.toString(stats.getQueries()));
            stats.setStatisticsEnabled(false);
            session.close();
            return true;
        } catch (Exception e) {
            logger.error("Error deleting objects using primary key list: {}", e.getMessage());
            return false;
        }
    }

    public QueryCondition getNullOrEqCondition(String column, String value) {
        ConditionType conditionType = value == null ? ConditionType.NULL : ConditionType.EQ;
        return new QueryCondition(conditionType, column, value);
    }

    public StringBuilder getNestedConcatString(List<String> parts, String delimiter) {
        List<String> concatParts = new ArrayList<>();
        for (int i = 0; i < parts.size(); i++) {
            concatParts.add(parts.get(i));
            if (i < parts.size() - 1) {
                concatParts.add(delimiter);
            }
        }
        return getNestedConcatString(concatParts);
    }

    public StringBuilder getNestedConcatString(List<String> strList) {
        StringBuilder concantString = new StringBuilder();

        for (int idx = 0; idx < strList.size() - 1; idx++) {
            concantString.append("CONCAT (" + strList.get(idx) + ", ");
        }
        concantString.append(strList.get(strList.size() - 1));

        for (int idx = 0; idx < strList.size() - 1; idx++) {
            concantString.append(")");
        }

        return concantString;
    }

    public StringBuilder getSqlToAddSpaceAfterNonNullValue(String str) {
        StringBuilder spacedStr = new StringBuilder();
        spacedStr.append("COALESCE(NULLIF(CONCAT (" + str + ", ' '), ' '), '')");

        return spacedStr;
    }

    public StringBuilder getSqlForUniqeResByPartition(StringBuilder sql, String partionColsQuery, String sortColsQuery) {
        StringBuilder cte = new StringBuilder();
        cte.append("WITH BaseQuery AS ( \n")
                .append(sql)
                .append("\n) \n")
                .append("SELECT * \n")
                .append("FROM (\n")
                .append("SELECT BaseQuery.*, \n")
                .append("ROW_NUMBER() OVER ( \n")
                .append("PARTITION BY ")
                .append(partionColsQuery + " \n")
                .append(sortColsQuery + " \n")
                .append(") AS rn \n")
                .append("FROM BaseQuery \n")
                .append(") RankedQuery \n")
                .append("WHERE RankedQuery.rn = 1");

        return cte;
    }

    public boolean isInterfaceDbTypeMSSQL(AgentInfoDTO agentInfo) {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        String databaseType = isNull(interfaceProfile) ? null : interfaceProfile.getInterfaceDbType();
        return EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue().equals(databaseType);
    }

    public String getTransformedFilterWithNestedQuery(String filter, String fieldName, String replaceQuery) {
        String regex = "\\b" + fieldName + "\\s*(=|!=|>|<|>=|<=|IN|LIKE)\\s*(\\(?[^)]+\\)?)";
        Pattern pattern = Pattern.compile(regex, Pattern.CASE_INSENSITIVE);
        Matcher matcher = pattern.matcher(filter);

        StringBuffer result = new StringBuffer();

        while (matcher.find()) {
            String operator = matcher.group(1);
            String value = matcher.group(2).trim();

            boolean hasClosingParen = value.charAt(value.length() - 1) == ')';
            if (hasClosingParen) {
                value = value.replaceAll("[()]", "");
            }

            String replacement = String.format(
                    "EXISTS(%s %s %s)%s", replaceQuery, operator, value, hasClosingParen ? ")" : ""
            );

            matcher.appendReplacement(result, replacement);
        }
        matcher.appendTail(result);

        return result.toString();
    }

    public static String getTransformBooleanValues(String query, String columnName) {
        String[] truePrefixes = {"true", "tru", "tr", "t"};
        String[] falsePrefixes = {"false", "fals", "fal", "fa", "f"};

        String trueRegex = String.join("|", truePrefixes); // t|tr|tru|true
        String falseRegex = String.join("|", falsePrefixes); // f|fa|fal|fals|false

        String regex = "(?i)(LOWER\\(\\s*" + columnName + "\\s*\\)\\s*(LIKE|=)\\s*LOWER\\('\\%?(" + trueRegex + "|" + falseRegex + ")\\%?'\\))|"
                + "(?i)(" + columnName + "\\s*(LIKE|=)\\s*'\\%?(" + trueRegex + "|" + falseRegex + ")\\%?')";


        Pattern pattern = Pattern.compile(regex);
        Matcher matcher = pattern.matcher(query);

        StringBuffer result = new StringBuffer();

        while (matcher.find()) {
            String matchedText = matcher.group();

            for (String prefix : truePrefixes) {
                if (matchedText.toLowerCase().contains(prefix)) {
                    matchedText = matchedText.replaceAll("(?i)" + prefix, "T");
                    break;
                }
            }

            for (String prefix : falsePrefixes) {
                if (matchedText.toLowerCase().contains(prefix)) {
                    matchedText = matchedText.replaceAll("(?i)" + prefix, "F");
                    break;
                }
            }

            matcher.appendReplacement(result, Matcher.quoteReplacement(matchedText));
        }
        matcher.appendTail(result);

        return result.toString();
    }

    public static QueryCondition buildNullSafeEQCondition(String fieldName, String value) {
        if (!StringHelper.isNullorEmpty(value)) {
            return new QueryCondition(ConditionType.EQ, fieldName, value);
        } else {
            if (value == null || ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                return new QueryCondition(ConditionType.NULL, fieldName, null);
            } else {
                // Non-Oracle and empty string (""), treat as EQ
                return new QueryCondition(ConditionType.EQ, fieldName, value);
            }
        }
    }

    /**
     * Base class for building and executing native SQL queries with parameter management.
     * Provides common functionality for SQL construction, parameter binding, and query execution.
     */
    public abstract class SqlQueryBuilder<T> {
        private StringBuilder SQL;
        private Map<String, Object> parameters;

        SqlQueryBuilder() {
            this.clear();
        }

        public void clear() {
            SQL = new StringBuilder();
            parameters = new HashMap<>();
        }

        public SqlQueryBuilder<T> append(String subSql) {
            this.SQL.append(subSql);
            return this;
        }

        public SqlQueryBuilder<T> addParameter(String name, Object value) {
            parameters.put(name, value);
            return this;
        }

        public void setQueryParameter(NativeQuery<Object[]> query) {
            String sql = this.SQL.toString();
            parameters.forEach((queryParameter, parameterValue) -> {
                if (sql.contains(":" + queryParameter)) {
                    if(parameterValue instanceof Date) {
                        query.setParameter(queryParameter, (Date) parameterValue, TemporalType.DATE);
                    } else {
                        query.setParameter(queryParameter, parameterValue);
                    }
                }
            });
        }

        // getters and setters
        public StringBuilder getSQL() {
            return SQL;
        }

        public void setSQL(StringBuilder SQL) {
            this.SQL = SQL;
        }

        public Map<String, Object> getParameters() {
            return parameters;
        }

        public void setParameters(Map<String, Object> parameters) {
            this.parameters = parameters;
        }

    }

    /**
     * Handles SELECT query execution with result fetching and object mapping.
     * Supports both raw Object[] results and typed object mapping via NativeResultMapper.
     */
    public class SelectQuery<T> extends SqlQueryBuilder<T> {
        private List<T> typedResultList;
        private List<Object[]> rawResultList;

        SelectQuery() {
            super();
            this.clear();
        }

        @Override
        public void clear() {
            super.clear();
            typedResultList = new ArrayList<>();
            rawResultList = new ArrayList<>();
        }

        // Functional interface for mapping native query result rows to objects
        @FunctionalInterface
        public interface NativeResultMapper<T> {
            T mapRow(Object[] row);
        }

        public void fetchRawResultList() {
            Session session = sessionFactory.getCurrentSession();
            NativeQuery<Object[]> query = session.createNativeQuery(this.getSQL().toString(), Object[].class);
            this.setQueryParameter(query);
            this.rawResultList = query.list();
        }

        public void fetchTypedResultList(NativeResultMapper<T> mapper) {
            this.fetchRawResultList();
            for (Object[] row : rawResultList) {
                T mappedObject = mapper.mapRow(row);
                this.typedResultList.add(mappedObject);
            }
        }

        public List<T> getTypedResultList() {
            return typedResultList;
        }

        public void setTypedResultList(List<T> typedResultList) {
            this.typedResultList = typedResultList;
        }

        public List<Object[]> getRawResultList() {
            return rawResultList;
        }

        public void setRawResultList(List<Object[]> rawResultList) {
            this.rawResultList = rawResultList;
        }
    }

    /**
     * Handles INSERT, UPDATE, and DELETE query execution.
     * Executes mutation operations and tracks the number of affected rows.
     */
    public class UpdateInsertDeleteQuery extends SqlQueryBuilder<Void> {
        private int affectedRows; // number of rows inserted/updated/deleted

        UpdateInsertDeleteQuery() {
            super();
        }

        public void executeStatement() {
            Session session = sessionFactory.getCurrentSession();
            NativeQuery<Object[]> query = session.createNativeQuery(this.getSQL().toString(), Object[].class); // used Object[] for consistency with setQueryParameter and SELECT queries
            this.setQueryParameter(query);
            this.affectedRows = query.executeUpdate(); // this does not use Object[] mapping defined above
        }

        public int getAffectedRows() { return affectedRows; }
    }
}
