// LINT_TAG B7A43A304AEE42852D2F3FEF74CE6A1DA047745EA3D282DB1C874526D9055247
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.QChoice;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QJoin;
import com.tiptech.tipqadatamodel.domain.QOpGroup;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.domain.QSavedQueryAcIdRel;
import com.tiptech.tipqadatamodel.domain.QSavedQuerySecGrpRel;
import com.tiptech.tipqadatamodel.domain.QTypeFields;
import com.tiptech.tipqadatamodel.dto.QFieldDTO;
import com.tiptech.tipqadatamodel.dto.QFieldWithDBInfo;
import com.tiptech.tipqadatamodel.dto.QSavedQueryAcIdRelDTO;
import com.tiptech.tipqadatamodel.dto.QueryChoiceDTO;
import com.tiptech.tipqadatamodel.dto.QueryOperationDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.io.IOUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.NoResultException;
import jakarta.persistence.TypedQuery;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.io.InputStream;
import java.io.StringWriter;
import java.lang.reflect.Field;
import java.math.BigDecimal;
import java.sql.Clob;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Paul
 */
@Repository( value = "QueryDAO" )
@Transactional
public class QueryDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger( QueryDAO.class );

    @Autowired
    private SessionFactory sessionFactory;



    static Map<Long, QField> allField = new ConcurrentHashMap<>();
    static Map<String, QOperation> allOps = new ConcurrentHashMap<>();
    static Map<String, List<QFieldDTO>> fieldMap = new ConcurrentHashMap<>();
    static Map<String, List<QFieldDTO>> quickMap = new ConcurrentHashMap<>();
    static Map<String, List<QOperation>> opMap = new ConcurrentHashMap<>();
    static Map<String, QOpGroup> groupMap = new ConcurrentHashMap<>();
    static Map<String, QField> fieldList = new ConcurrentHashMap<>();
    static String businessUnit;

    private void loadAllFields() {
        Session session = sessionFactory.getCurrentSession();
        //Criteria cr = session.createCriteria( QField.class );
        //List<QField> items = (List<QField>) cr.list();
        List<QField> items = null;

        try {
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<QField> criteria = builder.createQuery(QField.class);
            criteria.from(QField.class);
            items = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }
        if ((items != null) && (items.size() > 0)) {
            for (QField qf : items) {
                if (!QueryDAO.allField.containsKey(qf.getId())) {
                    QueryDAO.allField.put(qf.getId(), qf);
                }

                if (!QueryDAO.fieldList.containsKey(qf.getDbField())) {
                    QueryDAO.fieldList.put(qf.getDbField(), qf);
                }
            }
        }
    }

    private void loadStaticOps () {
        Session session = sessionFactory.getCurrentSession();
        //Criteria cr = session.createCriteria( QOperation.class );
        //List<QOperation> items = (List<QOperation>) cr.list();
        List<QOperation> items = null;
        try {
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<QOperation> criteria = builder.createQuery(QOperation.class);
            criteria.from(QOperation.class);
            items = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load static operations from the database.", ex);
        }

        if (items != null && items.size() > 0) {
            for (QOperation qop : items) {
                if (!QueryDAO.allOps.containsKey(qop.getId())) {
                    QueryDAO.allOps.put(qop.getId(), qop);
                }
            }
        }
    }

    public List<QFieldDTO> getQuickFields(String queryType) throws Exception {
        List<QFieldDTO> response = null;
        if ( QueryDAO.quickMap != null ) {
            response = QueryDAO.quickMap.get( queryType );
        } else {
            QueryDAO.fieldMap = new ConcurrentHashMap<>();
        }
        if ( response == null ) {
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sb = new StringBuilder( 1024 );
            sb.append( "SELECT Q_FIELD.ID, \n" );
            sb.append( "Q_FIELD.DISPLAY_KEY, \n" );
            sb.append( "COALESCE(Q_TYPE_QUICKFIELD.Q_OP_GROUP_NAME, Q_FIELD.Q_OP_GROUP_NAME) Q_OP_GROUP_NAME, \n" );
            sb.append( "Q_TYPE_QUICKFIELD.MRU_NAME, \n" );
            sb.append( "Q_TYPE_QUICKFIELD.MODAL_NAME, \n" );
            sb.append( "Q_FIELD.FORCE_UPPER \n" );
            sb.append( "FROM Q_FIELD \n" );
            sb.append( "INNER JOIN Q_TYPE_QUICKFIELD ON Q_TYPE_QUICKFIELD.Q_FIELD_ID = Q_FIELD.ID \n" );
            sb.append( "WHERE Q_TYPE_QUICKFIELD.Q_TYPE = :qtype \n" );
            sb.append( "ORDER BY Q_TYPE_QUICKFIELD.Q_ORDER" );

            logger.debug( sb.toString() );
            NativeQuery query = session.createNativeQuery( sb.toString() );
            query.setParameter( "qtype", queryType );

            List<Object[]> qlist = query.list();
            response = new ArrayList<>();

            for ( Object item[] : qlist ) {
                QFieldDTO dto = new QFieldDTO();
                dto.setId( ( (BigDecimal) item[0] ).longValue() );
                dto.setDisplayKey( (String) item[1] );
                dto.setqOpGroupName( (String) item[2] );
                dto.setMruName( (String) item[3] );
                dto.setModalName( (String) item[4] );
                dto.setForceUpper( "T".equals((String) item[5]) );

                response.add( dto );
            }

            QueryDAO.quickMap.put( queryType, response );
        }
        return response;
    }

    public int getMaxTypeFieldOrder(Session session, String qType) {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append("SELECT MAX(Q_ORDER) FROM Q_TYPE_FIELDS WHERE Q_TYPE_FIELDS.Q_TYPE = :qtype");
        logger.debug( sb.toString() );
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "qtype", qType );

        int result = ((Number) query.uniqueResult()).intValue();
        return result;
    }

    public short getMaxChoiceOrder(Session session, String opId) {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append("SELECT MAX(Q_ORDER) FROM Q_CHOICE WHERE Q_CHOICE.OP_ID = :opid");
        logger.debug( sb.toString() );
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "opid", opId );

        short result = (short) query.uniqueResult();
        return result;
    }

    public List<QFieldDTO> getQueryFields ( String queryType, String businessUnit ) throws Exception {
        List<QFieldDTO> response = null;
        if ( QueryDAO.fieldMap == null ) {
            QueryDAO.fieldMap = new ConcurrentHashMap<>();
        }
        QueryDAO.businessUnit = businessUnit;
        Session session = sessionFactory.getCurrentSession();
        
        // Check if custom data filtering is needed
        List<String> customDataOmissionList = Arrays.asList("SFE_WO_ROUTE", "MANUFAC_PLAN", "SFE_WO", "SFE_TI", "AC", "TM", "TM_PM", "TM_PTS", "TM_CLS", "TM_CTP", "SM", "IM_VIEW_ALLOC", "SI", "SPC", "SFE_DS_EXP");
        boolean needsCustomDataFilter = !customDataOmissionList.contains(queryType);
        
        StringBuilder sb = new StringBuilder( 2048 );
        sb.append( "SELECT Q_FIELD.ID, \n" );
        sb.append( "Q_FIELD.DISPLAY_KEY, \n" );
        sb.append( "COALESCE(Q_TYPE_FIELDS.GROUPING_KEY, Q_FIELD.GROUPING_KEY) GROUPING_KEY, \n" );
        sb.append( "COALESCE(Q_TYPE_FIELDS.Q_OP_GROUP_NAME, Q_FIELD.Q_OP_GROUP_NAME) Q_OP_GROUP_NAME, \n" );
        sb.append( "Q_TYPE_FIELDS.MRU_NAME, \n" );
        sb.append( "Q_TYPE_FIELDS.MODAL_NAME, \n" );
        sb.append( "Q_FIELD.FORCE_UPPER, \n" );
        sb.append( "Q_FIELD.DB_FIELD \n" );
        sb.append( "FROM Q_FIELD \n" );
        sb.append( "INNER JOIN Q_TYPE_FIELDS ON Q_TYPE_FIELDS.Q_FIELD_ID = Q_FIELD.ID \n" );
        
        // Store custom data table for later use in EXISTS clause
        String customDataTable = null;
        if (needsCustomDataFilter) {
            // Determine custom data table name
            switch(queryType) {
                case "GT_PR": case "GT_MS": case "GT_AT":
                    customDataTable = "GT_CUSTOM_DATA";
                    break; case "SN_TC": customDataTable = "SN_CUSTOM_DATA";
                    break; case "RI_M": customDataTable = "RI_CUSTOM_DATA";
                    break; case "TCM": case "TCM_VIEW_TRANS": case "TCM_HOST_INV": customDataTable = "TRACEABLE_CUSTOM_DATA";
                    break; default: customDataTable = queryType + "_CUSTOM_DATA";
            }
        }
        
        sb.append( "WHERE Q_TYPE_FIELDS.Q_TYPE = :qtype \n" );
        
        if (needsCustomDataFilter) {
            // Include records that are either not CUSTOM_GROUP or have matching data segment configuration in G_UI_ELEMENTS
            // Bug Fix: Changed from checking CUSTOM_DATA table existence to checking G_UI_ELEMENTS applicability
            // This allows imported Data Segments to appear immediately in Query Builder
            sb.append( "  AND (COALESCE(Q_TYPE_FIELDS.GROUPING_KEY, Q_FIELD.GROUPING_KEY) != 'CUSTOM_GROUP' \n" );
            sb.append( "       OR EXISTS (SELECT 1 FROM G_UI_ELEMENTS GE WHERE \n" );

            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                // Oracle: extract the 3rd part of DB_FIELD and validate it's numeric
                String elementIdExtraction = "REGEXP_SUBSTR(Q_FIELD.DB_FIELD, '[^.]+', 1, 3)";
                sb.append( "           REGEXP_LIKE(" + elementIdExtraction + ", '^[0-9]+$') \n" );
                sb.append( "           AND GE.ELEMENT_ID = CAST(" + elementIdExtraction + " AS NUMBER) \n" );
            } else {
                // SQL Server: extract the 3rd part of DB_FIELD using PARSENAME (2nd part from right in 4-part string)
                sb.append( "           GE.ELEMENT_ID = TRY_CAST(PARSENAME(Q_FIELD.DB_FIELD, 2) AS INT) \n" );
            }

            sb.append( "           AND GE.BUSINESS_UNIT = :businessUnit \n" );
            sb.append( "           AND GE.R_STATUS = 'A' \n" );

            // Check module applicability based on queryType
            String moduleApplicabilityColumn = getModuleApplicabilityColumn(queryType);
            if (moduleApplicabilityColumn != null) {
                sb.append( "           AND GE." + moduleApplicabilityColumn + " = 'T')) \n" );
            } else {
                sb.append( "           )) \n" );
            }
        }
        
        sb.append( "ORDER BY Q_TYPE_FIELDS.Q_ORDER" );
        
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "qtype", queryType );
        if (needsCustomDataFilter) {
            query.setParameter("businessUnit", businessUnit);
        }
        
        List<Object[]> qlist = query.list();
        response = new ArrayList<>();
        
        for ( Object item[] : qlist ) {
            QFieldDTO dto = new QFieldDTO();
            dto.setId(((BigDecimal) item[0]).longValue());
            dto.setDisplayKey((String) item[1]);
            dto.setGroupingKey((String) item[2]);
            dto.setqOpGroupName((String) item[3]);
            dto.setMruName((String) item[4]);
            dto.setModalName((String) item[5]);
            dto.setForceUpper("T".equals((String) item[6]));
            dto.setDbField((String) item[7]);
            if (isValidDataSegmentRelation(dto, queryType)) {
                response.add(dto);
            }
        }
        QueryDAO.fieldMap.put( queryType, response );
        return response;
    }

    boolean isValidDataSegmentRelation(QFieldDTO singleField, String queryType) {
        if(!"CUSTOM_GROUP".equals(singleField.getGroupingKey()) || !isDashBoardQueryModule(queryType)) {
            return true;
        }

        if(singleField.getDbField().contains(getCustomTableName(queryType))) {
            return true;
        }
        return false;
    }

    String getCustomTableName(String module) {
        return module + "_CUSTOM_DATA";
    }

    boolean isDashBoardQueryModule(String module) {
        List<String> modules = Arrays.asList("APQ", "NC", "IP", "RI", "CM", "RSK", "AM", "CA", "FME");
        if(modules.contains(module)) {
            return true;
        }
        return false;
    }

    /**
     * Maps query type to the corresponding G_UI_ELEMENTS column that indicates module applicability
     * Bug Fix: Used to determine which Data Segments apply to a specific module
     * @param queryType The query type (e.g., "NC", "SM", "RI")
     * @return The column name in G_UI_ELEMENTS table, or null if no specific check needed
     */
    String getModuleApplicabilityColumn(String queryType) {
        switch(queryType) {
            case "NC":
                return "APPLIES_TO_NC";
            case "RI":
            case "RI_M":
                return "APPLIES_TO_RI";
            case "IP":
                return "APPLIES_TO_IP";
            case "CA":
                return "APPLIES_TO_CA";
            case "CH":
                return "APPLIES_TO_CH";
            case "AM":
                return "APPLIES_TO_AM";
            case "DM":
                return "APPLIES_TO_DM";
            case "GT_PR":
            case "GT_MS":
            case "GT_AT":
                return "APPLIES_TO_GT";
            case "SR":
                return "APPLIES_TO_SR";
            case "APQ":
                return "APPLIES_TO_APQ";
            case "RSK":
                return "APPLIES_TO_RSK";
            case "FME":
                return "APPLIES_TO_FME";
            case "CM":
                return "APPLIES_TO_CM";
            case "SN_TC":
                return "APPLIES_TO_SN";
            case "TCM":
            case "TCM_VIEW_TRANS":
            case "TCM_HOST_INV":
                return "APPLIES_TO_OPERATION"; // TCM uses operation applicability
            default:
                // For other query types, no specific module check
                return null;
        }
    }

    public List<QOperation> getQueryOps(Set<String> needed) throws Exception {
        List<QOperation> response = new ArrayList<>();

        for (String name : needed) {
            QOpGroup grp = getOpGroup(name);
            if (grp == null) {
                throw new NullPointerException("Operation Group not found");
            }
            List<QOperation> temp = QueryDAO.opMap.get(name);
            Session session = sessionFactory.getCurrentSession();
            if (temp == null) {
                // get the op_group
                //Criteria cr = session.createCriteria( QOperation.class );
                //cr.add( Restrictions.eq( "qOpGroupName", name ) );
                //temp = (List<QOperation>) cr.list();
                try {
                    CriteriaBuilder builder = session.getCriteriaBuilder();
                    CriteriaQuery<QOperation> criteria = builder.createQuery(QOperation.class);
                    Root<QOperation> root = criteria.from(QOperation.class);
                    criteria.select(root).where(builder.equal(root.get("qOpGroupName"), name));
                    temp = session.createQuery(criteria).getResultList();
                    QueryDAO.opMap.put(name, temp);
                    response.addAll(temp);
                } catch (Exception ex) {
                    logger.error("Unable to fetch query operations from the database.", ex);
                    throw ex;
                }
            }
        }
        return response;
    }

    public List<QOperation> getQueryOperations(String name) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return getQueryOperations(session, name);
    }

    public List<QOperation> getQueryOperations(Session session, String name) throws Exception {
        List<QOperation> response = null;
        if(QueryDAO.opMap != null) {
            response = QueryDAO.opMap.get(name);
        }

        if (response == null) {
            // get the op_group
            //Criteria cr = session.createCriteria( QOperation.class );
            //cr.add( Restrictions.eq( "qOpGroupName", name ) );
            //response = (List<QOperation>) cr.list();
            try {
                CriteriaBuilder builder = session.getCriteriaBuilder();
                CriteriaQuery<QOperation> criteria = builder.createQuery(QOperation.class);
                Root<QOperation> root = criteria.from(QOperation.class);
                criteria.select(root).where(builder.equal(root.get("qOpGroupName"), name));
                response = session.createQuery(criteria).getResultList();
                QueryDAO.opMap.put(name, response);
            } catch (Exception ex) {
                logger.error("Unable to fetch query operations from the database.", ex);
                throw ex;
            }
        }
        if (response == null) {
            response = new ArrayList<>();
        }
        return response;
    }

    public List<QueryOperationDTO> getQueryOperations ( Set<String> needed, List<String> buList, List<String> securityGroups ) throws Exception {
        List<QueryOperationDTO> response = new ArrayList<>();
        // Iterate types needed
        for (String name : needed) {
            QOpGroup grp = getOpGroup(name);
            if (grp == null) {
                throw new NullPointerException("Operation Group not found");
            }
            List<QOperation> temp = QueryDAO.opMap.get(name);
            Session session = sessionFactory.getCurrentSession();
            if (temp == null) {
                // get the op_group
                //Criteria cr = session.createCriteria(QOperation.class);
                //cr.add(Restrictions.eq("qOpGroupName", name));
                //temp = (List<QOperation>) cr.list();
                try {
                    CriteriaBuilder builder = session.getCriteriaBuilder();
                    CriteriaQuery<QOperation> criteria = builder.createQuery(QOperation.class);
                    Root<QOperation> root = criteria.from(QOperation.class);
                    criteria.select(root).where(builder.equal(root.get("qOpGroupName"), name));
                    temp = session.createQuery(criteria).getResultList();
                    QueryDAO.opMap.put(name, temp);
                } catch (Exception ex) {
                    logger.error("Unable to fetch query operations from the database.", ex);
                    throw ex;
                }
            }

            String sql = grp.getQuery();
            List<QueryChoiceDTO> choices = null;
            if ( !isNullorEmpty(sql)) {
                NativeQuery query = session.createNativeQuery( sql );
                if(!sql.contains( "NAME" ) && !sql.contains( "VAL2" )) {
                    query.addScalar( "VAL", StandardBasicTypes.STRING );
                }
                if ( sql.contains( ":businessUnit" ) ) {
                    query.setParameter( "businessUnit", buList.get( 0 ) );
                }
                if ( sql.contains( ":buList" ) ) {
                    query.setParameter( "buList", buList );
                }
                if ( sql.contains( ":securityGroups" ) ) {
                    query.setParameter( "securityGroups", securityGroups );
                }
                if ( sql.contains( "\"NAME\"" ) ) {
                    List<Object[]> queryResponse = query.list();
                    choices = new ArrayList<>();
                    for ( Object[] line : queryResponse ) {
                        QueryChoiceDTO tmp = new QueryChoiceDTO();
                        tmp.setId( (String) line[0] );
                        if((line[1] != null)) {
                            tmp.setName( (String) line[0] + " - " +  (String) line[1]);
                        } else {
                            tmp.setName( "" );
                        }
                        choices.add( tmp );
                    }
                } else if (sql.contains( "VAL2" ) ) {
                    List<Object[]> queryResponse = query.list();
                    choices = new ArrayList<>();
                    for ( Object[] line : queryResponse ) {
                        QueryChoiceDTO tmp = new QueryChoiceDTO();
                        tmp.setId( (String) line[0] );
                        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                            tmp.setVal2(String.valueOf(line[1]));
                        } else {
                            tmp.setVal2(String.valueOf(line[1]));
                        }
                        choices.add( tmp );
                    }
                } else {
                    List<String> queryResponse = query.list();
                    choices = new ArrayList<>();
                    for (String line : queryResponse) {
                        QueryChoiceDTO tmp = new QueryChoiceDTO();
                        tmp.setId(line);
                        tmp.setName("");
                        choices.add(tmp);
                    }
                }
            } else {
                sql = "SELECT Q_VALUE, DISPLAY_KEY FROM Q_CHOICE WHERE OP_ID = :opid ORDER BY Q_ORDER";
            }
            if (temp != null && temp.size() > 0) {
                // process list for choice items and convert to DTO
                for (QOperation q : temp) {
                    QueryOperationDTO qop = new QueryOperationDTO();
                    BeanUtils.copyProperties(q, qop);
                    if (qop.getValueType() != null && qop.getValueType().contains("choice")) {
                        if (choices == null) {
                            NativeQuery query = session.createNativeQuery(sql);
                            query.setParameter("opid", qop.getId());
                            List<Object[]> queryResponse = query.list();
                            choices = new ArrayList<>();
                            for (Object[] line : queryResponse) {
                                QueryChoiceDTO tmp = new QueryChoiceDTO();
                                tmp.setId((String) line[0]);
                                tmp.setName((String) line[1]);
                                choices.add(tmp);
                            }
                        }
                        qop.setChoices(choices);
                    }
                    response.add(qop);
                }
            }
        }
        return response;
    }

    public QOpGroup getOpGroup ( String name ) {
        Session session = sessionFactory.getCurrentSession();
        return getOpGroup(session, name);
    }

    public QOpGroup getOpGroup ( Session session, String name ) {
        QOpGroup response = QueryDAO.groupMap.get( name );
        if ( response == null ) {
            //Criteria cr = session.createCriteria( QOpGroup.class );
            //cr.add( Restrictions.eq( "name", name ) );
            //response = (QOpGroup) cr.uniqueResult();
            try {
                CriteriaBuilder builder = session.getCriteriaBuilder();
                CriteriaQuery<QOpGroup> criteria = builder.createQuery(QOpGroup.class);
                Root<QOpGroup> root = criteria.from(QOpGroup.class);
                criteria.select(root).where(builder.equal(root.get("name"), name));
                response = session.createQuery(criteria).getSingleResult();
                QueryDAO.groupMap.put(name, response);
            } catch (NoResultException e) {
                return null;
            } catch (Exception ex) {
                logger.error("unable to fetch opGroup: " + name);
                logger.error("Unable to fetch OP group record by name in the database. ", ex);
            }
        }
        return response;
    }

    public List<QSavedQuery> getSavedQueries ( String login, String qType, String businessUnit ) {
        logger.debug( "login: " + login );
        logger.debug( "qType: " + qType );
        List<QSavedQuery> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        //Criteria cr = session.createCriteria( QSavedQuery.class );
        //cr.add( Restrictions.eq( "ownerId", login ) );
        //cr.add( Restrictions.eq( "qType", qType ) );
        //response = (List<QSavedQuery>) cr.list();
        try {
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<QSavedQuery> criteria = builder.createQuery(QSavedQuery.class);
            Root<QSavedQuery> root = criteria.from(QSavedQuery.class);
            criteria.select(root).where(
                    builder.equal(root.get("ownerId"), login),
                    builder.equal(root.get("qType"), qType),
                    builder.or(builder.equal(root.get("businessUnit"), businessUnit),
                            builder.isNull(root.get("businessUnit"))));

            response = session.createQuery(criteria).getResultList();
            logger.debug("getSavedQueries count = " + response.size());
        } catch (Exception ex) {
            logger.error("Unable to fetch saved query records by login and query type from the database. ", ex);
        }
        return response;
    }

    public QSavedQuery getDefaultQuery ( String login, String qType, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        //Criteria cr = session.createCriteria( QSavedQuery.class );
        //cr.add( Restrictions.eq( "ownerId", login ) );
        //cr.add( Restrictions.eq( "qType", qType ) );
        //cr.add( Restrictions.eq( "qDefault", "T" ) );
        //QSavedQuery response = (QSavedQuery) cr.uniqueResult();
        QSavedQuery response = null;
        try {
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<QSavedQuery> criteria = builder.createQuery(QSavedQuery.class);
            Root<QSavedQuery> root = criteria.from(QSavedQuery.class);
            criteria.select(root).where(
                    builder.equal(root.get("ownerId"), login),
                    builder.equal(root.get("qType"), qType),
                    builder.equal(root.get("qDefault"), "T"),
                    builder.or(builder.equal(root.get("businessUnit"), businessUnit),
                            builder.isNull(root.get("businessUnit"))));
            response = session.createQuery(criteria).getSingleResult();
        } catch (NoResultException e) {
            return null;
        } catch (Exception ex) {
            logger.error("No default query records in the database.", ex);
        }
        return response;
    }

    public int clearDefaultQuery ( String login, String qType, String ownerId) {
        Session session = sessionFactory.getCurrentSession();
        List<String> loginIdList = new ArrayList<>();
        loginIdList.add(login);
        return clearDefaultQuery(session, loginIdList, qType, ownerId);
    }

    public int clearDefaultQuery ( List<String> loginIdList, String qType, String ownerId) {
        Session session = sessionFactory.getCurrentSession();
        return clearDefaultQuery(session, loginIdList, qType, ownerId);
    }

    public int clearDefaultQuery (Session session, List<String> loginIdList, String qType, String ownerId) {
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append( "UPDATE Q_SAVED_QUERY \n" );
        sql.append( "SET Q_DEFAULT = 'F', \n" );
        sql.append("OWNER_ID = :ownerId \n");
        sql.append( "WHERE OWNER_ID in :loginIdList \n" );
        sql.append( "AND Q_TYPE = :qType \n" );
        sql.append( "AND Q_DEFAULT = 'T' " );
        logger.debug( sql.toString() );
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameterList( "loginIdList", loginIdList );
        query.setParameter( "qType", qType );
        query.setParameter("ownerId", ownerId);
        int changeCnt = query.executeUpdate();
        return changeCnt;
    }
    public int clearPublicDefaultQueries(List<Long> securityGroups, String qType, String ownerId) {
        Session session = sessionFactory.getCurrentSession();
        return clearPublicDefaultQueries(session, securityGroups, qType, ownerId);
    }

    public int clearPublicDefaultQueries(Session session, List<Long> securityGroups, String qType, String ownerId) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("UPDATE Q_SAVED_QUERY \n"); // no alias here
        sql.append("SET Q_DEFAULT = 'F', \n");
        sql.append("OWNER_ID = :ownerId \n");
        sql.append("WHERE SAVE_PUBLIC = 'T' \n");
        sql.append("AND Q_DEFAULT = 'T' \n");
        sql.append("AND Q_TYPE = :qType \n" );
        sql.append("AND NOT EXISTS ( \n");
        sql.append("    SELECT 1 FROM Q_SAVED_QUERY_SEC_GRP_REL rel \n");
        sql.append("    WHERE rel.Q_SAVED_QUERY_ID = Q_SAVED_QUERY.ID \n"); // reference full table name
        sql.append("    AND rel.AC_SECURITY_GROUP_PK NOT IN (:securityGroups) \n");
        sql.append(") \n");
        sql.append("AND ( \n");
        sql.append("    SELECT COUNT(DISTINCT rel.AC_SECURITY_GROUP_PK) \n");
        sql.append("    FROM Q_SAVED_QUERY_SEC_GRP_REL rel \n");
        sql.append("    WHERE rel.Q_SAVED_QUERY_ID = Q_SAVED_QUERY.ID \n");
        sql.append(") = :groupCount \n");
        logger.debug(sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("securityGroups", securityGroups);
        query.setParameter("ownerId", ownerId);
        query.setParameter("groupCount", securityGroups.size());
        query.setParameter( "qType", qType );

        return query.executeUpdate();
    }

    public QSavedQuery saveQuery ( String login, Long id, String name, String qType, String qDefault, String conditions,
                                   String savePublic, String businessUnit, String supervisedLoginId, String additionalProperties ) {
        Session session = sessionFactory.getCurrentSession();
        return saveQuery(session, login, id, name, qType, qDefault, conditions, savePublic, businessUnit, supervisedLoginId, additionalProperties);
    }

    public QSavedQuery saveQuery (Session session, String login, Long id, String name, String qType, String qDefault,
                                  String conditions, String savePublic, String businessUnit, String supervisedLoginId, String additionalProperties) {
        if ( "T".equals( qDefault ) ) {
            int changeCnt = clearDefaultQuery( login, qType, login);
            logger.debug( "QueryDAO.saveQuery.changeCnt: " + changeCnt );
        }

        if ( id == null || id == 0 ) {
            // new query to save
            QSavedQuery newq = new QSavedQuery();
            newq.setOwnerId( login );
            newq.setName( name );
            newq.setqType( qType );
            newq.setqDefault( qDefault );
            newq.setConditions( conditions );
            newq.setSavePublic(savePublic != null ? savePublic : "F");
            newq.setBusinessUnit(businessUnit);
            newq.setSupervisedLoginId(supervisedLoginId);
            newq.setAdditionalProperties(additionalProperties);
            session.save( newq );
            return newq;
        } else {
            // updateRelation existing query
            //Criteria cr = session.createCriteria( QSavedQuery.class );
            //cr.add( Restrictions.eq( "id", id ) );
            //cr.add( Restrictions.eq( "ownerId", login ) );
            //cr.add( Restrictions.eq( "qType", qType ) );
            //QSavedQuery myq = (QSavedQuery) cr.uniqueResult();

            QSavedQuery myq = null;
            try {
                CriteriaBuilder builder = session.getCriteriaBuilder();
                CriteriaQuery<QSavedQuery> criteria = builder.createQuery(QSavedQuery.class);
                Root<QSavedQuery> root = criteria.from(QSavedQuery.class);

                List<Predicate> predicates = new ArrayList<>(4);
                predicates.add(builder.equal(root.get("id"), id));
                predicates.add(builder.equal(root.get("qType"), qType));

                criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

                myq = session.createQuery(criteria).getSingleResult();
                if(myq != null) {
                    myq.setConditions(conditions);
                    myq.setAdditionalProperties(additionalProperties);
                    myq.setName(name);
                    myq.setqDefault(qDefault);
                    if (savePublic != null) {
                        myq.setSavePublic(savePublic);
                    }
                    myq.setSupervisedLoginId(supervisedLoginId);
                    myq.setOwnerId(login);
                }
                session.save(myq);
            } catch (NoResultException e) {
                return null;
            } catch (Exception ex) {
                logger.error("No saved query record in the database. Unable to save", ex);
            }
            return myq;
        }
    }

    public QSavedQuery getQueryById(long id) {
        Session session = sessionFactory.getCurrentSession();
        //Criteria cr = session.createCriteria( QSavedQuery.class );
        //cr.add( Restrictions.eq( "id", id ) );
        //QSavedQuery userQuery = (QSavedQuery) cr.uniqueResult();
        QSavedQuery userQuery = null;
        try {
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<QSavedQuery> criteria = builder.createQuery(QSavedQuery.class);
            Root<QSavedQuery> root = criteria.from(QSavedQuery.class);
            criteria.select(root).where(builder.equal(root.get("id"), id));
            userQuery = session.createQuery(criteria).getSingleResult();
        } catch (NoResultException e) {
            return null;
        } catch (Exception ex) {
            logger.error("Unable to fetch query record by ID in the database. ", ex);
        }
        return userQuery;
    }

    public boolean deleteUserQuery ( QSavedQuery userQuery ) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.delete( userQuery );
            tx.commit();
            session.close();
            isSuccess = true;
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public QField getFieldById ( Long id ) {
        QField response = QueryDAO.allField.get( id );
        if ( response == null ) {
            loadAllFields();
            response = QueryDAO.allField.get( id );
        }
        return response;
    }

    public QField getFieldByDBKey ( String dbKey ) {
        QField response = QueryDAO.fieldList.get( dbKey );
        if ( response == null ) {
            loadAllFields();
            response = QueryDAO.fieldList.get( dbKey );
        }
        return response;
    }

    public QField getCustomField ( String dbField ) throws Throwable {
        Session session = sessionFactory.getCurrentSession();
        return getCustomField(session, dbField);
    }

    public QField getCustomField ( Session session, String dbField ) throws Throwable {
        QField qField = null;
        try {
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<QField> criteria = builder.createQuery(QField.class);
            Root<QField> root = criteria.from(QField.class);
            criteria.select(root).where(
                    builder.equal(root.get("dbField"), dbField),
                    builder.ge(root.get("id"), 100000));
            qField = session.createQuery(criteria).getSingleResult();
        } catch (NoResultException e) {
            return null;
        } catch (Exception ex) {
            logger.error("Unable to fetch custom field record by DBField and id in the database. ", ex);
            throw ex;
        }
        return qField;
    }

    public QTypeFields getTypeField ( String qType, Long fieldId ) throws Throwable {
        Session session = sessionFactory.getCurrentSession();
        return getTypeField(session, qType, fieldId);
    }

    public QTypeFields getTypeField ( Session session, String qType, Long fieldId ) throws Exception {

        //Criteria cr = session.createCriteria( QTypeFields.class );
        //cr.add( Restrictions.eq( "qType", qType ) );
        //cr.add( Restrictions.ge( "qFieldId", fieldId ) );
        //QTypeFields qTypeField = (QTypeFields) cr.uniqueResult();
        QTypeFields qTypeField = null;
        try {
//            CriteriaBuilder builder = session.getCriteriaBuilder();
//            CriteriaQuery<QTypeFields> criteria = builder.createQuery(QTypeFields.class);
//            Root<QTypeFields> root = criteria.from(QTypeFields.class);
//            criteria.select(root).where(
//                    builder.equal(root.get("qType"), qType),
//                    builder.ge(root.get("qFieldId"), fieldId));
            String sql = "SELECT Q_FIELD_ID, Q_TYPE, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME FROM Q_TYPE_FIELDS WHERE Q_TYPE = :qtype AND Q_FIELD_ID = :id";
            TypedQuery query = session.createNativeQuery(sql, QTypeFields.class);
            query.setParameter("qtype", qType);
            query.setParameter("id", fieldId);
            qTypeField = (QTypeFields) query.getSingleResult();
        } catch (NoResultException e) {
            return null;
        } catch (Exception ex) {
            logger.error("Unable to fetch custom field record by DBField and id in the database. ", ex);
            throw ex;
        }
        return qTypeField;
    }

    public List<QChoice> getOperationChoices(String opId) {
        Session session = sessionFactory.getCurrentSession();
        return getOperationChoices(session, opId);
    }

    public List<QChoice> getOperationChoices(Session session, String opId) {

        List<QChoice> choices = null;
        try {
            String sql = "SELECT OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY FROM Q_CHOICE WHERE OP_ID = :opid ORDER BY Q_ORDER, Q_VALUE";
            TypedQuery query = session.createNativeQuery(sql, QChoice.class);
            query.setParameter("opid", opId);

            choices = query.getResultList();
        } catch (Exception ex) {
            logger.error("Unable to fetch operation choices by op id from the database. ", ex);
        }
        if (choices == null) {
            choices = new ArrayList<>();
        }
        return choices;
    }

    public QOperation getOpById ( String id ) {
        QOperation qop = QueryDAO.allOps.get( id );
        if ( qop == null ) {
            loadStaticOps();
            qop = QueryDAO.allOps.get( id );
        }

        return qop;
    }

    public List<String> getJoinText ( String queryType, String tableName ) {
        List<String> jlist = new ArrayList<>();
        List<QJoin> joins = getJoin(queryType, tableName);
        if ( !joins.isEmpty() ) {
            for ( QJoin j : joins ) {
                jlist.add(j.getJoinText());
            }
        }
        return jlist;
    }

    public List<QJoin> getJoin (String queryType, String tableName ) {
        Session session = sessionFactory.getCurrentSession();
        //Criteria cr = session.createCriteria( QJoin.class );
        //cr.add( Restrictions.eq( "qType", queryType ) );
        //cr.add( Restrictions.eq( "joinTable", tableName ) );
        //List<QJoin> joins = (List<QJoin>) cr.list();

        String sql = "SELECT * FROM Q_JOIN WHERE Q_TYPE = :qType AND JOIN_TABLE = :tableName";
        TypedQuery query = session.createNativeQuery(sql, QJoin.class);
        query.setParameter("qType", queryType);
        query.setParameter("tableName", tableName);

        List<QJoin> joins = query.getResultList();
//        try {
//            CriteriaBuilder builder = session.getCriteriaBuilder();
//            CriteriaQuery<QJoin> criteria = builder.createQuery(QJoin.class);
//            Root<QJoin> root = criteria.from(QJoin.class);
//            criteria.select(root).where(
//                    builder.equal(root.get("qType"), queryType),
//                    builder.equal(root.get("joinTable"), tableName));
//            joins = session.createQuery(criteria).getResultList();
//        } catch (Exception ex) {
//            logger.error("Unable to fetch operation choices by op id from the database. ", ex);
//        }

        if ( joins == null ) {
            joins = new ArrayList<>();
        }
        return joins;
    }

    public boolean saveField(Session session, QField qField, boolean isNew) {
        if (isNew) {
            session.persist(qField);
        } else {
            session.update(qField);
        }
        QueryDAO.allField.put( qField.getId(), qField );
        QueryDAO.fieldList.put( qField.getDbField(), qField );
        return true;
    }

    /**
     * Clear query field caches to force reload from database.
     * Safe to call - caches will be automatically repopulated on next access.
     * Call this after updating Q_FIELD records via native SQL to ensure grid displays updated values.
     */
    public static void clearQueryFieldCaches() {
        logger.info("Clearing query field caches to force reload from database");
        if (fieldMap != null) {
            fieldMap.clear();
        }
        if (quickMap != null) {
            quickMap.clear();
        }
        if (allField != null) {
            allField.clear();
        }
        if (fieldList != null) {
            fieldList.clear();
        }
    }

    // API to add items to query
    public boolean saveField(QField qField, boolean isNew) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if (isNew) {
                session.persist(qField);
            } else {
                session.update(qField);
            }
            tx.commit();
            QueryDAO.allField.put( qField.getId(), qField );
            QueryDAO.fieldList.put( qField.getDbField(), qField );
        } catch(Throwable e) {
            if ( tx != null ) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw(e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public boolean deleteField(QField qField) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.delete(qField);
            tx.commit();
            QueryDAO.allField.remove( qField.getId() );
        } catch(Throwable e) {
            if ( tx != null ) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw(e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public boolean saveOpGroup(QOpGroup opGroup, boolean isNew, Session session) throws Throwable {
        if (isNew) {
            session.persist(opGroup);
        } else {
            session.update(opGroup);
        }
        return true;
    }

    public boolean deleteOpGroup(QOpGroup opGroup, Session session) throws Throwable {
        session.delete(opGroup);
        return true;
    }

    public boolean saveOperation(QOperation op, boolean isNew, Session session) throws Throwable {
        if (isNew) {
            session.persist(op);
        } else {
            session.update(op);
        }
        return true;
    }

    public boolean deleteOperation(QOperation op, Session session) throws Throwable {
        session.delete(op);
        return true;
    }

    public boolean saveChoice(QChoice choice, boolean isNew, Session session) throws Throwable {
        if ( isNew ) {
            session.persist(choice);
        } else {
            session.update(choice);
        }
        return true;
    }

    public boolean deleteChoice(QChoice choice, Session session) throws Throwable {
        session.delete(choice);
        return true;
    }

    public boolean saveJoin(QJoin join) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );

            session.persist(join);

            tx.commit();

        } catch(Throwable e) {
            if ( tx != null ) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw(e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public boolean deleteJoin(QJoin join) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.delete(join);
            tx.commit();
        } catch(Throwable e) {
            if ( tx != null ) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw(e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public boolean saveTypeField(Session session, QTypeFields typeField, boolean isNew) throws Exception {
        if (isNew) {
            session.persist(typeField);
        } else {
            session.update(typeField);
        }
        fieldMap.remove(typeField.getqType());
        return true;
    }

    public boolean saveTypeField(QTypeFields typeField, boolean isNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if (isNew) {
                session.persist(typeField);
            } else {
                session.update(typeField);
            }

            tx.commit();
            fieldMap.remove(typeField.getqType());
        } catch(Throwable e) {
            if ( tx != null ) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw(e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public boolean deleteTypeField(QTypeFields typeField) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.delete(typeField);
            tx.commit();

        } catch(Throwable e) {
            if ( tx != null ) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw(e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public List<QSavedQuerySecGrpRel> getActiveQSavedQuerySecGrpRelList(long id) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "qSavedQueryId", id));
        return queryList(QSavedQuerySecGrpRel.class, conditions);
    }


    public int deleteAllSecGrp(long id){
        Session session = sessionFactory.getCurrentSession();
        return deleteAllSecGrp(session, id);
    }

    public int deleteAllSecGrp(Session session, long id) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("DELETE FROM Q_SAVED_QUERY_SEC_GRP_REL ");
        sql.append("WHERE Q_SAVED_QUERY_ID = :id ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("id", id);
        int deleteCount = query.executeUpdate();
        return deleteCount;
    }

    public List<QSavedQuery> getPrivateAndPublicQueries(String login, String qType, List<Long> secGroupIdList,
                                                        String businessUnit) {
        List<QSavedQuery> response = null;
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 1024 );
        sb.append(" SELECT a.ID, a.OWNER_ID, a.NAME, a.Q_TYPE, a.Q_DEFAULT, a.CONDITIONS, a.SAVE_PUBLIC, a.BUSINESS_UNIT, \n");
        sb.append("  a.SUPERVISED_LOGIN_ID, a.ADDITIONAL_PROPERTIES \n");
        sb.append(" FROM Q_SAVED_QUERY a \n");
        sb.append(" LEFT JOIN Q_SAVED_QUERY_SEC_GRP_REL b ON \n");
        sb.append(" ( a.ID = b.Q_SAVED_QUERY_ID ) \n");
        sb.append(" LEFT JOIN Q_SAVED_QUERY_AC_ID_REL c ON \n");
        sb.append(" ( a.ID = c.Q_SAVED_QUERY_ID ) \n");
        sb.append(" WHERE a.Q_TYPE = :qType \n");
        sb.append(" AND ((a.BUSINESS_UNIT = :businessUnit) OR (a.BUSINESS_UNIT IS NULL)) \n");
        sb.append(" AND ((a.SAVE_PUBLIC = 'T'  AND b.AC_SECURITY_GROUP_PK IN :secGroupIdList )\n OR");
        sb.append(" (c.LOGINID = :login) \n OR");
        sb.append(" a.OWNER_ID = :login)");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("qType", qType);
        query.setParameterList("secGroupIdList", secGroupIdList);
        query.setParameter("login", login);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> qlist = query.list();
        response = new ArrayList<>();
        for (Object item[] : qlist) {
            QSavedQuery dto = new QSavedQuery();
            dto.setId(((BigDecimal) item[0]).longValue());
            dto.setOwnerId((String) item[1]);
            dto.setName((String) item[2]);
            dto.setqType((String) item[3]);
            dto.setqDefault((String) item[4]);
            dto.setConditions(getClobbedItemBasedOnDb(item[5]));
            dto.setSavePublic((String) item[6]);
            dto.setBusinessUnit((String) item[7]);
            dto.setSupervisedLoginId(StringHelper.getStringValueFromQueryResult(item[8]));
            dto.setAdditionalProperties(getClobbedItemBasedOnDb(item[9]));
            response.add(dto);
        }
        return response;
    }

    public List<QFieldWithDBInfo> getQueryFieldsWithDbInfo (String queryType ) throws Exception {
        List<QFieldWithDBInfo> response = null;
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 1024 );
        sb.append( "SELECT Q_FIELD.ID, \n" );
        sb.append( "Q_FIELD.DISPLAY_KEY, \n" );
        sb.append( "COALESCE(Q_TYPE_FIELDS.GROUPING_KEY, Q_FIELD.GROUPING_KEY) GROUPING_KEY, \n" );
        sb.append( "COALESCE(Q_TYPE_FIELDS.Q_OP_GROUP_NAME, Q_FIELD.Q_OP_GROUP_NAME) Q_OP_GROUP_NAME, \n" );
        sb.append( "Q_TYPE_FIELDS.MRU_NAME, \n" );
        sb.append( "Q_TYPE_FIELDS.MODAL_NAME, \n" );
        sb.append( "Q_FIELD.FORCE_UPPER, \n" );
        sb.append( "Q_FIELD.DB_FIELD \n" );
        sb.append( "FROM Q_FIELD \n" );
        sb.append( "INNER JOIN Q_TYPE_FIELDS ON Q_TYPE_FIELDS.Q_FIELD_ID = Q_FIELD.ID \n" );
        sb.append( "WHERE Q_TYPE_FIELDS.Q_TYPE = :qtype \n" );
        sb.append( "ORDER BY Q_TYPE_FIELDS.Q_ORDER" );

        //logger.debug( sb.toString() );
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "qtype", queryType );

        List<Object[]> qlist = query.list();
        response = new ArrayList<>();

        for ( Object item[] : qlist ) {
            QFieldWithDBInfo dto = new QFieldWithDBInfo();
            dto.setId( ( (BigDecimal) item[0] ).longValue() );
            dto.setDisplayKey( (String) item[1] );
            dto.setGroupingKey( (String) item[2] );
            dto.setqOpGroupName( (String) item[3] );
            dto.setMruName( (String) item[4] );
            dto.setModalName( (String) item[5] );
            dto.setForceUpper( "T".equals((String) item[6]) );
            dto.setDbField( (String) item[7] );

            response.add( dto );
        }
        return response;
    }
    // Delegate function that identifies which type of query funtion should handle the post processing.
    // Returns true if data type specific query function is not available.
    public boolean postProcessQueryResult(Field queryField, Object queryFieldValue, QuerySpecificDTO querySpecificDTO) throws Exception {
        boolean conditionPassed = true;
        if (queryField.getType().equals(String.class)) {
            conditionPassed = postProcessStringQuery(queryFieldValue, querySpecificDTO);
        } else if (queryField.getType().equals(BigDecimal.class)
                || queryField.getType().equals(Long.class)
                || queryField.getType().equals(long.class)
                || queryField.getType().equals(Integer.class)
                || queryField.getType().equals(int.class)) {
            conditionPassed = postProcessNumberQuery(queryFieldValue, querySpecificDTO);
        } else if (queryField.getType().equals(Date.class)) {
            conditionPassed = postProcessDateQuery(queryFieldValue, querySpecificDTO);
        }
        return conditionPassed;
    }

    // Handles post processing for String type query. Returns false if operation id specific implementation is not available.
    public boolean postProcessStringQuery(Object queryFieldValue, QuerySpecificDTO querySpecificDTO) throws Exception {
        boolean conditionPassed = false;
        String currVal = (String) queryFieldValue;
        QOperation qOperation = querySpecificDTO.getOp();
        String operationId = qOperation.getId();
        List<String> targetValues = querySpecificDTO.getValues();
        String targetVal = !(isNull(targetValues) || targetValues.size() == 0) ? targetValues.get(0): null;

        switch (operationId) {
            // Text equals
            case "1":
            case "21":
            case "31":
            case "41":
                conditionPassed = (isNullorEmpty(currVal) && isNullorEmpty(targetVal))
                        || (!isNullorEmpty(currVal) && currVal.equals(targetVal));
                break;
            // Text which starts with
            case "2":
            case "22":
            case "32":
            case "42":
                conditionPassed = (isNullorEmpty(currVal) && isNullorEmpty(targetVal))
                        || (!isNullorEmpty(currVal) && currVal.startsWith(targetVal));
                break;
            // Text which contains
            case "3":
            case "23":
            case "33":
            case "43":
            case "57":
                conditionPassed = (isNullorEmpty(currVal) && isNullorEmpty(targetVal))
                        || (!isNullorEmpty(currVal) && currVal.contains(targetVal));
                break;
            // Text which ends with
            case "4":
            case "24":
            case "34":
            case "44":
                conditionPassed = (isNullorEmpty(currVal) && isNullorEmpty(targetVal))
                        || (!isNullorEmpty(currVal) && currVal.endsWith(targetVal));
                break;
            // Text which is blank
            case "5":
            case "25":
            case "35":
            case "45":
                conditionPassed = isNullorEmpty(currVal);
                break;
            // Text which is not blank
            case "6":
            case "26":
            case "36":
            case "46":
                conditionPassed = !isNullorEmpty(currVal);
                break;
            // Text which does not start with
            case "7":
            case "37":
                conditionPassed = (isNullorEmpty(currVal) && !isNullorEmpty(targetVal))
                        || (!isNullorEmpty(currVal) && isNullorEmpty(targetVal))
                        || (!isNullorEmpty(currVal) && !currVal.startsWith(targetVal));
                break;
            // Text which does not contain
            case "8":
            case "38":
                conditionPassed = (isNullorEmpty(currVal) && !isNullorEmpty(targetVal))
                        || (!isNullorEmpty(currVal) && isNullorEmpty(targetVal))
                        || (!isNullorEmpty(currVal) && !currVal.contains(targetVal));
                break;
            // text which does not end with
            case "9":
            case "39":
                conditionPassed = (isNullorEmpty(currVal) && !isNullorEmpty(targetVal))
                        || (!isNullorEmpty(currVal) && isNullorEmpty(targetVal))
                        || (!isNullorEmpty(currVal) && !currVal.endsWith(targetVal));
                break;
            // Text contained in list
            case "10":
            case "40":
                conditionPassed = !isNullorEmpty(currVal) && targetValues.contains(currVal);
                break;
            default:
                break;
        }
        return conditionPassed;
    }

    // Handles post processing for String type query. Returns false if operation id specific implementation is not available.
    public boolean postProcessNumberQuery(Object queryValue, QuerySpecificDTO querySpecificDTO) throws Exception {
        boolean conditionPassed = false;
        BigDecimal currVal = !isNull(queryValue) ? new BigDecimal(queryValue.toString()): null;
        QOperation qOperation = querySpecificDTO.getOp();
        String operationId = qOperation.getId();

        List<Object> objectTargetList = querySpecificDTO.getValues();
        List<BigDecimal> targetValues = new ArrayList<>();
        for (Object val: objectTargetList) {
            String stringNum = val.toString();
            if (isNullorEmpty(stringNum)) {
                continue;
            }
            targetValues.add(new BigDecimal(stringNum));
        }

        if (isNull(targetValues) || targetValues.size() == 0) {
            return false;
        }
        BigDecimal targetVal = targetValues.get(0);

        switch (operationId) {
            // Number equals
            case "51":
                conditionPassed = !isNull(currVal) && currVal.compareTo(targetVal) == 0;
                break;
            // Number is less than
            case "52":
                conditionPassed = !isNull(currVal) && currVal.compareTo(targetVal) < 0;
                break;
            // Number is greater than
            case "53":
                conditionPassed = !isNull(currVal) && currVal.compareTo(targetVal) > 0;
                break;
            // Number is less than or equal
            case "54":
                conditionPassed = !isNull(currVal) && currVal.compareTo(targetVal) <= 0;
                break;
            // Number is greater than or equal
            case "55":
                conditionPassed = !isNull(currVal) && currVal.compareTo(targetVal) >= 0;
                break;
            // Number not equal
            case "56":
                conditionPassed = !isNull(currVal) && currVal.compareTo(targetVal) != 0;
                break;
            default:
                break;
        }
        return conditionPassed;
    }

    // Handles post processing for Date type query. Returns false if operation id specific implementation is not available.
    public boolean postProcessDateQuery(Object queryFieldValue, QuerySpecificDTO querySpecificDTO) throws Exception {
        boolean conditionPassed = false;
        QOperation qOperation = querySpecificDTO.getOp();
        String operationId = qOperation.getId();

        if (isNull(queryFieldValue)) {
            // Operation Id 110: Date which is blank
            return "110".equals(operationId);
        } else if ("111".equals(operationId)) {
            // Operation Id 110: Date which is not blank
            return true;
        }

        String backUpDateFormat = "MM/dd/yyyy";
        Date currVal = dateUtils.getDateFromISOString(queryFieldValue.toString());
        List<Object> objectTargetList = querySpecificDTO.getValues();
        Date targetDateBegin;
        Date targetDateEnd;
        int fromDays = 0;
        int toDays = 0;
        int temp;

        switch (operationId) {
            // Date is on
            case "101":
                targetDateBegin = dateUtils.convertObjectToDate(objectTargetList.get(0), backUpDateFormat);
                targetDateEnd = dateUtils.addDay(targetDateBegin, 1);
                conditionPassed = currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd));
                break;
            // Date is before
            case "102":
                targetDateEnd = dateUtils.truncate(dateUtils.convertObjectToDate(objectTargetList.get(0), backUpDateFormat));
                conditionPassed = currVal.before(targetDateEnd);
                break;
            // Date is after
            case "103":
                targetDateBegin = dateUtils.truncate(dateUtils.convertObjectToDate(objectTargetList.get(0), backUpDateFormat));
                conditionPassed = currVal.after(targetDateBegin);
                break;
            // Date is between
            case "104":
                targetDateBegin = dateUtils.truncate(dateUtils.convertObjectToDate(objectTargetList.get(0), backUpDateFormat));
                targetDateEnd = dateUtils.truncate(dateUtils.convertObjectToDate(objectTargetList.get(1), backUpDateFormat));
                conditionPassed = currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd));
                break;
            // Date in last X days
            case "105":
                fromDays = -(((int) objectTargetList.get(0)) + 1);
                targetDateEnd= dateUtils.endDate(dateUtils.getCurrentUTCDate());
                targetDateBegin = dateUtils.addDay(targetDateEnd, fromDays);
                conditionPassed = currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd));
                break;
            // Date in next X days
            case "106":
                toDays = (((int) objectTargetList.get(0)));
                targetDateBegin= dateUtils.getTruncateDBDate();
                targetDateEnd = dateUtils.addDay(targetDateBegin, toDays);
                conditionPassed = currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd));
                break;
            // Date in between last X to Y days
            case "107":
                fromDays = (((int) objectTargetList.get(0)));
                toDays = (((int) objectTargetList.get(1)));
                if (fromDays < toDays) {
                    temp = fromDays;
                    fromDays = toDays;
                    toDays = temp;
                }
                fromDays = -fromDays;
                toDays = -toDays;
                targetDateBegin= dateUtils.addDay(dateUtils.getTruncateDBDate(), fromDays);
                targetDateEnd = dateUtils.addDay(dateUtils.getTruncateDBDate(), toDays);
                conditionPassed = currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd));
                break;
            // Date in between next X to Y days
            case "108":
                fromDays = (((int) objectTargetList.get(0)));
                toDays = (((int) objectTargetList.get(1)));
                if (fromDays > toDays) {
                    temp = fromDays;
                    fromDays = toDays;
                    toDays = temp;
                }
                targetDateBegin= dateUtils.addDay(dateUtils.getTruncateDBDate(), fromDays);
                targetDateEnd = dateUtils.addDay(dateUtils.getTruncateDBDate(), toDays);
                conditionPassed = currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd));
                break;
            // Date in between last X to next Y days
            case "109":
                fromDays = (((int) objectTargetList.get(0)));
                toDays = (((int) objectTargetList.get(1)));
                fromDays = -fromDays;
                targetDateBegin= dateUtils.addDay(dateUtils.getTruncateDBDate(), fromDays);
                targetDateEnd = dateUtils.addDay(dateUtils.getTruncateDBDate(), toDays);
                conditionPassed = currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd));
                break;
            default:
                break;
        }
        return conditionPassed;
    }

    public List<QSavedQuerySecGrpRel> getAllQSavedQuerySecGrpRelList(Session session, long id) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "qSavedQueryId", id));
        return queryList(QSavedQuerySecGrpRel.class, conditions, session);
    }

    public List<QSavedQueryAcIdRel> getAllQSavedQueryAcIdRelList(long id) {
        Session session = sessionFactory.getCurrentSession();
        return getAllQSavedQueryAcIdRelList(session, id);
    }

    public List<QSavedQueryAcIdRel> getAllQSavedQueryAcIdRelList(Session session, long id) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "qSavedQueryId", id));
        return queryList(QSavedQueryAcIdRel.class, conditions, session);
    }

    public List<QSavedQueryAcIdRelDTO> getActiveQSavedQueryAcIdRelList(long id) {
        List<QSavedQueryAcIdRelDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT AC_ID_REL.LOGINID, \n");
        sb.append("     AC_IDS.FIRSTNAME, \n");
        sb.append("     AC_IDS.LASTNAME \n");
        sb.append(" FROM Q_SAVED_QUERY_AC_ID_REL AC_ID_REL \n");
        sb.append(" LEFT JOIN AC_IDS AC_IDS ON \n");
        sb.append("     AC_IDS.LOGINID = AC_ID_REL.LOGINID AND AC_IDS.DFLT_BUSINESS_UNIT = AC_ID_REL.BUSINESS_UNIT \n");
        sb.append(" WHERE AC_ID_REL.Q_SAVED_QUERY_ID = :id \n");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("id", id);

        List<Object[]> qlist = query.list();

        response = qlist.stream().map(QSavedQueryAcIdRelDTO::new).collect(Collectors.toList());
        return response;
    }


    public int deleteAllAcIdRel(long id){
        Session session = sessionFactory.getCurrentSession();
        return deleteAllAcIdRel(session, id);
    }

    public int deleteAllAcIdRel(Session session, long id) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("DELETE FROM Q_SAVED_QUERY_AC_ID_REL ");
        sql.append("WHERE Q_SAVED_QUERY_ID = :id ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("id", id);
        int deleteCount = query.executeUpdate();
        logger.info("Deleted Query to Ac Id Relation for query ID: " + id);
        return deleteCount;
    }

    public List<String> getSpecialFieldsByModule(String module) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append("SELECT q.DB_FIELD\n");
        sql.append(" FROM Q_FIELD q\n");
        sql.append(" LEFT JOIN Q_TYPE_FIELDS qf\n");
        sql.append(" ON q.ID = qf.Q_FIELD_ID\n");
        sql.append(" WHERE\n");
        sql.append(" q.DB_FIELD LIKE ('SHAND_%')\n");
        sql.append(" AND\n");
        sql.append(" qf.Q_TYPE = :module\n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("module", module);
        return query.list();
    }

    private String getClobbedItemBasedOnDb(Object item) {
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            if (item != null) {
                StringWriter w;
                try {
                    InputStream in = ((Clob)item).getAsciiStream();
                    w = new StringWriter();
                    IOUtils.copy(in, w);
                    return w.toString();
                } catch(Exception e) {
                    return null;
                }
            } else {
                return null;
            }
        } else {
            return (String) item;
        }
    }
}
