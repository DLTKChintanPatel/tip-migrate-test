// LINT_TAG 1301C46BB98D9C40E2A16CC6A94909F1081DD9358A472324CBDB16F25681DE2F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAgentOptions;
import com.tiptech.tipqadatamodel.domain.GAgentOverwriteSettings;
import com.tiptech.tipqadatamodel.domain.GAgentServers;
import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostInfo;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.dto.AgentAdministrationDTO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentMaintenanceGridDataQueryDTO;
import com.tiptech.tipqadatamodel.dto.DxDataGridCustomSourceSortDTO;
import com.tiptech.tipqadatamodel.dto.FilterOptionsDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.AESUtil;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.SerializationUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.util.Strings;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.TemporalType;
import jakarta.persistence.TypedQuery;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Order;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.io.IOException;
import java.lang.reflect.Field;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Objects;


//import jakarta.persistence.criteria.CriteriaBuilder;
//import jakarta.persistence.criteria.CriteriaQuery;
//import jakarta.persistence.criteria.Predicate;
//import jakarta.persistence.criteria.Root;

/**
 *
 * @author mob
 */
@Repository(value = "InterfaceDAO")
@Transactional
public class InterfaceDAO extends BaseDAO {

    final static int BATCH_SIZE_PURGE = 5000;
    final static Logger logger = LogManager.getLogger(InterfaceDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private AgentStatusDAO agentStatusDAO;

    
    @Autowired
    private BusinessUnitHelperDAO businessUnitHelperDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public GInterfaceProfile getInterfaceProfile(String profileName) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "profileName", profileName, "gInterfaceProfileId"));
        GInterfaceProfile response = querySingle(GInterfaceProfile.class, conditions);
        return response;
    }

    public InterfaceProfileToBuDTO getInterfaceProfile(String profileName, String businessUnit) throws SQLException {
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select B.BUSINESS_UNIT, ");
		sql.append("P.PROFILE_NAME, ");
        sql.append("P.MRP_TYPE, ");
        sql.append("P.MRP_VERSION, ");
        sql.append("P.INTERFACE_DB_TYPE, ");
        sql.append("P.DB_CONN_URL, ");
        sql.append("P.SCHEMA_NAME, ");
        sql.append("P.SCHEMA_PASSWORD, ");
        sql.append("P.REVISED_BY, ");
        sql.append("P.DATE_REVISED, ");
        sql.append("P.ERP_PROPERTIES, ");
        sql.append("P.TIME_ZONE_ID, ");
        sql.append("P.NOTIFI_TEMPLT ");
		sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU B ");
		sql.append("where P.PROFILE_NAME = B.PROFILE_NAME ");
		sql.append("  and B.PROFILE_NAME = :profileName");
		sql.append("  and B.BUSINESS_UNIT = :businessUnit");
		
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("profileName", profileName);
        query.setParameter("businessUnit", businessUnit);
        Object queryResult = query.uniqueResult();
        InterfaceProfileToBuDTO response = new InterfaceProfileToBuDTO((Object[]) queryResult);
        decryptProfilePassword(response);
        return response;
    }

    public GInterfaceProfile getInterfaceProfileByMrp(String businessUnit, EnumTypes.MRP_TYPE mrpType, EnumTypes.MRP_VERSION mrpVersion) throws SQLException {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select B.BUSINESS_UNIT, ");
        sql.append("P.PROFILE_NAME, ");
        sql.append("P.MRP_TYPE, ");
        sql.append("P.MRP_VERSION, ");
        sql.append("P.INTERFACE_DB_TYPE, ");
        sql.append("P.DB_CONN_URL, ");
        sql.append("P.SCHEMA_NAME, ");
        sql.append("P.SCHEMA_PASSWORD, ");
        sql.append("P.REVISED_BY, ");
        sql.append("P.DATE_REVISED, ");
        sql.append("P.ERP_PROPERTIES, ");
        sql.append("P.TIME_ZONE_ID, ");
        sql.append("P.NOTIFI_TEMPLT ");
		sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU B ");
		sql.append("where P.PROFILE_NAME = B.PROFILE_NAME ");
		sql.append("  and B.BUSINESS_UNIT = :businessUnit");
		sql.append("  and P.MRP_TYPE = :mrpType");
                if(mrpVersion != null) {
                    sql.append("  and P.MRP_VERSION = :mrpVersion");
                }
		
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("mrpType", mrpType.getValue());
        if(mrpVersion != null) {
            query.setParameter("mrpVersion", mrpVersion.getValue());
        }
        List<Object> resultList = query.list();
        InterfaceProfileToBuDTO response = null;
        if (resultList != null && !resultList.isEmpty()) {
            Object queryResult = resultList.get(0);

            if (!Objects.isNull(queryResult)) {
                response = new InterfaceProfileToBuDTO((Object[]) queryResult);
                decryptProfilePassword(response);
            }
        }
        return response;
    }

    public GInterfaceProfile getInterfaceProfileByMrp(String businessUnit, EnumTypes.MRP_TYPE mrpType, String mrpVersion) throws SQLException {
        StringBuilder sql = new StringBuilder();
        sql.append("select B.BUSINESS_UNIT, ");
        sql.append("P.PROFILE_NAME, ");
        sql.append("P.MRP_TYPE, ");
        sql.append("P.MRP_VERSION, ");
        sql.append("P.INTERFACE_DB_TYPE, ");
        sql.append("P.DB_CONN_URL, ");
        sql.append("P.SCHEMA_NAME, ");
        sql.append("P.SCHEMA_PASSWORD, ");
        sql.append("P.REVISED_BY, ");
        sql.append("P.DATE_REVISED, ");
        sql.append("P.ERP_PROPERTIES, ");
        sql.append("P.TIME_ZONE_ID, ");
        sql.append("P.NOTIFI_TEMPLT ");
        sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU B ");
        sql.append("where P.PROFILE_NAME = B.PROFILE_NAME ");
        sql.append("  and B.BUSINESS_UNIT = :businessUnit");
        sql.append("  and P.MRP_TYPE = :mrpType");
        if(mrpVersion != null) {
            sql.append("  and P.MRP_VERSION = :mrpVersion");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("mrpType", mrpType.getValue());
        if(mrpVersion != null) {
            query.setParameter("mrpVersion", mrpVersion);
        }
        List<Object> resultList = query.list();
        InterfaceProfileToBuDTO response = null;
        if (resultList != null && !resultList.isEmpty()) {
            Object queryResult = resultList.get(0);

            if (!Objects.isNull(queryResult)) {
                response = new InterfaceProfileToBuDTO((Object[]) queryResult);
                decryptProfilePassword(response);
            }
        }
        return response;
    }

    public List<InterfaceProfileToBuDTO> getInterfaceProfiles(String businessUnit) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getInterfaceProfiles(session, businessUnit);
    }

    public List<InterfaceProfileToBuDTO> getInterfaceProfiles(Session session, String businessUnit) throws SQLException {
        List<InterfaceProfileToBuDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select B.BUSINESS_UNIT, ");
        sql.append("P.PROFILE_NAME, ");
        sql.append("P.MRP_TYPE, ");
        sql.append("P.MRP_VERSION, ");
        sql.append("P.INTERFACE_DB_TYPE, ");
        sql.append("P.DB_CONN_URL, ");
        sql.append("P.SCHEMA_NAME, ");
        sql.append("P.SCHEMA_PASSWORD, ");
        sql.append("P.REVISED_BY, ");
        sql.append("P.DATE_REVISED, ");
        sql.append("P.ERP_PROPERTIES, ");
        sql.append("P.TIME_ZONE_ID, ");
        sql.append("P.NOTIFI_TEMPLT ");
		sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU B ");
		sql.append("where P.PROFILE_NAME = B.PROFILE_NAME ");
		sql.append("  and B.BUSINESS_UNIT = :businessUnit");
		
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> profiles = query.list();
        for (Object[] queryResult : profiles) {
            InterfaceProfileToBuDTO dto = new InterfaceProfileToBuDTO(queryResult);
            decryptProfilePassword(dto);
            response.add(dto);
        }

        return response;
    }

    //hibernate doesn't load composite key elements in interfaceProfileBuRoot and throw
    //error that [profileName] doesn't exist, so using the method w/ native query instead above
//    public List<InterfaceProfileToBuDTO> getInterfaceProfiles(String businessUnit) {
//        Session session = sessionFactory.getCurrentSession();
//
//        CriteriaBuilder builder = session.getCriteriaBuilder();
//        CriteriaQuery<InterfaceProfileToBuDTO> criteria = builder.createQuery(InterfaceProfileToBuDTO.class);
//        Root<GInterfaceProfile> interfaceProfileRoot = criteria.from(GInterfaceProfile.class);
    
          //hibernate doesn't load composite key elements in interfaceProfileBuRoot and throw error that [profileName] doesn't exist
