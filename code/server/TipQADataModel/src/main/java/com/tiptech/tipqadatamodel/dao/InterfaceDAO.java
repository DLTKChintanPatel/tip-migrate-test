// LINT_TAG 330EFCB0C30980FC813066D8D95F363688CD2CA54C66FCA676C8FB13C1F41857
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAgentLogDetail;
import com.tiptech.tipqadatamodel.domain.GAgentLogHeader;
import com.tiptech.tipqadatamodel.domain.GAgentServers;
import com.tiptech.tipqadatamodel.domain.GHostInfo;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.apache.commons.lang.StringUtils;
//import javax.persistence.criteria.CriteriaBuilder;
//import javax.persistence.criteria.CriteriaQuery;
//import javax.persistence.criteria.Predicate;
//import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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

    public GInterfaceProfile getInterfaceProfileByMrp(String businessUnit, EnumTypes.MRP_TYPE mrpType, EnumTypes.MRP_ORACLE_VERSION mrpVersion) {
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select B.BUSINESS_UNIT, P.* ");
		sql.append("from G_INTERFACE_PROFILE P, G_INTERFACE_PROFILE_BU B ");
		sql.append("where P.PROFILE_NAME = B.PROFILE_NAME ");
		sql.append("  and B.BUSINESS_UNIT = :businessUnit");
		sql.append("  and P.MRP_TYPE = :mrpType");
		sql.append("  and P.MRP_VERSION = :mrpVersion");
		
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("mrpType", mrpType.getValue());
        query.setParameter("mrpVersion", mrpVersion.getValue());
        Object queryResult = query.uniqueResult();
        InterfaceProfileToBuDTO response = null;
        if (!Objects.isNull(queryResult)) {
            response = new InterfaceProfileToBuDTO((Object[]) queryResult);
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
                .setProjection(Projections.distinct(Projections.property("mrpType")));
        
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
            response.add(dto);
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
            response.add(dto);
        }    

        return response == null || response.isEmpty() ? null : response.get(0);
    }
    
    public AgentInfoDTO getAgentInfo(String businessUnit, String serviceType, String interfaceAgent) throws SQLException, IOException {
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select * ");
		sql.append("from G_AGENT_STATUS_V ");
		sql.append("where BUSINESS_UNIT = :businessUnit ");
		sql.append("  and SERVICE_TYPE = :serviceType ");
		sql.append("  and AGENT_TYPE = :agentType ");
		sql.append("order by INTERFACE_TYPE");
		
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);
        query.setParameter("agentType", interfaceAgent);

        AgentInfoDTO response = null;
        Object queryResult = query.uniqueResult();
        if (!Objects.isNull(queryResult)) {
            response = new AgentInfoDTO((Object[])queryResult);
        }

        return response;
    }
    
    public List<AgentLogDTO> getAgentLog(String businessUnit, String serviceType, String processType, String agentType) throws SQLException, IOException {
        List<AgentLogDTO> response = new ArrayList();
        
        StringBuilder sql = new StringBuilder(1024);
		sql.append("select H.*, D.LOG_DATE, D.LOG_LEVEL, D.LOG_TRACE ");
		sql.append("from G_AGENT_LOG_HEADER H, G_AGENT_LOG_DETAIL D ");
		sql.append("where H.LOG_ID = D.LOG_ID");
		sql.append("  and BUSINESS_UNIT = :businessUnit ");
		sql.append("  and SERVICE_TYPE = :serviceType ");
		sql.append("  and PROCESS_TYPE = :processType ");
		sql.append("  and AGENT_TYPE = :agentType ");
		sql.append("order by H.LOG_ID, D.LOG_DATE ");
		
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serviceType", serviceType);
        query.setParameter("processType", processType);
        query.setParameter("agentType", agentType);

        List<Object[]> agentLogs = query.list();
        for (Object[] queryResult : agentLogs) {
            AgentLogDTO dto = new AgentLogDTO(queryResult);
            response.add(dto);
        }    

        return response;
    }
    
    public long pushAgentLog(AgentLogDTO agentLogDTO, boolean insertOnlyDetail) throws SQLException {
        long response = 0L; 
        if (!Objects.isNull(agentLogDTO)) {
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            try {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (insertOnlyDetail) {
                    response = agentLogDTO.getLogId();
                }
                else{
                    GAgentLogHeader logHeader = new GAgentLogHeader();
                    BeanUtils.copyProperties(agentLogDTO, logHeader);
                    session.save(logHeader);
                    response = logHeader.getLogId();
                }

                if (response > 0L) {
                    GAgentLogDetail logDetail = new GAgentLogDetail();
                    BeanUtils.copyProperties(agentLogDTO, logDetail);
                    logDetail.setLogLevel(agentLogDTO.getLogLevel());
                    logDetail.setLogId(response);
                    logDetail.setLogDate(dateUtils.getCurrentSQLDate());
                    session.save(logDetail);
                    tx.commit();
                }    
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
        return response;
    }
    
    public void setAgentHostTableDate(GHostTableDates hostDateObj, Date currentDate, Date lastRan) throws SQLException {
        
        if (!Objects.isNull(currentDate) && currentDate.after(lastRan)) {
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

}
