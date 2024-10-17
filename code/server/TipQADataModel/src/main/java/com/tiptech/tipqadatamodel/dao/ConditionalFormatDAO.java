// LINT_TAG 1FF4A080D69C9326D1424E158EE284B03A1E0BCBD1B44486A45AEFBA490C6BB7
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ConditionalField;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
import com.tiptech.tipqadatamodel.domain.ConditionalOpGroup;
import com.tiptech.tipqadatamodel.domain.ConditionalOperation;
import com.tiptech.tipqadatamodel.dto.ConditionalFormatEmailRecipientDTO;
import com.tiptech.tipqadatamodel.dto.QueryChoiceDTO;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository(value = "ConditionalFormatDAO")
@Transactional
public class ConditionalFormatDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(ConditionalFormatDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<ConditionalFormat> getAllEnabled(String moduleType) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "enabled","T" ));
        conditions.add(new QueryCondition(ConditionType.EQ, "sendEmail","T" ));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleType",moduleType, "conditionalFormatCompId"));

        List<ConditionalFormat> resultList = queryList(ConditionalFormat.class, conditions);
        if (resultList == null) {
            resultList = new ArrayList<>();
        }
        return resultList;
    }
    
    public ConditionalFormat getSingle(String ownerId, String formatName, String moduleType) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ownerId",ownerId, "conditionalFormatCompId" ));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleType",moduleType, "conditionalFormatCompId" ));
        conditions.add(new QueryCondition(ConditionType.EQ, "formatName",formatName, "conditionalFormatCompId" ));

        ConditionalFormat resultList = querySingle(ConditionalFormat.class, conditions);
        return resultList;
    }
    
    public List<ConditionalFormat> getList(String userId, String moduleType) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ownerId",userId, "conditionalFormatCompId" ));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleType",moduleType, "conditionalFormatCompId" ));

        List<ConditionalFormat> resultList = queryList(ConditionalFormat.class, conditions);
        if (resultList == null) {
            resultList = new ArrayList<>();
        }
        return resultList;
    }

    public List<ConditionalFormatEmailRecipientDTO> getEmailRecipientListDTO(
            String ownerId, String moduleType, String businessUnit) {
        return getEmailRecipientListDTO(ownerId, moduleType, null, businessUnit);
    }

    public List<ConditionalFormatEmailRecipientDTO> getEmailRecipientListDTO(
            String ownerId, String moduleType, String formatName, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(200);
        sql.append("SELECT CFER.OWNER_ID, CFER.FORMAT_NAME, CFER.MODULE_TYPE, CFER.LOGIN_ID, CFER.REVISED_BY, CFER.DATE_REVISED, CFER.CONDTNL_FRMT_EMAIL_RCPNT_PK,");
        sql.append(" AI.FIRSTNAME, AI.LASTNAME, GD.DEPT_NUM");
        sql.append(" FROM CONDTNL_FRMT_EMAIL_RCPNT CFER");
        sql.append(" LEFT JOIN AC_IDS AI ON CFER.LOGIN_ID = AI.LOGINID");
        sql.append(" LEFT JOIN AC_IDS_BUM GD ON CFER.LOGIN_ID = GD.LOGINID");
        sql.append(" WHERE OWNER_ID = :ownerId");
        sql.append(" AND MODULE_TYPE = :moduleType");

        if (formatName != null && !formatName.isEmpty()) {
            sql.append(" AND FORMAT_NAME = :formatName");
        }

        sql.append(" AND GD.BUSINESS_UNIT = :businessUnit");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ownerId", ownerId);
        query.setParameter("moduleType", moduleType);
        query.setParameter("businessUnit", businessUnit);
        if (formatName != null && !formatName.isEmpty()) {
            query.setParameter("formatName", formatName);
        }
        List<Object[]> list = query.list();

        List<ConditionalFormatEmailRecipientDTO> resultList = new ArrayList<>();
        for (Object[] item : list) {
            ConditionalFormatEmailRecipientDTO object
                    = new ConditionalFormatEmailRecipientDTO();

            object.setOwnerId((String) item[0]);
            object.setFormatName((String) item[1]);
            object.setModuleType((String) item[2]);
            object.setLoginId((String) item[3]);
            object.setRevisedBy((String) item[4]);
            object.setDateRevised((Date) item[5]);
            //CONDTNL_FRMT_EMAIL_RCPNT_PK item[6] intentionally left out.
            object.setFirstName((String) item[7]);
            object.setLastName((String) item[8]);
            object.setDepartmentNumber((String) item[9]);
            resultList.add(object);

        }
        return resultList;
    }

    public List<ConditionalFormat> getEnabledList(String userId, String moduleType) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ownerId",userId, "conditionalFormatCompId" ));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleType",moduleType, "conditionalFormatCompId" ));
        conditions.add(new QueryCondition(ConditionType.EQ, "enabled","T" ));

        List<ConditionalFormat> resultList = queryList(ConditionalFormat.class, conditions);

        if (resultList == null) {
            resultList = new ArrayList<>();
        }
        return resultList;
    }

    public int clearEnabledCondition (Session session, String ownerId, String moduleType ) {
//        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append( "UPDATE CONDITIONAL_FORMAT \n" );
        sql.append( "SET ENABLED = 'F' \n" );
        sql.append( "WHERE OWNER_ID = :ownerId \n" );
        sql.append( "AND MODULE_TYPE = :moduleType \n" );
        sql.append( "AND ENABLED = 'T' " );
        logger.debug( sql.toString() );
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter( "ownerId", ownerId );
        query.setParameter( "moduleType", moduleType );
        int changeCnt = query.executeUpdate();
        return changeCnt;
    }

    public boolean save(boolean isNew, ConditionalFormat format) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if ("T".equals(format.getEnabled()) ) {
                int changeCnt = clearEnabledCondition(session, format.getOwnerId(), format.getModuleType() );
                logger.debug( "conditionFormatDAO.save.changeCnt: " + changeCnt );
            }
            if (isNew) {
                session.persist(format);
            } else {
                session.update(format);
            }
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            session.close();
        }

        return true;
    }

    public List<ConditionalFormatEmailRecipient> getEmailRecipientList(
            String ownerId, String formatName, String moduleType
    ) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ConditionalFormatEmailRecipient> criteria
                = builder.createQuery(ConditionalFormatEmailRecipient.class);
        Root<ConditionalFormatEmailRecipient> root
                = criteria.from(ConditionalFormatEmailRecipient.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("ownerId"), ownerId));
        predicates.add(builder.equal(root.get("formatName"), formatName));
        predicates.add(builder.equal(root.get("moduleType"), moduleType));
        criteria.select(root).where(builder.and(
                predicates.toArray(new Predicate[predicates.size()])));

        List<ConditionalFormatEmailRecipient> recordList
                = session.createQuery(criteria).getResultList();
        return recordList;
    }

    public boolean delete(String ownerId, String formatName, String moduleType) throws Throwable {
        Transaction tx = null;
        boolean result = true;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "ownerId",ownerId, "conditionalFormatCompId" ));
            conditions.add(new QueryCondition(ConditionType.EQ, "formatName",formatName, "conditionalFormatCompId" ));
            conditions.add(new QueryCondition(ConditionType.EQ, "moduleType",moduleType, "conditionalFormatCompId" ));
            ConditionalFormat cf = querySingle(ConditionalFormat.class, conditions);

            //Delete the corresponding email recipients 
            if (cf != null) {
                session.delete(cf);
            } else {
                result = false;
            }

            //Delete the corresponding email recipients 
            List<ConditionalFormatEmailRecipient> recordList
                    = getEmailRecipientList(ownerId, formatName, moduleType);
            if (recordList != null) {
                for (ConditionalFormatEmailRecipient object : recordList) {
                    session.delete(object);
                }
            }
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return result;
    }

    public List<ConditionalField> getFields(String moduleType) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "moduleType",moduleType, "conditionalFieldId" ));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "displayOrder" ));

        List<ConditionalField> resultList = queryList(ConditionalField.class, conditions, orders);
        if (resultList == null) {
            resultList = new ArrayList<>();
        }
        return resultList;
    }

    public List<ConditionalOpGroup> getOpGroups(List<String> ogs) {
        List<ConditionalOpGroup> resultList = new ArrayList<>();

        if (!ogs.isEmpty()) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.IN, "name",ogs ));
            resultList = queryList(ConditionalOpGroup.class, conditions);
        }

        return resultList;
    }

    public List<QueryChoiceDTO> getChoices(String sql, List<String> buList, String moduleType) {
        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql);
        if (sql.contains(":businessUnit")) {
            query.setParameter("businessUnit", buList.get(0));
        }
        if (sql.contains(":buList")) {
            query.setParameter("buList", buList);
        }
        if (sql.contains(":moduleType")) {
            query.setParameter("moduleType", moduleType);
        }

        List queryResponse = query.list();
        List<QueryChoiceDTO> choices = new ArrayList<>();
        if (!queryResponse.isEmpty() && queryResponse.get(0) instanceof String) {
            List<String> qr = (List<String>) queryResponse;
            for (String line : qr) {
                QueryChoiceDTO tmp = new QueryChoiceDTO();
                tmp.setId(line);
                tmp.setName(line);
                choices.add(tmp);
            }
        } else {
            List<Object[]> qr = (List<Object[]>) queryResponse;
            for (Object[] line : qr) {
                QueryChoiceDTO tmp = new QueryChoiceDTO();
                tmp.setId((String) line[0]);
                tmp.setName((String) line[1]);
                choices.add(tmp);
            }
        }

        return choices;
    }

    public List<ConditionalOperation> getOperations(String opGroupName) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "opGroupName",opGroupName, "conditionalOperationId" ));
        List<ConditionalOperation> resultList = queryList(ConditionalOperation.class, conditions);

        if (resultList == null) {
            resultList = new ArrayList<>();
        }
        return resultList;
    }

}