//        Root<GInterfaceProfileBu> interfaceProfileBuRoot = criteria.from(GInterfaceProfileBu.class);
//
//        final List<Predicate> predicates = new ArrayList<>();
//        predicates.add(builder.equal(interfaceProfileRoot.get("profileName"), interfaceProfileBuRoot.get("profileName")));
//        predicates.add(builder.equal(interfaceProfileBuRoot.get("businessUnit"), businessUnit));
//        
//        criteria
//            .multiselect(interfaceProfileRoot, interfaceProfileBuRoot.get("businessUnit"))
//            .where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
//
//        List<InterfaceProfileToBuDTO> interfaceProfileList = session.createQuery(criteria).getResultList();
//
//        return interfaceProfileList;
//    }
    
    public List<InterfaceProfileToBuDTO> getInterfaceProfilesByMrp(EnumTypes.MRP_TYPE mrpType) throws SQLException {
        return getInterfaceProfilesByMrpAndBU(mrpType, null);
    }

    public List<InterfaceProfileToBuDTO> getInterfaceProfilesByMrpAndBU(EnumTypes.MRP_TYPE mrpType, List<String> businessUnits) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getInterfaceProfilesByMrpAndBU(mrpType, businessUnits, session);
    }

    public List<InterfaceProfileToBuDTO> getInterfaceProfilesByMrpAndBU(EnumTypes.MRP_TYPE mrpType, List<String> businessUnits, Session session) throws SQLException {
        List<InterfaceProfileToBuDTO> response = new ArrayList();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("select PB.BUSINESS_UNIT, ");
        sql.append("P.PROFILE_NAME, ");
        sql.append("P.MRP_TYPE, ");
        sql.append("P.MRP_VERSION, ");
        sql.append("P.INTERFACE_DB_TYPE, ");
        sql.append("P.DB_CONN_URL, ");
        sql.append("P.SCHEMA_NAME, ");
        sql.append("P.SCHEMA_PASSWORD, ");
        sql.append("P.REVISED_BY, ");
        sql.append("P.DATE_REVISED, ");
        sql.append("P.ERP_PROPERTIES, ");
        sql.append("P.TIME_ZONE_ID, ");
        sql.append("P.NOTIFI_TEMPLT ");
        sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU PB ");
        sql.append("where P.PROFILE_NAME = PB.PROFILE_NAME ");
        sql.append("  and P.MRP_TYPE = :mrpType");
        if(businessUnits != null && !businessUnits.isEmpty()) {
            sql.append("  and PB.BUSINESS_UNIT IN :businessUnits");
        }

        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("mrpType", mrpType.getValue());
        if(businessUnits != null && !businessUnits.isEmpty()) {
            query.setParameter("businessUnits", businessUnits);
        }

        List<Object[]> profiles = query.list();
        for (Object[] queryResult : profiles) {
            InterfaceProfileToBuDTO dto = new InterfaceProfileToBuDTO(queryResult);
            decryptProfilePassword(dto);
            response.add(dto);
        }

        return response;
    }

    public List<InterfaceProfileToBuDTO> getInterfaceProfilesForList(List<String> mrpTypes) throws SQLException {
        List<InterfaceProfileToBuDTO> response = new ArrayList();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("select PB.BUSINESS_UNIT, ");
        sql.append("P.PROFILE_NAME, ");
        sql.append("P.MRP_TYPE, ");
        sql.append("P.MRP_VERSION, ");
        sql.append("P.INTERFACE_DB_TYPE, ");
        sql.append("P.DB_CONN_URL, ");
        sql.append("P.SCHEMA_NAME, ");
        sql.append("P.SCHEMA_PASSWORD, ");
        sql.append("P.REVISED_BY, ");
        sql.append("P.DATE_REVISED, ");
        sql.append("P.ERP_PROPERTIES, ");
        sql.append("P.TIME_ZONE_ID, ");
        sql.append("P.NOTIFI_TEMPLT ");
		sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU PB ");
		sql.append("where P.PROFILE_NAME = PB.PROFILE_NAME ");
		sql.append("  and P.MRP_TYPE IN (:mrpTypes)");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("mrpTypes", mrpTypes);

        List<Object[]> profiles = query.list();
        for (Object[] queryResult : profiles) {
            InterfaceProfileToBuDTO dto = new InterfaceProfileToBuDTO(queryResult);
            decryptProfilePassword(dto);
            response.add(dto);
        }

        return response;
    }

    public List<GInterfaceProfile> getInterfaceProfiles() {
        List<QueryCondition> conditions = new ArrayList<>();
        List<GInterfaceProfile> response = queryList(GInterfaceProfile.class, conditions);
        return response;
    }

    public List<GInterfaceProfileBu> getInterfaceProfileBu(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "gInterfaceProfileBuId"));
        List<GInterfaceProfileBu> response = queryList(GInterfaceProfileBu.class, conditions);
        return response;
    }

    private static final String SCHEMA_PWD_STORAGE_KEY = "TIP_SCHEMA_PWD_STORAGE";

    private void decryptProfilePassword(InterfaceProfileToBuDTO dto) {
        if (dto != null && dto.getSchemaPassword() != null && !dto.getSchemaPassword().isEmpty()) {
            String decrypted = new AESUtil().decrypt(SCHEMA_PWD_STORAGE_KEY, dto.getSchemaPassword());
            // If decryption returns null the row contains a legacy plaintext value — leave as-is.
            // It will be encrypted the next time the user saves the profile.
            if (decrypted != null) {
                dto.setSchemaPassword(decrypted);
            }
        }
    }

    public Boolean saveInterfaceProfile(InterfaceProfileRequestDTO request, String revisedBy) throws Exception {
        
        Boolean response = false;
        GInterfaceProfile interfaceProfile = new GInterfaceProfile();
        BeanUtils.copyProperties(request, interfaceProfile);
        interfaceProfile.setRevisedBy(revisedBy);
        interfaceProfile.setDateRevised(dateUtils.getCurrentUTCDate());
        interfaceProfile.setErpProperties(StringHelper.stringToClob(request.getErpPropertiesString()));
        if (interfaceProfile.getSchemaPassword() != null && !interfaceProfile.getSchemaPassword().isEmpty()) {
            String encryptedPassword = new AESUtil().encrypt(SCHEMA_PWD_STORAGE_KEY, interfaceProfile.getSchemaPassword());
            if (encryptedPassword != null) {
                interfaceProfile.setSchemaPassword(encryptedPassword);
            }
        }
        
        GInterfaceProfileBu interfaceProfileBu = new GInterfaceProfileBu();
        interfaceProfileBu.setProfileName(interfaceProfile.getProfileName());
        interfaceProfileBu.setBusinessUnit(request.getBusinessUnit());
        interfaceProfileBu.setRevisedBy(revisedBy);
        interfaceProfileBu.setDateRevised(dateUtils.getCurrentUTCDate());
                
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if ((request.getDeleteProfile() != null) && request.getDeleteProfile()) {
                session.delete(interfaceProfileBu);
                session.delete(interfaceProfile);
            }
            else {
                session.saveOrUpdate(interfaceProfile);

                session.saveOrUpdate(interfaceProfileBu);
            }
            tx.commit();
            response = true;
            session.close();
        }
        catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
        return response;
    }

    public List<String> getMrpTypes() {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();
        sql.append( " SELECT DISTINCT MRP_TYPE " );
        sql.append( " FROM G_HOST_INFO " );
        sql.append( " WHERE MRP_TYPE <> 'MSDAX' " );
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        List<String> qryResults = query.getResultList();
        return qryResults;
    }

    public List<String> getMrpVersions(String mrpType) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();
        sql.append( " SELECT DISTINCT MRP_VERSION " );
        sql.append( " FROM G_HOST_INFO " );
        sql.append( " WHERE MRP_TYPE = :mrpType " );
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("mrpType", StringUtils.upperCase(mrpType));
        List<String> qryResults = query.getResultList();
        return qryResults;
    }

    public List<String> getAgentServers() {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();
        sql.append( " SELECT AGENT_SERVER " );
        sql.append( " FROM G_AGENT_SERVERS " );
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<String> qryResults = query.getResultList();
        return qryResults;
    }

    public List<AgentInfoDTO> getAgentsInfo(String businessUnit, String serviceType) throws SQLException, IOException {
        List<AgentInfoDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select AGENT_STATUS_PK, ");
        sql.append("AGENT_PK, ");
        sql.append("BUSINESS_UNIT, ");
        sql.append("SERVICE_TYPE, ");
        sql.append("INTERFACE_TYPE, ");
        sql.append("AGENT_TYPE, ");
        sql.append("AGENT_STATUS, ");
        sql.append("NEXT_START_TIME, ");
        sql.append("LAST_RUN_TIME, ");
        sql.append("INTERFACE_OPTIONS_PK, ");
        sql.append("INTERFACE_OPTIONS, ");
        sql.append("AGENT_OPTIONS_PK, ");
        sql.append("AGENT_OPTIONS, ");
        sql.append("REVISED_BY, ");
        sql.append("DATE_REVISED, ");
        sql.append("ENABLE_AGENT ");
		sql.append("from G_AGENT_STATUS_V ");
		sql.append("where BUSINESS_UNIT = :businessUnit ");
		sql.append("  and SERVICE_TYPE = :serviceType ");
                sql.append("order by INTERFACE_TYPE, AGENT_TYPE ");
		
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);

        List<Object[]> agentsInfo = query.list();
        for (Object[] queryResult : agentsInfo) {
            AgentInfoDTO dto = new AgentInfoDTO(queryResult);
            String tableName = getTableName(dto.getAgentType());
            if(!EnumTypes.MRP_TYPE.TIPQA.getValue().equals(dto.getMrpType())) {
                dto.setLastImportDate(getHostLastImportDateForDTO(dto, tableName, dto.getBusinessUnit()));
            }
            if (dto.getInterfaceType().equals("ORACLETOQA")) {
                if (businessUnitHelperDAO.checkDefaultOracleInboundAgents(dto.getAgentType(), dto.getInterfaceType())) {
                    response.add(dto);
                }
            } else {
                response.add(dto);
            }
        }
        return response;
    }
    
    public List<AgentInfoDTO> getAgentDetail(String businessUnit, String agentType, String interfaceType, String serviceType) throws SQLException, IOException {
        List<AgentInfoDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select AGENT_STATUS_PK, ");
        sql.append("AGENT_PK, ");
        sql.append("BUSINESS_UNIT, ");
        sql.append("SERVICE_TYPE, ");
        sql.append("INTERFACE_TYPE, ");
        sql.append("AGENT_TYPE, ");
        sql.append("AGENT_STATUS, ");
        sql.append("NEXT_START_TIME, ");
        sql.append("LAST_RUN_TIME, ");
        sql.append("INTERFACE_OPTIONS_PK, ");
        sql.append("INTERFACE_OPTIONS, ");
        sql.append("AGENT_OPTIONS_PK, ");
        sql.append("AGENT_OPTIONS, ");
        sql.append("REVISED_BY, ");
        sql.append("DATE_REVISED, ");
        sql.append("ENABLE_AGENT ");
		sql.append("from G_AGENT_STATUS_V ");
		sql.append("where BUSINESS_UNIT = :businessUnit ");
		sql.append("and AGENT_TYPE = :agentType ");
        if(!StringHelper.isNullorEmpty(serviceType)) {
            sql.append("and SERVICE_TYPE = :serviceType ");
        }
        if(!StringHelper.isNullorEmpty(interfaceType)) {
            sql.append("and INTERFACE_TYPE = :interfaceType ");
        }
                sql.append("order by INTERFACE_TYPE, AGENT_TYPE ");
		
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("agentType", agentType);
        
        if(!StringHelper.isNullorEmpty(serviceType)) {
            query.setParameter("serviceType", serviceType);
        }
        if(!StringHelper.isNullorEmpty(interfaceType)) {
            query.setParameter("interfaceType", interfaceType);
        }

        List<Object[]> agentsInfo = query.list();
        for (Object[] queryResult : agentsInfo) {
            AgentInfoDTO dto = new AgentInfoDTO(queryResult);
            response.add(dto);
        }    
        return response;
    }

    public void initializeAgent( String agentServer) {
        try {
            initializeAgentStatus(agentServer);
            selfHealAgents(agentServer);
        } catch (Exception ex) {
            logger.error("InterfaceDAO.initializeAgent Exception: " , ex);
        }
    }

    public void selfHealAgents(String agentServer) throws Exception {
        StringBuilder sql = new StringBuilder(1024);
        Date currentDate = dateUtils.getCurrentUTCDate();
        sql.append(" UPDATE G_AGENT_STATUS_V SET NEXT_START_TIME = \n" +
                ":currentDate \n" +
                "WHERE AGENT_STATUS = :Active " +
                " AND (NEXT_START_TIME IS NULL OR NEXT_START_TIME = '') " +
                "AND AGENT_STATUS_PK IN ( select DISTINCT  STATUS.AGENT_STATUS_PK from G_AGENT_STATUS_V STATUS join G_BUSINESS_UNIT_EXT EXT_BU ON STATUS.BUSINESS_UNIT  = EXT_BU.BUSINESS_UNIT  and EXT_BU.BUSINESS_UNIT_REV =(\n" +
                " select MAX(BUSINESS_UNIT_REV) from G_BUSINESS_UNIT_EXT INNER_EX where INNER_EX.BUSINESS_UNIT = STATUS.BUSINESS_UNIT ) and EXT_BU.AGENT_SERVER = :agentServer) \t");

        Session session = sessionFactory.getCurrentSession();

        logger.log(Level.DEBUG, "The query to update the agent status is : "+sql.toString());
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("Active", EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue());
        query.setParameter("currentDate", currentDate);
        query.setParameter("agentServer", agentServer);
        query.executeUpdate();
    }

    public void initializeAgentStatus(String agentServer) throws Exception {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" UPDATE G_AGENT_STATUS_V SET AGENT_STATUS = \n" +
                "CASE \n" +
                "\tWHEN AGENT_STATUS = :RunOnce THEN :Stopped \n" +
                "\tWHEN AGENT_STATUS = :Running THEN :Active \n" +
                "END\n" +
                "WHERE AGENT_STATUS IN(:RunOnce, :Running) " +
                "AND AGENT_STATUS_PK IN ( select DISTINCT  STATUS.AGENT_STATUS_PK from G_AGENT_STATUS_V STATUS join G_BUSINESS_UNIT_EXT EXT_BU ON STATUS.BUSINESS_UNIT  = EXT_BU.BUSINESS_UNIT  and EXT_BU.BUSINESS_UNIT_REV =(\n" +
                " select MAX(BUSINESS_UNIT_REV) from G_BUSINESS_UNIT_EXT INNER_EX where INNER_EX.BUSINESS_UNIT = STATUS.BUSINESS_UNIT ) and EXT_BU.AGENT_SERVER = :agentServer) \t");

        Session session = sessionFactory.getCurrentSession();

        logger.log(Level.DEBUG, "The query to update the agent status is : "+sql.toString());
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("RunOnce", EnumTypes.BACKGROUND_AGENT_STATUS.RUNONCE.getValue());
        query.setParameter("Running", EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue());
        query.setParameter("Stopped", EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue());
        query.setParameter("Active", EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue());
        query.setParameter("Active", EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue());
        query.setParameter("agentServer", agentServer);
        query.executeUpdate();
    }
    public List<AgentInfoDTO> getAgentsInfoByServer(EnumTypes.MRP_TYPE mrpType, String agentServer, Long agentStatusPk) throws SQLException, IOException {
        List<AgentInfoDTO> response = new ArrayList<>();

        StringBuilder sql = new StringBuilder(1024);
        if ( mrpType != null && (EnumTypes.MRP_TYPE.CRONS.getValue().equals(mrpType.getValue()) || EnumTypes.MRP_TYPE.REPORTS.getValue().equals(mrpType.getValue()) )) {
            sql.append("select V.AGENT_STATUS_PK, ");
            sql.append("V.AGENT_PK, ");
            sql.append("V.BUSINESS_UNIT, ");
            sql.append("V.SERVICE_TYPE, ");
            sql.append("V.INTERFACE_TYPE, ");
            sql.append("V.AGENT_TYPE, ");
            sql.append("V.AGENT_STATUS, ");
            sql.append("V.NEXT_START_TIME, ");
            sql.append("V.LAST_RUN_TIME, ");
            sql.append("V.INTERFACE_OPTIONS_PK, ");
            sql.append("V.INTERFACE_OPTIONS, ");
            sql.append("V.AGENT_OPTIONS_PK, ");
            sql.append("V.AGENT_OPTIONS, ");
            sql.append("V.REVISED_BY, ");
            sql.append("V.DATE_REVISED, ");
            sql.append("V.ENABLE_AGENT ");
            sql.append(" from G_AGENT_STATUS_V V");
            sql.append(" join G_BUSINESS_UNIT_EXT EX_BU ");
            sql.append(" on V.BUSINESS_UNIT = EX_BU.BUSINESS_UNIT ");
            sql.append(" AND EX_BU.BUSINESS_UNIT_REV = (select MAX(BUSINESS_UNIT_REV) from G_BUSINESS_UNIT_EXT WHERE BUSINESS_UNIT = V.BUSINESS_UNIT) ");
            sql.append(" WHERE 1=1 ");
        } else if ( mrpType == null){
            sql.append("select V.AGENT_STATUS_PK, ");
            sql.append("V.AGENT_PK, ");
            sql.append("V.BUSINESS_UNIT, ");
            sql.append("V.SERVICE_TYPE, ");
            sql.append("V.INTERFACE_TYPE, ");
            sql.append("V.AGENT_TYPE, ");
            sql.append("V.AGENT_STATUS, ");
            sql.append("V.NEXT_START_TIME, ");
            sql.append("V.LAST_RUN_TIME, ");
            sql.append("V.INTERFACE_OPTIONS_PK, ");
            sql.append("V.INTERFACE_OPTIONS, ");
            sql.append("V.AGENT_OPTIONS_PK, ");
            sql.append("V.AGENT_OPTIONS, ");
            sql.append("V.REVISED_BY, ");
            sql.append("V.DATE_REVISED, ");
            sql.append("V.ENABLE_AGENT, ");
            sql.append("P.MRP_VERSION, ");
            sql.append("P.DATE_REVISED MRP_DATE_REVISED ");
            sql.append(" from G_AGENT_STATUS_V V");
            sql.append(" join G_BUSINESS_UNIT_EXT EX_BU ");
            sql.append(" on V.BUSINESS_UNIT = EX_BU.BUSINESS_UNIT ");
            sql.append(" AND EX_BU.BUSINESS_UNIT_REV = (select MAX(BUSINESS_UNIT_REV) from G_BUSINESS_UNIT_EXT WHERE BUSINESS_UNIT = V.BUSINESS_UNIT) ");
            sql.append(" LEFT JOIN G_INTERFACE_PROFILE P");
            sql.append(" ON V.SERVICE_TYPE = P.MRP_TYPE");
            sql.append(" LEFT JOIN G_INTERFACE_PROFILE_BU PB");
            sql.append(" ON P.PROFILE_NAME = PB.PROFILE_NAME");
            sql.append(" and V.BUSINESS_UNIT = PB.BUSINESS_UNIT");
            sql.append(" where 1=1 ");
            sql.append(" ");
        } else {
            sql.append("select V.AGENT_STATUS_PK, ");
            sql.append("V.AGENT_PK, ");
            sql.append("V.BUSINESS_UNIT, ");
            sql.append("V.SERVICE_TYPE, ");
            sql.append("V.INTERFACE_TYPE, ");
            sql.append("V.AGENT_TYPE, ");
            sql.append("V.AGENT_STATUS, ");
            sql.append("V.NEXT_START_TIME, ");
            sql.append("V.LAST_RUN_TIME, ");
            sql.append("V.INTERFACE_OPTIONS_PK, ");
            sql.append("V.INTERFACE_OPTIONS, ");
            sql.append("V.AGENT_OPTIONS_PK, ");
            sql.append("V.AGENT_OPTIONS, ");
            sql.append("V.REVISED_BY, ");
            sql.append("V.DATE_REVISED, ");
            sql.append("V.ENABLE_AGENT, ");
            sql.append("P.MRP_VERSION, ");
            sql.append("P.DATE_REVISED MRP_DATE_REVISED ");
            sql.append("from G_AGENT_STATUS_V V");
            sql.append(" join G_BUSINESS_UNIT_EXT EX_BU ");
            sql.append(" on V.BUSINESS_UNIT = EX_BU.BUSINESS_UNIT ");
            sql.append(" AND EX_BU.BUSINESS_UNIT_REV = (select MAX(BUSINESS_UNIT_REV) from G_BUSINESS_UNIT_EXT WHERE BUSINESS_UNIT = V.BUSINESS_UNIT) ");
            sql.append(", G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU PB ");
            sql.append("where P.PROFILE_NAME = PB.PROFILE_NAME ");
            sql.append("  and V.SERVICE_TYPE = P.MRP_TYPE ");
            sql.append("  and V.BUSINESS_UNIT = PB.BUSINESS_UNIT ");
        }

        sql.append("   and V.ENABLE_AGENT = 'T' ");
        if (mrpType != null) {
            sql.append("  and V.SERVICE_TYPE = :mrpType ");
        }

        if (agentStatusPk != null) {
            sql.append(" and AGENT_STATUS_PK = :agentStatusPk ");
        }
        sql.append(" AND EX_BU.AGENT_SERVER = :agentServer ");


		sql.append("order by INTERFACE_TYPE, AGENT_TYPE ");

        Session session = sessionFactory.getCurrentSession();
        logger.log(Level.DEBUG, "The getAgentsInfoByServer query is : "+sql.toString());
        NativeQuery query = session.createNativeQuery(sql.toString());


        if (mrpType != null) {
            query.setParameter("mrpType", mrpType.getValue());
        }

        if (agentStatusPk != null) {
            query.setParameter("agentStatusPk", agentStatusPk);
        }
        query.setParameter("agentServer", agentServer);

        List<Object[]> agentsInfo = query.list();
        if(agentsInfo != null && agentsInfo.size() > 0) {
            logger.log(Level.DEBUG, "The number of agents to run are : "+agentsInfo.size());
            for (Object[] queryResult : agentsInfo) {

                try {
                    AgentInfoDTO dto = new AgentInfoDTO(queryResult);
                    response.add(dto);
                } catch (IOException ioe) {
                    //Ignore unrecognized property exception. We don't need to log these error
//                logger.error(ioe);
                    //ioe.printStackTrace();
                } catch (Exception ex) {
                    logger.error(ex);
                }
            }
        }

        return response;
    }

    public List<AgentInfoDTO> getAgentsInfoByStatusPk(List<Long> pkList) throws SQLException, IOException {
        List<AgentInfoDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select AGENT_STATUS_PK, ");
        sql.append("AGENT_PK, ");
        sql.append("BUSINESS_UNIT, ");
        sql.append("SERVICE_TYPE, ");
        sql.append("INTERFACE_TYPE, ");
        sql.append("AGENT_TYPE, ");
        sql.append("AGENT_STATUS, ");
        sql.append("NEXT_START_TIME, ");
        sql.append("LAST_RUN_TIME, ");
        sql.append("INTERFACE_OPTIONS_PK, ");
        sql.append("INTERFACE_OPTIONS, ");
        sql.append("AGENT_OPTIONS_PK, ");
        sql.append("AGENT_OPTIONS, ");
        sql.append("REVISED_BY, ");
        sql.append("DATE_REVISED, ");
        sql.append("ENABLE_AGENT ");
		sql.append("from G_AGENT_STATUS_V ");
		sql.append("where AGENT_STATUS_PK IN (:agentStatusPk) ");
		
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("agentStatusPk", pkList);

        List<Object[]> agentsInfo = query.list();
        for (Object[] queryResult : agentsInfo) {
            AgentInfoDTO dto = new AgentInfoDTO(queryResult);
            String tableName = getTableName(dto.getAgentType());
            if(!EnumTypes.MRP_TYPE.TIPQA.getValue().equals(dto.getMrpType())) {
                dto.setLastImportDate(getHostLastImportDateForDTO(dto, tableName, dto.getBusinessUnit()));
            }
            response.add(dto);
        }
        return response;
    }

    public AgentInfoDTO getAgentInfo(String businessUnit, String serviceType, String interfaceAgent, String interfaceType) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return getAgentInfo(session, businessUnit, serviceType, interfaceAgent, interfaceType);
    }

    public AgentInfoDTO getAgentInfo(Session session, String businessUnit, String serviceType, String interfaceAgent, String interfaceType) throws Exception {
        StringBuilder sql = new StringBuilder(1024);

        if (interfaceType.equals(EnumTypes.INTERFACE_TYPE.CRONS.getValue()) || interfaceType.equals(EnumTypes.INTERFACE_TYPE.REPORTS.getValue())) {

            sql.append("select V.AGENT_STATUS_PK, ");
            sql.append("V.AGENT_PK, ");
            sql.append("V.BUSINESS_UNIT, ");
            sql.append("V.SERVICE_TYPE, ");
            sql.append("V.INTERFACE_TYPE, ");
            sql.append("V.AGENT_TYPE, ");
            sql.append("V.AGENT_STATUS, ");
            sql.append("V.NEXT_START_TIME, ");
            sql.append("V.LAST_RUN_TIME, ");
            sql.append("V.INTERFACE_OPTIONS_PK, ");
            sql.append("V.INTERFACE_OPTIONS, ");
            sql.append("V.AGENT_OPTIONS_PK, ");
            sql.append("V.AGENT_OPTIONS, ");
            sql.append("V.REVISED_BY, ");
            sql.append("V.DATE_REVISED, ");
            sql.append("V.ENABLE_AGENT ");
            sql.append("from G_AGENT_STATUS_V V");
            sql.append("  where V.BUSINESS_UNIT = :businessUnit ");
            sql.append("  and V.SERVICE_TYPE = :serviceType ");
            sql.append("  and V.INTERFACE_TYPE = :interfaceType ");
            sql.append("  and AGENT_TYPE = :agentType ");
        } else {
            sql.append("select V.AGENT_STATUS_PK, ");
            sql.append("V.AGENT_PK, ");
            sql.append("V.BUSINESS_UNIT, ");
            sql.append("V.SERVICE_TYPE, ");
            sql.append("V.INTERFACE_TYPE, ");
            sql.append("V.AGENT_TYPE, ");
            sql.append("V.AGENT_STATUS, ");
            sql.append("V.NEXT_START_TIME, ");
            sql.append("V.LAST_RUN_TIME, ");
            sql.append("V.INTERFACE_OPTIONS_PK, ");
            sql.append("V.INTERFACE_OPTIONS, ");
            sql.append("V.AGENT_OPTIONS_PK, ");
            sql.append("V.AGENT_OPTIONS, ");
            sql.append("V.REVISED_BY, ");
            sql.append("V.DATE_REVISED, ");
            sql.append("V.ENABLE_AGENT, ");
            sql.append("P.MRP_VERSION, ");
            sql.append("P.DATE_REVISED MRP_DATE_REVISED ");
            sql.append(" from G_AGENT_STATUS_V V, G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU PB ");
            sql.append(" where P.PROFILE_NAME = PB.PROFILE_NAME ");
            sql.append("  and V.SERVICE_TYPE = P.MRP_TYPE ");
            sql.append("  and V.BUSINESS_UNIT = PB.BUSINESS_UNIT ");
            sql.append("  and V.BUSINESS_UNIT = :businessUnit ");
            sql.append("  and V.SERVICE_TYPE = :serviceType ");
            sql.append("  and V.INTERFACE_TYPE = :interfaceType ");
            sql.append("  and AGENT_TYPE = :agentType ");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);
        query.setParameter("interfaceType", interfaceType);
        query.setParameter("agentType", interfaceAgent);

        AgentInfoDTO response = null;
        Object queryResult = query.uniqueResult();
        if (!Objects.isNull(queryResult)) {
            response = new AgentInfoDTO((Object[])queryResult);
        }

        return response;
    }

    public GHostTableDates getAgentHostTableDate(String businessUnit, String tableName) {
        return getAgentHostTableDate(businessUnit, tableName, null);
    }

    public GHostTableDates getAgentHostTableDate(String businessUnit, String tableName, String interfaceTimeZoneId) {
        String[] tableNameList = tableName.split(",");
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "tableName", Arrays.asList(tableNameList)));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "dateModified"));
        List<GHostTableDates> queryList = queryList(GHostTableDates.class, conditions, orders, 1);
        GHostTableDates response = null;
        if(queryList.size() > 0){
            response = (GHostTableDates) SerializationUtils.clone(queryList.get(0));
        }
        if (Objects.isNull(response)) {
            response = new GHostTableDates();
            response.setBusinessUnit(businessUnit);
            response.setTableName(tableName);
        }
        if (Objects.isNull(response.getDateModified())) {
            response.setDateModified(dateUtils.getDateForMissingGHostTableDate());
        } else if(!StringHelper.isNullorEmpty(interfaceTimeZoneId)){
            response.setDateModified(dateUtils.convertTimeZone(response.getDateModified(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId));
        }
        return response;
    }

    public void setAgentHostTableDate(GHostTableDates hostDateObj, Date currentDate, Date lastRan) throws SQLException{
        setAgentHostTableDate(hostDateObj, currentDate, lastRan, null);
    }
    
    public void setAgentHostTableDate(GHostTableDates hostDateObj, Date currentDate, Date lastRan, String interfaceTimeZoneId) throws SQLException {
        
        if (!Objects.isNull(currentDate) && !currentDate.before(lastRan)) {
            if(interfaceTimeZoneId != null) {
                currentDate = dateUtils.convertToUTCTimezone(currentDate, interfaceTimeZoneId);
            }
            hostDateObj.setDateModified(currentDate);
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                session.saveOrUpdate(hostDateObj);
                tx.commit();
                session.close();
            }
            catch (Exception e) {
                if (tx != null) {
                    tx.rollback();
                }
                session.close();
                throw e;
            }
        }
    }
    
    public boolean updateAgentOptions(long optionPk, String optionString, Date dateRevised, String revisedBy) {
        StringBuilder sb = new StringBuilder(200);
        sb.append(" UPDATE G_AGENT_OPTIONS "
                + " SET AGENT_OPTIONS = :optionString, "
                + " REVISED_BY = :revisedBy, "
                + " DATE_REVISED = :dateRevised ");
        sb.append("	WHERE (AGENT_OPTIONS_PK = :optionPk)  ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("optionPk", optionPk);
        query.setParameter("optionString", optionString);
        query.setParameter("dateRevised", dateRevised);
        query.setParameter("revisedBy", revisedBy);
        query.executeUpdate();
        return true;
    }

    public Boolean updateBUCompletedTransParam(String businessUnit) {
        Boolean response = false;
        GBusinessUnit bu = businessUnitDAO.getGBusinessUnit(businessUnit);
        if ( "F".equals(bu.getSendOnlyCompletedReceiver()) ) {
            bu.setSendOnlyCompletedReceiver("T");
            response = businessUnitDAO.saveOrUpdate(bu);
        }
        return response;
    }

    public boolean changeNextStartTimeForActivatedAgent(long optionString, String scheduleType, String scheduleInterval, String businessUnit) {
        try {
            GAgentStatus agentStatus = agentStatusDAO.getStatusByOptionPK(optionString);
            boolean shouldUpdateNextStartTime = (agentStatus.getAgentStatus().equals(EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue())
                    || agentStatus.getAgentStatus().equals(EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue()))
                    && !(Strings.isBlank(scheduleInterval))
                    && !(Strings.isBlank(scheduleType));


            if (shouldUpdateNextStartTime) {
                Date nextStartTime = AgentUtil.calculateNextRunTime(null, scheduleType, scheduleInterval, dateUtils.getCurrentBuTimeZoneDate(businessUnit));
                String buTimeZoneInfo = businessUnitDAO.getBuTimeZone(businessUnit);
                this.updateAgentStatusForAgent(agentStatus.getAgentStatusPk(), agentStatus.getAgentStatus(), nextStartTime,buTimeZoneInfo);
            }
        } catch(Exception ex) {
            logger.error(ex);
        }

        return true;
    }
    
    public boolean updateAgentStatusForAgent(long agentStatusPk, String agentStatus, Date nextStartTime,String buTimeZoneInfo) {
        StringBuilder sb = new StringBuilder(200);
        nextStartTime = dateUtils.convertTimeZone(nextStartTime, buTimeZoneInfo, EnumTypes.TIMEZONE_ID.UTC.getValue());
        sb.append(" UPDATE G_AGENT_STATUS "
                + " SET AGENT_STATUS = :agentStatus, "
                + " NEXT_START_TIME = :nextStartTime ");
        sb.append("	WHERE (AGENT_STATUS_PK = :agentStatusPk)  ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("agentStatusPk", agentStatusPk);
        query.setParameter("agentStatus", agentStatus);
        if(Objects.isNull(nextStartTime)) {
            query.setParameter("nextStartTime", nextStartTime);
        } else {
            query.setParameter("nextStartTime", nextStartTime, TemporalType.TIMESTAMP);
        }
        query.executeUpdate();
        return true;
    }

    public long getAgentServerPkByAgentServer(String agentServer) {
        long response = 0L;
        StringBuilder sql = new StringBuilder(200);
        sql.append(" SELECT AGENT_SERVERS_PK FROM G_AGENT_SERVERS WHERE AGENT_SERVER = ");
        sql.append(" '" + agentServer + "'");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
        List<Object[]> queryResult = sqlQuery.list();
        if (queryResult.size() > 0) {
            Object agentServerPkObj = queryResult.get(0);
            if(agentServerPkObj instanceof Number) {
                response = ((Number)agentServerPkObj).longValue();
            }
        }
        return response;
    }

    public List<GAgentOverwriteSettings> getAgentOverwriteSettings(String interfaceType, String agentType, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAgentOverwriteSettings> criteria = builder.createQuery(GAgentOverwriteSettings.class);
        Root<GAgentOverwriteSettings> root = criteria.from(GAgentOverwriteSettings.class);
        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("agent")).value(interfaceType));
        predicates.add(builder.in(root.get("agentObject")).value(agentType));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GAgentOverwriteSettings> response = session.createQuery(criteria).list();
        return response;
    }
    
    
    public Boolean saveOrUpdateObjectList(List<? extends Object> objects){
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

    public String getCommonStockPlanningGroup(String businessUnit) {
        try {
            AgentInfoDTO agentDetail = getAgentDetail(businessUnit, EnumTypes.BACKGROUND_AGENT.INVENTORY.getValue(),
                    EnumTypes.INTERFACE_TYPE.ORACLETOQA.getValue(), EnumTypes.MRP_TYPE.ORACLE.getValue()).get(0);
            return agentDetail.getInterfaceOptions().oracleToQAOptions.commonStockPlanningGrp;
        } catch (Exception e) {
            return null;
        }
    }

    public int executePurgeRecordQuery (Session session, String sql, AgentInfoDTO agentInfo, boolean isParentTableQuery,
                                   boolean childTableExist, Date purgeDate) {
        return executePurgeRecordQueryBatched(session, sql, agentInfo, isParentTableQuery, childTableExist, purgeDate, BATCH_SIZE_PURGE);
    }

    public int executePurgeRecordQueryBatched (Session session, String sql, AgentInfoDTO agentInfo, boolean isParentTableQuery,
                                   boolean childTableExist, Date purgeDate, int batchSize) {
        int totalDeleted = 0;
        int currentBatch = 0;
        boolean isMSSQL =  ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL);

        do {
            // Create batched query based on database type
            String batchedSql = createBatchedDeleteQuery(sql, batchSize, isMSSQL);

            NativeQuery query = session.createNativeQuery(batchedSql);
            query.setParameter("businessUnit", agentInfo.getBusinessUnit());
            query.setParameter("batchSize", batchSize);

            if(!Objects.isNull(purgeDate)) {
                query.setParameter("lastImportDate", purgeDate);
            }

            if(isParentTableQuery) {
                if(childTableExist)  {
                    List<String> activeOrErrorRStausList = new ArrayList<>();
                    activeOrErrorRStausList.add("A");
                    activeOrErrorRStausList.add("E");
                    activeOrErrorRStausList.add("P");
                    query.setParameterList("errorOrActiveRstatusList", activeOrErrorRStausList);
                }
            }

            try {
                // Add query timeout to prevent long waits
                query.setTimeout(30); // 30 seconds timeout
                currentBatch = query.executeUpdate();
                totalDeleted += currentBatch;

                // Flush to release locks, then clear L1 cache to prevent heap accumulation
                session.flush();
                session.clear();

            } catch (Exception e) {
                // Log the error but don't fail completely - may be temporary lock
                logger.warn("Batch delete failed, possibly due to concurrent operations: " + e.getMessage());
                break;
            }

            // Small delay between batches to allow other processes to acquire locks
            if (currentBatch > 0) {
                try {
                    Thread.sleep(100); // 100ms delay
                } catch (InterruptedException ie) {
                    Thread.currentThread().interrupt();
                    break;
                }
            }

        } while (currentBatch > 0);

        return totalDeleted;
    }

    private String createBatchedDeleteQuery(String originalSql, int batchSize, boolean isMSSQL) {
        if (isMSSQL) {
            // SQL Server approach using TOP
            return originalSql.replaceFirst("DELETE FROM", "DELETE TOP(:batchSize) FROM");
        } else {
            // Oracle approach - use simple ROWNUM in WHERE clause
            // Since the original query is complex, we'll add ROWNUM limit to the main WHERE clause
            String modifiedSql = originalSql;

            // Find the main WHERE clause (first occurrence)
            int whereIndex = modifiedSql.toUpperCase().indexOf(" WHERE ");
            if (whereIndex > 0) {
                // Add ROWNUM condition after the existing WHERE clause
                StringBuilder batchedSql = new StringBuilder();
                batchedSql.append(modifiedSql.substring(0, whereIndex + 7)); // Include " WHERE "
                batchedSql.append("ROWNUM <= :batchSize AND (");
                batchedSql.append(modifiedSql.substring(whereIndex + 7)); // Rest of the conditions
                batchedSql.append(")");
                return batchedSql.toString();
            } else {
                // No WHERE clause, add one with ROWNUM
                return modifiedSql + " WHERE ROWNUM <= :batchSize";
            }
        }
    }

    private String extractTableNameFromDelete(String sql) {
        // Extract table name from "DELETE FROM table_name WHERE..."
        String upperSql = sql.toUpperCase().trim();
        int fromIndex = upperSql.indexOf("DELETE FROM ") + "DELETE FROM ".length();
        int whereIndex = upperSql.indexOf(" WHERE ", fromIndex);

        if (whereIndex > fromIndex) {
            return sql.substring(fromIndex, whereIndex).trim();
        } else {
            // Handle case where there might not be a WHERE clause
            String remaining = sql.substring(fromIndex).trim();
            int spaceIndex = remaining.indexOf(" ");
            return spaceIndex > 0 ? remaining.substring(0, spaceIndex) : remaining;
        }
    }

    public String getSendCompleteInspectionEnabled(String businessUnit) throws IOException, SQLException {
        String response = "F";
        StringBuilder sql = new StringBuilder(1024);

        //If Transaction Type (2) "Send Receiving DELIVER Transactions for Subinventory Locations" is selected, the force Business Unit parameter "Only Send Receiving..." to be checked

        sql.append("select AGENT_STATUS_PK, ");
        sql.append("AGENT_PK, ");
        sql.append("BUSINESS_UNIT, ");
        sql.append("SERVICE_TYPE, ");
        sql.append("INTERFACE_TYPE, ");
        sql.append("AGENT_TYPE, ");
        sql.append("AGENT_STATUS, ");
        sql.append("NEXT_START_TIME, ");
        sql.append("LAST_RUN_TIME, ");
        sql.append("INTERFACE_OPTIONS_PK, ");
        sql.append("INTERFACE_OPTIONS, ");
        sql.append("AGENT_OPTIONS_PK, ");
        sql.append("AGENT_OPTIONS, ");
        sql.append("REVISED_BY, ");
        sql.append("DATE_REVISED, ");
        sql.append("ENABLE_AGENT ");
        sql.append("from G_AGENT_STATUS_V ");
        sql.append("  where BUSINESS_UNIT = :businessUnit ");
        sql.append("  and SERVICE_TYPE = :serviceType ");
        sql.append("  and INTERFACE_TYPE = :interfaceType ");
        sql.append("  and AGENT_TYPE = :agentType ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", EnumTypes.MRP_TYPE.ORACLE.getValue());
        query.setParameter("interfaceType", EnumTypes.INTERFACE_TYPE.QATOORACLE.getValue());
        query.setParameter("agentType", EnumTypes.BACKGROUND_AGENT.RCEIVER_OUT.getValue());

        AgentInfoDTO agentInfo;
        Object queryResult = query.uniqueResult();
        if (!Objects.isNull(queryResult)) {
            agentInfo = new AgentInfoDTO((Object[])queryResult);
            response = (!Objects.isNull(agentInfo) && (agentInfo.getInterfaceOptions().qaToOracleOptions.transactionOption == 2) ? "T" : "F");
        }

        return response;
    }

    private String getTableName(String agentType) {
        String tableName = null;
        switch (agentType) {
            case "Commodity":
                tableName = "COMMODITY";
                break;
            case "ItemMaster":
                tableName = "ITEM_MASTER";
                break;
            case "Vendor":
                tableName = "VENDOR";
                break;
            case "WorkOrder":
                tableName = "WORK_ORDER";
                break;
            case "POLine":
                tableName = "PURCHASE_ORDER";
                break;
            case "Receiver":
                tableName = "RECEIVER";
                break;
            case "BOM":
                tableName = "BOM";
                break;
            case "Routing":
                tableName = "ROUTING";
                break;
            case "Customer":
                tableName = "CUSTOMER";
                break;
            case "ASL":
                tableName = "ASL";
                break;
            case "RepairOrder":
                tableName = "REPAIR_ORDER";
                break;
            case "Inventory":
                tableName = "INVENTORY_TRANSACTION";
                break;
            case "Department":
                tableName = "DEPARTMENT";
                break;
            case "Operation":
                tableName = "OPERATION";
                break;
            case "Personnel":
                tableName = "PERSONNEL";
                break;
            case "WorkCenter":
                tableName = "WORK_CENTER";
                break;
            case "POClause":
                tableName = "QUALITY_CLAUSE";
                break;
            case "SNAssign":
                tableName = "SNAssign";
                break;
            case "Contract":
                tableName = "PROJECT";
                break;
            default:
                break;
        }
        return tableName;
    }

    String getTableNameForDeltekAgent(String agentType, String tableName) {
        switch (agentType) {
            case "ItemMaster":
                tableName =  "ITEM_MASTER_PART_TIME" + "," + "ITEM_MASTER_ITEM_TIME" + "," + "ITEM_MASTER_CST_TIME";
                break;
            case "Contract":
                tableName = "PROJECT_PROJ_TIME_STAMP" + "," + "PROJECT_ABBRV_TIME_STAMP";
                break;
            case "POLine":
                tableName = "PO_LINE_ITEM_TABLE" + "," + "PO_LINE_HARD_NOTE_TABLE" + "," + "PO_LINE_LN_NOTE_TABLE";
                break;
            case "POClause":
                tableName = "PO_Clause_CLAUSE_TABLE" + "," + "PO_Clause_STD_TXT_TABLE";
                break;
            default:
                break;
        }
        return tableName;
    }

    private Date getHostLastImportDateForDTO(AgentInfoDTO dto, String tableName, String businessUnit) {
        Date lastRan = null;
        if (dto.getInterfaceType().equals("ORACLETOQA")) {
            if (businessUnitHelperDAO.checkDefaultOracleInboundAgents(dto.getAgentType(), dto.getInterfaceType())) {
                if (dto.getAgentType().equals("Contract")) {
                    tableName = "PROJECT";
                }
                if (!StringHelper.isNullorEmpty(tableName)) {
                    GHostTableDates hostDateObj = getAgentHostTableDate(businessUnit, tableName);
                    lastRan = hostDateObj.getDateModified();
                }
            }
        } else if (dto.getInterfaceType().equals("DELTEKTOQA")) {
            tableName = getTableNameForDeltekAgent(dto.getAgentType(), tableName);
            if (!StringHelper.isNullorEmpty(tableName)) {
                GHostTableDates hostDateObj = getAgentHostTableDate(businessUnit, tableName);
                lastRan = hostDateObj.getDateModified();
            }

        } else {
            if (!StringHelper.isNullorEmpty(tableName)) {
                GHostTableDates hostDateObj = getAgentHostTableDate(businessUnit, tableName);
                lastRan = hostDateObj.getDateModified();
            }
        }
        return lastRan;
    }

    public <T> List<T> getStgGridDataByBuAndHostMrpTypeForSubAgents(AgentMaintenanceGridDataQueryDTO<T> agentMaintenanceGridDataQueryDTO) {
        clearFiltersIfConditionsMet(agentMaintenanceGridDataQueryDTO);
        if (Objects.isNull(agentMaintenanceGridDataQueryDTO.getFilterOptions()) || agentMaintenanceGridDataQueryDTO.getFilterOptions().isEmpty()) {
            return getStgGridDataByBuAndHostMrpType(agentMaintenanceGridDataQueryDTO);
        }
        FilterOptionsDTO filterOption = agentMaintenanceGridDataQueryDTO.getFilterOptions().get(0);
        int filterValueSize = filterOption.getSize();
        if (filterValueSize > AgentUtil.DB_IN_CLAUSE_LIMIT) {
            List<T> result = new ArrayList<>();
            int startIndex = 0;
            while(startIndex < filterValueSize) {
                List<FilterOptionsDTO> chunkedFilterOptionList = new ArrayList<>();
                FilterOptionsDTO chunkedFilterOption = new FilterOptionsDTO();
                BeanUtils.copyProperties(filterOption, chunkedFilterOption);
                chunkedFilterOption.divideIntoChunk(startIndex, Math.min(startIndex + AgentUtil.DB_IN_CLAUSE_LIMIT, filterValueSize));
                chunkedFilterOptionList.add(chunkedFilterOption);
                agentMaintenanceGridDataQueryDTO.setFilterOptions(chunkedFilterOptionList);
                result.addAll(getStgGridDataByBuAndHostMrpType(agentMaintenanceGridDataQueryDTO));
                startIndex += AgentUtil.DB_IN_CLAUSE_LIMIT;
            }
            return result;
        } else {
            return getStgGridDataByBuAndHostMrpType(agentMaintenanceGridDataQueryDTO);
        }
    }

    private <T> void clearFiltersIfConditionsMet(AgentMaintenanceGridDataQueryDTO<T> agentMaintenanceGridDataQueryDTO) {
        if (isFilterClearConditionMet(agentMaintenanceGridDataQueryDTO)) {
            agentMaintenanceGridDataQueryDTO.getFilterOptions().clear();
        }
    }

    private <T> boolean isFilterClearConditionMet(AgentMaintenanceGridDataQueryDTO<T> agentMaintenanceGridDataQueryDTO) {
        return !Objects.isNull(agentMaintenanceGridDataQueryDTO.getFilterOptions())
                && !agentMaintenanceGridDataQueryDTO.isFilterWhenShowAllEnabled()
                && isShowAllToggleEnabled(agentMaintenanceGridDataQueryDTO.getStatuses());
    }

    public <T> List<T> getStgGridDataByBuAndHostMrpType(AgentMaintenanceGridDataQueryDTO<T> agentMaintenanceGridDataQueryDTO)  {
        Session session = null;
        List<T> response = null;
        try {
            renameClobFieldNames(agentMaintenanceGridDataQueryDTO.getDomain(), agentMaintenanceGridDataQueryDTO.getFilterOptions(),
                    agentMaintenanceGridDataQueryDTO.getSortOptions());
            session = sessionFactory.openSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<T> criteria = builder.createQuery(agentMaintenanceGridDataQueryDTO.getDomain());
            Root<T> root = criteria.from(agentMaintenanceGridDataQueryDTO.getDomain());
            List<Predicate> predicates = getPredicatesFroStgGridData(agentMaintenanceGridDataQueryDTO, builder, root);
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            List<Order> orderList = new ArrayList<>();
            if (!Objects.isNull(agentMaintenanceGridDataQueryDTO.getSortOptions()) && !agentMaintenanceGridDataQueryDTO.getSortOptions().isEmpty()) {
                for (DxDataGridCustomSourceSortDTO sortOption : agentMaintenanceGridDataQueryDTO.getSortOptions()) {
                    if (!checkClassHasField(agentMaintenanceGridDataQueryDTO.getDomain(), sortOption.getSelector())) {
                        continue;
                    }
                    if (sortOption.isDesc()) {
                        orderList.add(builder.desc(root.get(sortOption.getSelector())));
                    } else {
                        orderList.add(builder.asc(root.get(sortOption.getSelector())));
                    }
                }
            }
            if ((Objects.isNull(agentMaintenanceGridDataQueryDTO.getSortOptions())
                    || agentMaintenanceGridDataQueryDTO.getSortOptions().stream().noneMatch(record -> "hostLastImportDate".equals(record.getSelector())))
                    && checkClassHasField(agentMaintenanceGridDataQueryDTO.getDomain(), "hostLastImportDate")) {
                orderList.add(builder.desc(root.get("hostLastImportDate")));
            }
            if (!orderList.isEmpty()) {
                criteria.orderBy(orderList);
            }
            if (!Objects.isNull(agentMaintenanceGridDataQueryDTO.getSkipRow()) && !Objects.isNull(agentMaintenanceGridDataQueryDTO.getTakeRow())) {
                response = session.createQuery(criteria).setFirstResult(agentMaintenanceGridDataQueryDTO.getSkipRow().intValue()).setMaxResults(agentMaintenanceGridDataQueryDTO.getTakeRow().intValue()).list();
            } else {
                response = session.createQuery(criteria).list();
            }
        } catch (Exception e) {
            logger.error("InterfaceDAO.getStgGridDataByBuAndHostMrpType Exception", e);
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return response;
    }

    public <T> Long getPaginatedCountForStgGridDataByBuAndHostMrpType(AgentMaintenanceGridDataQueryDTO<T> agentMaintenanceGridDataQueryDTO)  {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Long> criteria = builder.createQuery(Long.class);
        Root<T> root = criteria.from(agentMaintenanceGridDataQueryDTO.getDomain());
        List<Predicate> predicates = getPredicatesFroStgGridData(agentMaintenanceGridDataQueryDTO, builder, root);
        criteria.select(builder.count(root)).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        TypedQuery<Long> response = session.createQuery(criteria);
        return response.getSingleResult();
    }

    private <T> void applyFilterOptions(Class<T> domain, CriteriaBuilder builder, List<Predicate> predicates, Root<T> root, List<FilterOptionsDTO> filterOptions) {
        boolean isNull = false;
        for (FilterOptionsDTO filterOption : filterOptions) {
            if (("errorMsg".equals(filterOption.getFieldName()) && checkClassHasField(domain, "errorMsgClob")) ||
                    ("purchaseText".equals(filterOption.getFieldName()) && checkClassHasField(domain, "purchaseTextClob")) ||
                    ("purchaseHeaderText".equals(filterOption.getFieldName()) && checkClassHasField(domain, "purchaseHeaderTextClob"))) {
                filterOption.setFieldName(filterOption.getFieldName() + "Clob");
            }
            if (!checkClassHasField(domain, filterOption.getFieldName()) || filterOption.getSize() == 0) {
                continue;
            }
            switch (filterOption.getFilterDataType()) {
                case "string":
                    isNull  = filterOption.getStringValues().contains(null);
                    if (isNull) {
                        filterOption.getStringValues().removeIf(Objects::isNull);
                    }
                    switch (filterOption.getFilterType()) {
                        case "contains":
                            predicates.add(builder.like(root.get(filterOption.getFieldName()).as(String.class), "%" + filterOption.getStringValues().get(0) + "%"));
                            break;
                        case "notcontains":
                            predicates.add(builder.notLike(root.get(filterOption.getFieldName()).as(String.class), "%" + filterOption.getStringValues().get(0) + "%"));
                            break;
                        case "startswith":
                            predicates.add(builder.like(root.get(filterOption.getFieldName()).as(String.class), filterOption.getStringValues().get(0) + "%"));
                            break;
                        case "endswith":
                            predicates.add(builder.like(root.get(filterOption.getFieldName()).as(String.class), "%" + filterOption.getStringValues().get(0)));
                            break;
                        case "=":
                            Predicate inPredicate = root.get(filterOption.getFieldName()).as(String.class).in(filterOption.getStringValues());
                            if (isNull) {
                                Predicate isNullPredicate = builder.isNull(root.get(filterOption.getFieldName()));
                                predicates.add(builder.or(inPredicate, isNullPredicate));
                            } else {
                                predicates.add(inPredicate);
                            }
                            break;
                        case "<>":
                            predicates.add(root.get(filterOption.getFieldName()).as(String.class).in(filterOption.getStringValues()).not());
                            if (isNull) {
                                predicates.add(builder.isNotNull(root.get(filterOption.getFieldName())));
                            }
                            break;
                        default:
                            break;
                    }
                    break;
                case "number":
                    switch (filterOption.getFilterType()) {
                        case "<":
                            predicates.add(builder.lt(root.get(filterOption.getFieldName()), filterOption.getNumberValues().get(0)));
                            break;
                        case ">":
                            predicates.add(builder.gt(root.get(filterOption.getFieldName()), filterOption.getNumberValues().get(0)));
                            break;
                        case "<=":
                            predicates.add(builder.le(root.get(filterOption.getFieldName()), filterOption.getNumberValues().get(0)));
                            break;
                        case ">=":
                            predicates.add(builder.ge(root.get(filterOption.getFieldName()), filterOption.getNumberValues().get(0)));
                            break;
                        case "=":
                            predicates.add(root.get(filterOption.getFieldName()).in(filterOption.getNumberValues()));
                            break;
                        case "<>":
                            predicates.add(root.get(filterOption.getFieldName()).in(filterOption.getNumberValues()).not());
                            break;
                        default:
                            break;
                    }
                    break;
                case "date":
                    isNull  = filterOption.getDateValues().contains(null);
                    if (isNull) {
                        filterOption.getDateValues().removeIf(Objects::isNull);
                    }
                    switch (filterOption.getFilterType()) {
                        case "<":
                            predicates.add(builder.lessThan(root.get(filterOption.getFieldName()), filterOption.getDateValues().get(0)));
                            break;
                        case ">":
                            predicates.add(builder.greaterThan(root.get(filterOption.getFieldName()), filterOption.getDateValues().get(0)));
                            break;
                        case "<=":
                            predicates.add(builder.lessThanOrEqualTo(root.get(filterOption.getFieldName()), filterOption.getDateValues().get(0)));
                            break;
                        case ">=":
                            predicates.add(builder.greaterThanOrEqualTo(root.get(filterOption.getFieldName()), filterOption.getDateValues().get(0)));
                            break;
                        case "=":
                            List<Predicate> equalPredicates = new ArrayList<>();
                            if (isNull)  {
                                equalPredicates.add(builder.isNull(root.get(filterOption.getFieldName())));
                            }
                            for (int i = 0; i < filterOption.getDateValues().size(); i += 2) {
                                Predicate equalPredicateFirst = builder.greaterThanOrEqualTo(root.get(filterOption.getFieldName()), filterOption.getDateValues().get(i));
                                Predicate equalPredicateSecond = builder.lessThan(root.get(filterOption.getFieldName()), filterOption.getDateValues().get(i+1));
                                equalPredicates.add(builder.and(equalPredicateFirst, equalPredicateSecond));
                            }
                            predicates.add(builder.or(equalPredicates.toArray(new Predicate[0])));
                            break;
                        case "<>":
                            for (int i = 0; i < filterOption.getDateValues().size(); i += 2) {
                                Predicate notEqualPredicateFirst = builder.lessThan(root.get(filterOption.getFieldName()), filterOption.getDateValues().get(i));
                                Predicate notEqualPredicateSecond = builder.greaterThanOrEqualTo(root.get(filterOption.getFieldName()), filterOption.getDateValues().get(i + 1));
                                predicates.add(builder.or(notEqualPredicateFirst, notEqualPredicateSecond));
                            }
                            break;
                        default:
                            break;
                    }
                    break;
                default:
                    break;
            }
        }
    }

    private <T> List<Predicate> getPredicatesFroStgGridData(AgentMaintenanceGridDataQueryDTO<T> agentMaintenanceGridDataQueryDTO,
                                                            CriteriaBuilder builder, Root<T> root) {
        List<Predicate> predicates = new ArrayList<>();
        String rStatusField = "rStatus";
        String businessUnitField = "businessUnit";
        if(agentMaintenanceGridDataQueryDTO.getDomain() == StgPersonnel.class) {
            businessUnitField = "dfltBusinessUnit";
        }
        if(agentMaintenanceGridDataQueryDTO.getHostMrpType() != null) {
            predicates.add(builder.in(root.get("hostMrpType")).value(agentMaintenanceGridDataQueryDTO.getHostMrpType()));
        }
        if(agentMaintenanceGridDataQueryDTO.getStatuses() != null && agentMaintenanceGridDataQueryDTO.getStatuses().size() > 0){
            if(!isShowAllToggleEnabled(agentMaintenanceGridDataQueryDTO.getStatuses())) {
                if(agentMaintenanceGridDataQueryDTO.getBoundType().equalsIgnoreCase("in")
                        || agentMaintenanceGridDataQueryDTO.getBoundType().equalsIgnoreCase("CRONS")) {
                    predicates.add(builder.in(root.get(rStatusField)).value(agentMaintenanceGridDataQueryDTO.getStatuses()));
                } else if(agentMaintenanceGridDataQueryDTO.getBoundType().equalsIgnoreCase("out")) {
                    predicates.add(builder.in(root.get("transtat")).value(agentMaintenanceGridDataQueryDTO.getStatuses()));
                }
            }
        } else {
            List<String> excludedStatuses = new ArrayList(){
                {
                    add("E");
                    add("C");
                }
            };
            if(agentMaintenanceGridDataQueryDTO.getBoundType().equalsIgnoreCase("in")) {
                excludedStatuses.add("A");
                predicates.add(root.get(rStatusField).in(excludedStatuses).not());
            } else if(agentMaintenanceGridDataQueryDTO.getBoundType().equalsIgnoreCase("out")) {
                excludedStatuses.add("R");
                predicates.add(root.get("transtat").in(excludedStatuses).not());
            } else if (agentMaintenanceGridDataQueryDTO.getBoundType().equalsIgnoreCase("CRONS")) {
                excludedStatuses.add("A");
                excludedStatuses.add("I");
                excludedStatuses.add("T");
                predicates.add(root.get(rStatusField).in(excludedStatuses).not());
            }
        }

        if(agentMaintenanceGridDataQueryDTO.getModuleCode() != null) {
            if (agentMaintenanceGridDataQueryDTO.getModuleCode().contains(";")) {
                List<String> moduleCodeList = new ArrayList<>();
                moduleCodeList = Arrays.asList(agentMaintenanceGridDataQueryDTO.getModuleCode().split(";"));
                predicates.add(builder.in(root.get("moduleCode")).value(moduleCodeList));
            } else {
                predicates.add(builder.in(root.get("moduleCode")).value(agentMaintenanceGridDataQueryDTO.getModuleCode()));
            }
        }

        if(!Objects.isNull(agentMaintenanceGridDataQueryDTO.getFilterOptions()) && !agentMaintenanceGridDataQueryDTO.getFilterOptions().isEmpty()) {
            applyFilterOptions(agentMaintenanceGridDataQueryDTO.getDomain(), builder, predicates, root, agentMaintenanceGridDataQueryDTO.getFilterOptions());
        }
        if(agentMaintenanceGridDataQueryDTO.getDomain() != StgPersonnelBum.class) {
            predicates.add(builder.in(root.get(businessUnitField)).value(agentMaintenanceGridDataQueryDTO.getBusinessUnit()));
        }
        return predicates;
    }

    private <T> boolean checkClassHasField(Class<T> domain, String fieldName) {
        try {
            if (domain.getCanonicalName().contains("DomainBase")) {
                return false;
            }
            Field field = domain.getDeclaredField(fieldName);
            return !Objects.isNull(field);
        } catch (NoSuchFieldException e) {
            return checkClassHasField(domain.getSuperclass(), fieldName);
        }
    }

    private <T> void renameClobFieldNames(Class <T> domain, List <FilterOptionsDTO> filterOptions, List <DxDataGridCustomSourceSortDTO> sortOptions) {
        String[] clobFieldNames = {"errorMsg", "purchaseText", "purchaseHeaderText"};
        if (!Objects.isNull(filterOptions) && !filterOptions.isEmpty()) {
            for (FilterOptionsDTO filterOption : filterOptions) {
                if (Arrays.asList(clobFieldNames).contains(filterOption.getFieldName())
                        && checkClassHasField(domain, filterOption.getFieldName() + "Clob")) {
                        filterOption.setFieldName(filterOption.getFieldName() + "Clob");
                }
            }
        }

        if (!Objects.isNull(sortOptions) && !sortOptions.isEmpty()) {
            for (DxDataGridCustomSourceSortDTO sortOption : sortOptions) {
                if (Arrays.asList(clobFieldNames).contains(sortOption.getSelector())
                        && checkClassHasField(domain, sortOption.getSelector() + "Clob")) {
                        sortOption.setSelector(sortOption.getSelector() + "Clob");
                }
            }
        }
    }

    public String getTimeZoneFromInterfaceProfile(String businessUnit) throws SQLException {
        return getTimeZoneFromInterfaceProfile(businessUnit, null);
    }

    public String getTimeZoneFromInterfaceProfile(String businessUnit, Session session) throws SQLException {
        String timeZoneId = null;
        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);
        List<InterfaceProfileToBuDTO> interfaceProfiles = null;
        if (session != null) {
            interfaceProfiles = getInterfaceProfilesByMrpAndBU(EnumTypes.MRP_TYPE.TIPQA, buList, session);
        } else {
            interfaceProfiles = getInterfaceProfilesByMrpAndBU(EnumTypes.MRP_TYPE.TIPQA, buList);
        }
        if (interfaceProfiles != null && interfaceProfiles.get(0) != null) {
            timeZoneId = interfaceProfiles.get(0).getTimeZoneId();
        }
        return timeZoneId;
    }

    public void convertTimeZoneForGHostTrans(GHostTrans gHostTrans) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        convertTimeZoneForGHostTrans(session, gHostTrans);
    }

    public void convertTimeZoneForGHostTrans(Session session, GHostTrans gHostTrans) throws Exception {
        String timeZoneId = getTimeZoneFromInterfaceProfile(gHostTrans.getBusinessUnit(), session);
        String []fields = {"dateCompleted", "dateModified"};
        if (!StringHelper.isNullorEmpty(timeZoneId)) {
            dateUtils.convertToBuTimeZoneForObject(gHostTrans, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForGHostTransDisp(GHostTransDisp gHostTransDisp) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        convertTimeZoneForGHostTransDisp(session, gHostTransDisp);
    }

    public void convertTimeZoneForGHostTransDisp(Session session, GHostTransDisp gHostTransDisp) throws Exception {
        String timeZoneId = getTimeZoneFromInterfaceProfile(gHostTransDisp.getBusinessUnit(), session);
        String []fields = {"shelfLifeExpire", "dateModified"};
        if (!StringHelper.isNullorEmpty(timeZoneId)) {
            dateUtils.convertToBuTimeZoneForObject(gHostTransDisp, fields, timeZoneId);
        }
    }

    public List<GAgentServers> getGAgentServers(List<String> agentServers) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAgentServers> criteria = builder.createQuery(GAgentServers.class);
        Root<GAgentServers> root = criteria.from(GAgentServers.class);
        criteria.select(root).where(builder.in(root.get("agentServer")).value(agentServers));
        return session.createQuery(criteria).getResultList();
    }

    public List<AgentAdministrationDTO> getAgentsAdministrationInfo(String businessUnit, String serviceType) {
        List<AgentAdministrationDTO> response = new ArrayList();


        StringBuilder sql = new StringBuilder(1024);
        sql.append("select AGENT_OPTIONS_PK, \n");
        sql.append("ENABLE_AGENT, \n");
        sql.append("AGENT_TYPE, \n");
        sql.append("AGENT_STATUS_PK,\n");
        sql.append("INTERFACE_TYPE\n");
        sql.append("from\n");
        sql.append("G_AGENT_STATUS_V \n");
        sql.append("where BUSINESS_UNIT = :businessUnit \n");
        sql.append("  and SERVICE_TYPE = :serviceType \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);

        List<Object[]> agentAdministrationQueryList = query.list();
        for (Object[] queryResult : agentAdministrationQueryList) {
            AgentAdministrationDTO dto = new AgentAdministrationDTO(queryResult);
            response.add(dto);
        }
        return response;
    }
    public List<GAgentOptions> getGAgentOptions(List<Long> agentOptionsPkList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "agentOptionsPk", agentOptionsPkList));
        return queryList(GAgentOptions.class, conditions);
    }

    public boolean isShowAllToggleEnabled(List<String> statuses) {
        return !Objects.isNull(statuses) && statuses.stream()
                .anyMatch(status -> status.equalsIgnoreCase("show_all"));
    }

    public List<StgBomLower> getStgBomLowerWithOrphanData(AgentMaintenanceGridDataQueryDTO<StgBomLower> agentMaintenanceGridDataQueryDTO) {
        agentMaintenanceGridDataQueryDTO.setFilterWhenShowAllEnabled(true);
        List<StgBomLower> allBomLowers = getStgGridDataByBuAndHostMrpTypeForSubAgents(agentMaintenanceGridDataQueryDTO);
        allBomLowers.addAll(getOrphanStgBomLower(agentMaintenanceGridDataQueryDTO));
        allBomLowers.sort((a, b) -> b.getHostLastImportDate().compareTo(a.getHostLastImportDate()));
        return allBomLowers;
    }

    private List<StgBomLower> getOrphanStgBomLower(AgentMaintenanceGridDataQueryDTO<StgBomLower> agentMaintenanceGridDataQueryDTO) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT sbl.*\n");
        sql.append("FROM STG_BOM_LOWER sbl\n");
        sql.append("WHERE sbl.BUSINESS_UNIT = :businessUnit\n");
        sql.append("  AND NOT EXISTS (\n");
        sql.append("        SELECT 1\n");
        sql.append("        FROM STG_BOM_UPPER sbu\n");
        sql.append("        WHERE sbu.BOM_UPPER_ID = sbl.BOM_UPPER_ID\n");
        sql.append("          AND sbu.BUSINESS_UNIT = sbl.BUSINESS_UNIT\n");
        sql.append("      )\n");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString(), StgBomLower.class);
        query.setParameter("businessUnit", agentMaintenanceGridDataQueryDTO.getBusinessUnit());

        return query.list();
    }

    public Boolean deleteAgentGridMaintenanceData(List<? extends Object> objects){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (Object object: objects) {
                session.remove(object);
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
}
