// LINT_TAG 89BAD56465A36492B10E80502CF653F3489C54E5E7F0EE776D57767C05EC7D1F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAgentOverwriteSettings;
import com.tiptech.tipqadatamodel.domain.GAgentServers;
import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.GHostInfo;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.IntSnTransTmp;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.StgGageMaster;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgSpecificCriteria;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.FilterOptionsDTO;
import com.tiptech.tipqadatamodel.dto.DxDataGridCustomSourceSortDTO;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.util.Strings;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.TemporalType;
import javax.persistence.TypedQuery;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Order;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.io.IOException;
import java.lang.reflect.Field;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Objects;

//import javax.persistence.criteria.CriteriaBuilder;
//import javax.persistence.criteria.CriteriaQuery;
//import javax.persistence.criteria.Predicate;
//import javax.persistence.criteria.Root;

/**
 *
 * @author mob
 */
@Repository(value = "InterfaceDAO")
@Transactional
public class InterfaceDAO {
    
    final static Logger logger = LogManager.getLogger(InterfaceDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private AgentStatusDAO agentStatusDAO;
    
    @Autowired
    private UtilDAO utilDAO;
    
    @Autowired
    private BusinessUnitHelperDAO businessUnitHelperDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public GInterfaceProfile getInterfaceProfile(String profileName) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInterfaceProfile.class);
        cr.add(Restrictions.eq("profileName", profileName));
        GInterfaceProfile response = (GInterfaceProfile) cr.uniqueResult();
        return response;
    }

    public InterfaceProfileToBuDTO getInterfaceProfile(String profileName, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select B.BUSINESS_UNIT, P.* ");
		sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU B ");
		sql.append("where P.PROFILE_NAME = B.PROFILE_NAME ");
		sql.append("  and B.PROFILE_NAME = :profileName");
		sql.append("  and B.BUSINESS_UNIT = :businessUnit");
		
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("profileName", profileName);
        query.setParameter("businessUnit", businessUnit);
        Object queryResult = query.uniqueResult();
        InterfaceProfileToBuDTO response = new InterfaceProfileToBuDTO((Object[]) queryResult);
        return response;
    }

    public GInterfaceProfile getInterfaceProfileByMrp(String businessUnit, EnumTypes.MRP_TYPE mrpType, EnumTypes.MRP_VERSION mrpVersion) {
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select B.BUSINESS_UNIT, P.* ");
		sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU B ");
		sql.append("where P.PROFILE_NAME = B.PROFILE_NAME ");
		sql.append("  and B.BUSINESS_UNIT = :businessUnit");
		sql.append("  and P.MRP_TYPE = :mrpType");
                if(mrpVersion != null) {
                    sql.append("  and P.MRP_VERSION = :mrpVersion");
                }
		
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
            }
        }
        return response;
    }

    public GInterfaceProfile getInterfaceProfileByMrp(String businessUnit, EnumTypes.MRP_TYPE mrpType, String mrpVersion) {
        StringBuilder sql = new StringBuilder();
        sql.append("select B.BUSINESS_UNIT, P.* ");
        sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU B ");
        sql.append("where P.PROFILE_NAME = B.PROFILE_NAME ");
        sql.append("  and B.BUSINESS_UNIT = :businessUnit");
        sql.append("  and P.MRP_TYPE = :mrpType");
        if(mrpVersion != null) {
            sql.append("  and P.MRP_VERSION = :mrpVersion");
        }

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
            }
        }
        return response;
    }

    public List<InterfaceProfileToBuDTO> getInterfaceProfiles(String businessUnit) {
        List<InterfaceProfileToBuDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select B.BUSINESS_UNIT, P.* ");
		sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU B ");
		sql.append("where P.PROFILE_NAME = B.PROFILE_NAME ");
		sql.append("  and B.BUSINESS_UNIT = :businessUnit");
		
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> profiles = query.list();
        for (Object[] queryResult : profiles) {
            InterfaceProfileToBuDTO dto = new InterfaceProfileToBuDTO(queryResult);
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
    
    public List<InterfaceProfileToBuDTO> getInterfaceProfilesByMrp(EnumTypes.MRP_TYPE mrpType) {
        List<InterfaceProfileToBuDTO> response = new ArrayList();

        StringBuilder sql = new StringBuilder(1024);
		sql.append("select PB.BUSINESS_UNIT, P.* ");
		sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU PB ");
		sql.append("where P.PROFILE_NAME = PB.PROFILE_NAME ");
		sql.append("  and P.MRP_TYPE = :mrpType");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("mrpType", mrpType.getValue());

        List<Object[]> profiles = query.list();
        for (Object[] queryResult : profiles) {
            InterfaceProfileToBuDTO dto = new InterfaceProfileToBuDTO(queryResult);
            response.add(dto);
        }

        return response;
    }
    
    public List<InterfaceProfileToBuDTO> getInterfaceProfilesForList(List<String> mrpTypes) {
        List<InterfaceProfileToBuDTO> response = new ArrayList();

        StringBuilder sql = new StringBuilder(1024);
		sql.append("select PB.BUSINESS_UNIT, P.* ");
		sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU PB ");
		sql.append("where P.PROFILE_NAME = PB.PROFILE_NAME ");
		sql.append("  and P.MRP_TYPE IN (:mrpTypes)");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("mrpTypes", mrpTypes);

        List<Object[]> profiles = query.list();
        for (Object[] queryResult : profiles) {
            InterfaceProfileToBuDTO dto = new InterfaceProfileToBuDTO(queryResult);
            response.add(dto);
        }

        return response;
    }

    public List<GInterfaceProfile> getInterfaceProfiles() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInterfaceProfile.class);
        List<GInterfaceProfile> response = (List<GInterfaceProfile>) cr.list();
        return response;
    }

    public List<GInterfaceProfileBu> getInterfaceProfileBu(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInterfaceProfileBu.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<GInterfaceProfileBu> response = (List<GInterfaceProfileBu>) cr.list();
        return response;
    }

    public Boolean saveInterfaceProfile(InterfaceProfileRequestDTO request, String revisedBy) throws SQLException {
        
        Boolean response = false;
        GInterfaceProfile interfaceProfile = new GInterfaceProfile();
        BeanUtils.copyProperties(request, interfaceProfile);
        interfaceProfile.setRevisedBy(revisedBy);
        interfaceProfile.setDateRevised(dateUtils.getCurrentDBDate());
        
        GInterfaceProfileBu interfaceProfileBu = new GInterfaceProfileBu();
        interfaceProfileBu.setProfileName(interfaceProfile.getProfileName());
        interfaceProfileBu.setBusinessUnit(request.getBusinessUnit());
        interfaceProfileBu.setRevisedBy(revisedBy);
        interfaceProfileBu.setDateRevised(dateUtils.getCurrentDBDate());
                
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if ((request.getDeleteProfile() != null) && request.getDeleteProfile()) {
                session.delete(interfaceProfileBu);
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
        Criteria cr = session
                .createCriteria(GHostInfo.class)
                .setProjection(Projections.distinct(Projections.property("mrpType")))
                .add(Restrictions.ne("mrpType", "MSDAX"));
        
        List<String> qryResults = cr.list();
        return qryResults;
    }

    public List<String> getMrpVersions(String mrpType) {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session
                .createCriteria(GHostInfo.class)
                .setProjection(Projections.distinct(Projections.property("mrpVersion")))
                .add(Restrictions.eq("mrpType", StringUtils.upperCase(mrpType)));
                
        List<String> qryResults = cr.list();
        return qryResults;
    }

    public List<String> getAgentServers() {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session
                .createCriteria(GAgentServers.class)
                .setProjection(Projections.property("agentServer"));
        List<String> qryResults = cr.list();
        return qryResults;
    }

    public List<AgentInfoDTO> getAgentsInfo(String businessUnit, String serviceType) throws SQLException, IOException {
        List<AgentInfoDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select * ");
		sql.append("from G_AGENT_STATUS_V ");
		sql.append("where BUSINESS_UNIT = :businessUnit ");
		sql.append("  and SERVICE_TYPE = :serviceType ");
                sql.append("order by INTERFACE_TYPE, AGENT_TYPE ");
		
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);

        List<Object[]> agentsInfo = query.list();
        for (Object[] queryResult : agentsInfo) {
            AgentInfoDTO dto = new AgentInfoDTO(queryResult);
            String tableName = getTableName(dto.getAgentType());
            dto.setLastImportDate(getHostLastImportDateForDTO(dto, tableName, businessUnit));
            response.add(dto);
        }
        return response;
    }
    
    public List<AgentInfoDTO> getAgentDetail(String businessUnit, String agentType, String interfaceType, String serviceType) throws SQLException, IOException {
        List<AgentInfoDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select * ");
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
        SQLQuery query = session.createSQLQuery(sql.toString());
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

    public void initializeAgentStatus(String agentServer) {
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" UPDATE G_AGENT_STATUS_V SET AGENT_STATUS = \n" +
                    "CASE \n" +
                    "\tWHEN AGENT_STATUS = :RunOnce THEN :Stopped \n" +
                    "\tWHEN AGENT_STATUS = :Running THEN :Active \n" +
                    "END\n" +
                    "WHERE AGENT_STATUS IN(:RunOnce, :Running) " +
                    "AND AGENT_SERVER = :serverName ");

            Session session = sessionFactory.getCurrentSession();

            SQLQuery query = session.createSQLQuery(sql.toString());

            query.setParameter("RunOnce", EnumTypes.BACKGROUND_AGENT_STATUS.RUNONCE.getValue());
            query.setParameter("Running", EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue());
            query.setParameter("Stopped", EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue());
            query.setParameter("Active", EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue());
            query.setParameter("serverName", agentServer);
            query.executeUpdate();

        } catch(Exception e) {
            logger.error("InterfaceDAO.initializeAgentStatus Exception: " , e);
        }
    }


    public List<AgentInfoDTO> getAgentsInfoByServer(EnumTypes.MRP_TYPE mrpType, String agentServer, Long agentStatusPk) throws SQLException, IOException {
        List<AgentInfoDTO> response = new ArrayList<>();

        StringBuilder sql = new StringBuilder(1024);
        if ( mrpType != null && (EnumTypes.MRP_TYPE.CRONS.getValue().equals(mrpType.getValue()) || EnumTypes.MRP_TYPE.REPORTS.getValue().equals(mrpType.getValue()) )) {
            sql.append("select V.*");
            sql.append(" from G_AGENT_STATUS_V V");
            sql.append(" WHERE AGENT_SERVER = :agentServer ");
        } else if ( mrpType == null){
            sql.append("select V.*, P.MRP_VERSION, P.DATE_REVISED MRP_DATE_REVISED ");
            sql.append(" from G_AGENT_STATUS_V V");
            sql.append(" LEFT JOIN G_INTERFACE_PROFILE P");
            sql.append(" ON V.SERVICE_TYPE = P.MRP_TYPE");
            sql.append(" LEFT JOIN G_INTERFACE_PROFILE_BU PB");
            sql.append(" ON P.PROFILE_NAME = PB.PROFILE_NAME");
            sql.append(" and V.BUSINESS_UNIT = PB.BUSINESS_UNIT");
            sql.append(" where AGENT_SERVER = :agentServer");
            sql.append(" ");
        } else {
            sql.append("select V.*, P.MRP_VERSION, P.DATE_REVISED MRP_DATE_REVISED ");
            sql.append("from G_AGENT_STATUS_V V, G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU PB ");
            sql.append("where AGENT_SERVER = :agentServer ");
            sql.append(" AND P.PROFILE_NAME = PB.PROFILE_NAME ");
            sql.append("  and V.SERVICE_TYPE = P.MRP_TYPE ");
            sql.append("  and V.BUSINESS_UNIT = PB.BUSINESS_UNIT ");
        }


        if (mrpType != null) {
            sql.append("  and V.SERVICE_TYPE = :mrpType ");
        }

        if (agentStatusPk != null) {
            sql.append(" and AGENT_STATUS_PK = :agentStatusPk ");
        }

		sql.append("order by INTERFACE_TYPE, AGENT_TYPE ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("agentServer", agentServer);

        if (mrpType != null) {
            query.setParameter("mrpType", mrpType.getValue());
        }

        if (agentStatusPk != null) {
            query.setParameter("agentStatusPk", agentStatusPk);
        }

        List<Object[]> agentsInfo = query.list();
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

        return response;
    }

    public AgentInfoDTO getAgentsInfoByStatusPk(long pk) throws SQLException, IOException {
        List<AgentInfoDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select * ");
		sql.append("from G_AGENT_STATUS_V ");
		sql.append("where AGENT_STATUS_PK = :agentStatusPk ");
		
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("agentStatusPk", pk);

        List<Object[]> agentsInfo = query.list();
        for (Object[] queryResult : agentsInfo) {
            AgentInfoDTO dto = new AgentInfoDTO(queryResult);
            String tableName = getTableName(dto.getAgentType());
            dto.setLastImportDate(getHostLastImportDateForDTO(dto, tableName, dto.getBusinessUnit()));
            response.add(dto);
        }    

        return response == null || response.isEmpty() ? null : response.get(0);
    }
    
    public AgentInfoDTO getAgentInfo(String businessUnit, String serviceType, String interfaceAgent, String interfaceType) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return getAgentInfo(session, businessUnit, serviceType, interfaceAgent, interfaceType);
    }
    
    public AgentInfoDTO getAgentInfo(Session session, String businessUnit, String serviceType, String interfaceAgent, String interfaceType) throws Exception {
        StringBuilder sql = new StringBuilder(1024);

        if (interfaceType.equals(EnumTypes.INTERFACE_TYPE.CRONS.getValue()) || interfaceType.equals(EnumTypes.INTERFACE_TYPE.REPORTS.getValue())) {
            sql.append("select V.* ");
            sql.append("from G_AGENT_STATUS_V V");
            sql.append("  where V.BUSINESS_UNIT = :businessUnit ");
            sql.append("  and V.SERVICE_TYPE = :serviceType ");
            sql.append("  and V.INTERFACE_TYPE = :interfaceType ");
            sql.append("  and AGENT_TYPE = :agentType ");
        } else {
            sql.append(" select V.*, P.MRP_VERSION, P.DATE_REVISED MRP_DATE_REVISED ");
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
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostTableDates.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("tableName", tableName));
        GHostTableDates response = (GHostTableDates) cr.uniqueResult();
        if (Objects.isNull(response)) {
            response = new GHostTableDates();
            response.setBusinessUnit(businessUnit);
            response.setTableName(tableName);
        }
        if (Objects.isNull(response.getDateModified())) {
            response.setDateModified(dateUtils.getDateForMissingGHostTableDate());
        }
        return response;
    }
    
    public void setAgentHostTableDate(GHostTableDates hostDateObj, Date currentDate, Date lastRan) throws SQLException {
        
        if (!Objects.isNull(currentDate) && !currentDate.before(lastRan)) {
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

    public boolean changeNextStartTimeForActivatedAgent(long optionString, String scheduleType, String scheduleInterval) {
        try {
            GAgentStatus agentStatus = agentStatusDAO.getStatusByOptionPK(optionString);
            boolean shouldUpdateNextStartTime = (agentStatus.getAgentStatus().equals(EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue())
                    || agentStatus.getAgentStatus().equals(EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue()))
                    && !(Strings.isBlank(scheduleInterval))
                    && !(Strings.isBlank(scheduleType));


            if (shouldUpdateNextStartTime) {
                Date nextStartTime = AgentUtil.calculateNextRunTime(null, scheduleType, scheduleInterval, dateUtils.getCurrentDBDate());
                this.updateAgentStatusForAgent(agentStatus.getAgentStatusPk(), agentStatus.getAgentStatus(), nextStartTime);
            }
        } catch(Exception ex) {
            logger.error(ex);
        }

        return true;
    }
    
    public boolean updateAgentStatusForAgent(long agentStatusPk, String agentStatus, Date nextStartTime) {
        StringBuilder sb = new StringBuilder(200);
        sb.append(" UPDATE G_AGENT_STATUS "
                + " SET AGENT_STATUS = :agentStatus, "
                + " NEXT_START_TIME = :nextStartTime ");
        sb.append("	WHERE (AGENT_STATUS_PK = :agentStatusPk)  ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("agentStatusPk", agentStatusPk);
        query.setParameter("agentStatus", agentStatus);
        query.setParameter("nextStartTime", nextStartTime, TemporalType.DATE);
        query.executeUpdate();
        return true;
    }

    public boolean updateAgentServerForAgent(long agentStatusPk, String agentServer) {
        long agentServerPk = getAgentServerPkByAgentServer(agentServer);
        if(agentServerPk == 0) {
            return false;
        }
        StringBuilder sb = new StringBuilder(200);
        sb.append(" UPDATE G_AGENT_STATUS "
                + " SET AGENT_SERVERS_PK = :agentServerPk ");
        sb.append("	WHERE (AGENT_STATUS_PK = :agentStatusPk)  ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("agentStatusPk", agentStatusPk);
        query.setParameter("agentServerPk", agentServerPk);
        query.executeUpdate();
        return true;
    }

    public long getAgentServerPkByAgentServer(String agentServer) {
        long response = 0L;
        StringBuilder sql = new StringBuilder(200);
        sql.append(" SELECT * FROM G_AGENT_SERVERS WHERE AGENT_SERVER = ");
        sql.append(" '" + agentServer + "'");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
        List<Object[]> queryResult = sqlQuery.list();
        if (queryResult.size() > 0) {
            response = ((BigDecimal) queryResult.get(0)[0]).longValue();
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
        if(response == null || response.isEmpty()) {
            response = new ArrayList<>();
            Class className = getStagingDomainClassForAgent(agentType);
            if(className != null) {
                List<String> columns = utilDAO.getColumnsForEntity(className);
                for(String column: columns) {
                    String colReplace = column.replace("\"", "");   //Remove the quotes, we need PART_NUMBER, not "PART_NUMBER"
                    colReplace = colReplace.replace("[", "");       //Remove the [, we need PART_NUMBER, not [PART_NUMBER
                    colReplace = colReplace.replace("]", "");       //Remove the ], we need PART_NUMBER, not PART_NUMBER]
                    if(ignoreColumnForOverwriteSettings(colReplace, agentType)) {
                        continue;
                    }
                    GAgentOverwriteSettings newRecord = new GAgentOverwriteSettings();
                    newRecord.setAgent(interfaceType);
                    newRecord.setAgentObject(agentType);
                    newRecord.setKeyField(getStagingKeyFieldForAgent(agentType));
                    newRecord.setKeyValue("<ALL>");
                    newRecord.setOverwriteField(colReplace);
                    newRecord.setOverwriteSetting(0);
                    newRecord.setBusinessUnit(businessUnit);
                    response.add(newRecord);
                }
            }
        }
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
    
    public Class getStagingDomainClassForAgent(String agent) {
        switch(agent){
            case "ASL":
                return SrPartNumberStatus.class;
            case "BOM":
                return SnBomUpper.class;
            case "Commodity":
                return GCommCode.class;
            case "Customer":
                return GCustomer.class;
            case "Project":

            case "Contract":
                return GProject.class;
            case "ItemMaster":
                return GItemMaster.class;
            case "POLine":
                return RiPoLineItem.class;
            case "Vendor":
                return GVendor.class;
            case "WorkOrder":
                return GWorkOrders.class;
            case "Receiver":
                return RiRecord.class;
            case "RepairOrder":
                return GRepairOrders.class;
            case "Routing":
                return GRouteCode.class;
            case "Department":
                return GDepartments.class;
            case "Personnel":
                return TmPersonnel.class;
            case "NC":
                return Nonconform.class;
            case "SpecificCriteria":
                // Overwrite setting columns are needed to be populated from IpCriteria and RiCriteria tables.
                // But current implementation doesn't take columns from 2 tables, so we are taking 
                // columns from StgSpecificCriteria table. Because Stg table contains columns from both base table
                return StgSpecificCriteria.class; 
            case "GtCalibration":
                return GtCalRecord.class;
            case "SNConfig":
                return SnUpperLevel.class;
            case "Gage":
                return StgGageMaster.class;
            default:
                return null;
        }
    }
    
    public String getStagingKeyFieldForAgent(String agent) {
        switch(agent){
            case "ASL":
                return "SUPPLIER_NUMBER";
            case "BOM":
                return "ULSN";
            case "Commodity":
                return "COMM_REF_NUM";
            case "Customer":
                return "CUSTOMER_NUMBER";
            case "Contract":
                return "PROJECT";
            case "ItemMaster":
                return "PART_NUMBER";
            case "POLine":
                return "PO_NUMBER";
            case "Vendor":
                return "V_NUMBER";
            case "WorkOrder":
                return "WORK_ORDER";
            case "Receiver":
                return "RECEIVER_NUM";
            case "RepairOrder":
                return "REPAIR_NUMBER";
            case "Routing":
                return "ROUTE_CODE";
            case "Department":
                return "DEPT_NUMBER";
            case "Personnel":
                return "PERSONNEL_ID";
            case "NC":
                return "NCNUMBER";
            case "SpecificCriteria":
                return "CRIT_SN";
            case "GtCalibration":
                return "TOOL_NUM";
            case "SNConfig":
                return "ULSN";
            case "Gage":
                return "TOOL_NUM";
            default:
                return null;
        }
    }
    
    public Boolean ignoreColumnForOverwriteSettings(String columnName, String agentType) {
        Boolean response = false;
        if(columnName == null) {
            response = true;
        } else {
            List<String> ignoredColumns = new ArrayList<>();
            ignoredColumns.add("BUSINESS_UNIT");
            ignoredColumns.add("R_STATUS");
            ignoredColumns.add("TRANS_TYPE");
            ignoredColumns.add("HOST_LAST_MODIFIED_DATE");
            ignoredColumns.add("HOST_LAST_IMPORT_DATE");
            ignoredColumns.add("HOST_MRP_TYPE");
            ignoredColumns.add("HOST_ORGANIZATION");
            ignoredColumns.add("FROM_HOST");
            ignoredColumns.add("WHO_MODIFIED");
            ignoredColumns.add("MODIFIED_BY");
            ignoredColumns.add("DATE_MODIFIED");
            ignoredColumns.add("MODIFIED_DATE");
            ignoredColumns.add("DATE_REVISED");
            ignoredColumns.add("REVISED_BY");
            switch(agentType){
                case "Department":
                    ignoredColumns.add("DEPT_NUMBER");
                    break;
                case "NC":
                    ignoredColumns.add("ASSOC_RECEIVER_ADDED");
                    ignoredColumns.add("ASSOC_WORK_ORDER_ADDED");
                    ignoredColumns.add("CHECKED_IN_BY");
                    ignoredColumns.add("CHECKED_OUT_BY");
                    ignoredColumns.add("CHECKED_STATUS");
                    ignoredColumns.add("CUSTOMER_NCNUMBER");
                    ignoredColumns.add("DATE_CHECKED_IN");
                    ignoredColumns.add("DATE_CHECKED_OUT");
                    ignoredColumns.add("DATE_RELEASED");
                    ignoredColumns.add("DM_DOC_REV");
                    ignoredColumns.add("DUE_DATE");
                    ignoredColumns.add("ESCSN");
                    ignoredColumns.add("FRACAS_IDENTIFIER");
                    ignoredColumns.add("GT_COMM_REF_NUM");
                    ignoredColumns.add("HEAT_CODE");
                    ignoredColumns.add("HOLD_OPERATION_CODE");
                    ignoredColumns.add("HOLD_STEP_ORDER");
                    ignoredColumns.add("HOLD_STEP_ORDER_SUB");
                    ignoredColumns.add("LAST_ESC_LOGINID");
                    ignoredColumns.add("NC_DATE_APPR");
                    ignoredColumns.add("NC_DATE_CCA");
                    ignoredColumns.add("NC_DATE_DIS");
                    ignoredColumns.add("NC_DATE_PRE");
                    ignoredColumns.add("NC_DEPT_RESP");
                    ignoredColumns.add("NC_DOCUMENT_PRIORITY");
                    ignoredColumns.add("NC_FAIL_CHAIN");
                    ignoredColumns.add("NC_FAIL_CHAIN_LVL");
                    ignoredColumns.add("NC_MODEL_NUMBER");
                    ignoredColumns.add("NCNUMBER");
                    ignoredColumns.add("NCSN");
                    ignoredColumns.add("NEXT_ESC_DATE");
                    ignoredColumns.add("ORIGINATING_WORK_ORDER");
                    ignoredColumns.add("PART_EXTENDED_COST");
                    ignoredColumns.add("PATTERN_FORMAT");
                    ignoredColumns.add("PRODUCT_GROUP");
                    ignoredColumns.add("PRODUCT_SUBGROUP");
                    ignoredColumns.add("RELEASE_NUM");
                    ignoredColumns.add("RELEASED_BY");
                    ignoredColumns.add("REVISION");
                    ignoredColumns.add("REWORK_OPERATION_CODE");
                    ignoredColumns.add("REWORK_STEP_ORDER");
                    ignoredColumns.add("REWORK_STEP_ORDER_SUB");
                    ignoredColumns.add("SALES_ORDER_LINE_NUMBER");
                    ignoredColumns.add("SALES_ORDER_NUMBER");
                    ignoredColumns.add("SPLIT_FROM_NC");
                    ignoredColumns.add("STEP_ORDER");
                    ignoredColumns.add("STEP_ORDER_SUB");
                    ignoredColumns.add("TYPE_SR_CLASS");
                    ignoredColumns.add("TRACE_CODE");
                    ignoredColumns.add("SPLIT_FROM_NC");
                    break;
                // We need to ignore these fields for Specific Criteria because
                // we are using STG table for overwrite settings
                case "SpecificCriteria":
                    ignoredColumns.add("APPLIES_TO_IP");
                    ignoredColumns.add("APPLIES_TO_RI");
                    ignoredColumns.add("ERROR_CODE");
                    ignoredColumns.add("ERROR_MSG");
                    ignoredColumns.add("REQUIRE_REVISION");
                    ignoredColumns.add("STG_SPECIFIC_CRITERIA_ID");
                    break;
                case "GtCalibration":
                    ignoredColumns.add("GTSN");
                    ignoredColumns.add("TOOL_NUM");
                    ignoredColumns.add("CALIBRATION_COST");
                    ignoredColumns.add("GT_CAL_RECORD_PK");
                    ignoredColumns.add("COMM_REF_NUM");
                    break;
                case "Gage":
                    ignoredColumns.add("STG_GAGE_MASTER_PK");
                    ignoredColumns.add("COMM_REF_NUM");
                    break;
                default:
                    break;
            }
            response = ignoredColumns.contains(columnName);
            response = response || columnName.endsWith("_GRP");
            response = response || columnName.endsWith("_MTSN");
        }
        return response;
    }
    
    public <T> List<T> getStgGridDataByBuAndHostMrpType(Class<T> domain, String businessUnit, String hostMrpType, List<String> statuses, String boundType,String moduleCode)  {
        return getStgGridDataByBuAndHostMrpType(domain, businessUnit, hostMrpType, statuses, boundType, moduleCode, null, null, null, null);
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
                                   boolean childTableExist, boolean purgeByDate, Date purgeDate) {
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("businessUnit", agentInfo.getBusinessUnit());
        if(isParentTableQuery) {
            if(purgeByDate) {
                query.setParameter("lastImportDate", purgeDate);
            }

            if(childTableExist)  {
                List<String> activeOrErrorRStausList = new ArrayList<>();
                activeOrErrorRStausList.add("A");
                activeOrErrorRStausList.add("E");
                activeOrErrorRStausList.add("P");
                query.setParameterList("errorOrActiveRstatusList", activeOrErrorRStausList);
            }
        }
        return query.executeUpdate();
    }

    public String getSendCompleteInspectionEnabled(String businessUnit) throws IOException, SQLException {
        String response = "F";
        StringBuilder sql = new StringBuilder(1024);

        //If Transaction Type (2) "Send Receiving DELIVER Transactions for Subinventory Locations" is selected, the force Business Unit parameter "Only Send Receiving..." to be checked

        sql.append("select * from G_AGENT_STATUS_V");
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
                tableName = "POLINE";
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
                tableName = "LOT_TRANSACTION";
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
        } else {
            if (dto.getAgentType().equals("Contract")) {
                tableName = "CONTRACT";
            }
            if (!StringHelper.isNullorEmpty(tableName)) {
                GHostTableDates hostDateObj = getAgentHostTableDate(businessUnit, tableName);
                lastRan = hostDateObj.getDateModified();
            }
        }
        return lastRan;
    }

    public <T> List<T> getStgGridDataByBuAndHostMrpType(Class<T> domain, String businessUnit, String hostMrpType, List<String> statuses, String boundType, String moduleCode, Long skipRow, Long takeRow, List<FilterOptionsDTO> filterOptions, List<DxDataGridCustomSourceSortDTO> sortOptions)  {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<T> criteria = builder.createQuery(domain);
        Root<T> root = criteria.from(domain);
        List<Predicate> predicates = getPredicatesFroStgGridData(domain, builder, root, businessUnit, hostMrpType, statuses, boundType, moduleCode, filterOptions);
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<Order> orderList = new ArrayList<>();
        if(!Objects.isNull(sortOptions) && !sortOptions.isEmpty()) {
            for(DxDataGridCustomSourceSortDTO sortOption: sortOptions) {
                if (("errorMsg".equals(sortOption.getSelector()) && checkClassHasField(domain, "errorMsgClob")) ||
                        ("purchaseText".equals(sortOption.getSelector()) && checkClassHasField(domain, "purchaseTextClob")) ||
                        ("purchaseHeaderText".equals(sortOption.getSelector()) && checkClassHasField(domain, "purchaseHeaderTextClob"))) {
                    sortOption.setSelector(sortOption.getSelector() + "Clob");
                }
                if (!checkClassHasField(domain, sortOption.getSelector())) {
                    continue;
                }
                if(sortOption.isDesc()) {
                    orderList.add(builder.desc(root.get(sortOption.getSelector())));
                } else {
                    orderList.add(builder.asc(root.get(sortOption.getSelector())));
                }
            }
        }
        if ((Objects.isNull(sortOptions) || sortOptions.stream().noneMatch(record -> "hostLastImportDate".equals(record.getSelector()))) &&
                checkClassHasField(domain, "hostLastImportDate")) {
            orderList.add(builder.desc(root.get("hostLastImportDate")));
        }
        if (!orderList.isEmpty()) {
            criteria.orderBy(orderList);
        }
        List<T> response = null;
        if (!Objects.isNull(skipRow) && !Objects.isNull(takeRow) ) {
            response = session.createQuery(criteria).setFirstResult(skipRow.intValue()).setMaxResults(takeRow.intValue()).list();
        } else {
            response = session.createQuery(criteria).list();
        }
        return response;
    }

    public <T> Long getPaginatedCountForStgGridDataByBuAndHostMrpType(Class<T> domain, String businessUnit, String hostMrpType, List<String> statuses, String boundType, String moduleCode, List<FilterOptionsDTO> filterOptions)  {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Long> criteria = builder.createQuery(Long.class);
        Root<T> root = criteria.from(domain);
        List<Predicate> predicates = getPredicatesFroStgGridData(domain, builder, root, businessUnit, hostMrpType, statuses, boundType, moduleCode, filterOptions);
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
            if (!checkClassHasField(domain, filterOption.getFieldName())) {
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

    private <T> List<Predicate> getPredicatesFroStgGridData(Class<T> domain, CriteriaBuilder builder, Root root, String businessUnit, String hostMrpType, List<String> statuses, String boundType,String moduleCode, List<FilterOptionsDTO> filterOptions) {
        List<Predicate> predicates = new ArrayList<>();
        String rStatusField = "rStatus";
        if(domain == IntSnTransTmp.class) {
            rStatusField = "RStatus";
        }
        String businessUnitField = "businessUnit";
        if(domain == StgPersonnel.class) {
            businessUnitField = "dfltBusinessUnit";
        }
        if(hostMrpType != null) {
            predicates.add(builder.in(root.get("hostMrpType")).value(hostMrpType));
        }
        if(statuses != null && statuses.size() > 0){
            if(boundType.equalsIgnoreCase("in")) {
                predicates.add(builder.in(root.get(rStatusField)).value(statuses));
            } else if(boundType.equalsIgnoreCase("out")) {
                predicates.add(builder.in(root.get("transtat")).value(statuses));
            }
        } else {
            List<String> excludedStatuses = new ArrayList(){
                {
                    add("E");
                    add("C");
                }
            };
            if(boundType.equalsIgnoreCase("in")) {
                excludedStatuses.add("A");
                predicates.add(root.get(rStatusField).in(excludedStatuses).not());
            } else if(boundType.equalsIgnoreCase("out")) {
                excludedStatuses.add("R");
                predicates.add(root.get("transtat").in(excludedStatuses).not());
            }
        }

        if(moduleCode != null) {
            if (moduleCode.contains(";")) {
                List<String> moduleCodeList = new ArrayList<>();
                moduleCodeList = Arrays.asList(moduleCode.split(";"));
                predicates.add(builder.in(root.get("moduleCode")).value(moduleCodeList));
            } else {
                predicates.add(builder.in(root.get("moduleCode")).value(moduleCode));
            }
        }

        if(!Objects.isNull(filterOptions) && !filterOptions.isEmpty()) {
            applyFilterOptions(domain, builder, predicates, root, filterOptions);
        }

        predicates.add(builder.in(root.get(businessUnitField)).value(businessUnit));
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
}
