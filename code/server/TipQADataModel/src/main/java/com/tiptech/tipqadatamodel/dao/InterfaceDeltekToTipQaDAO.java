// LINT_TAG C3851E24F99F64CBAD6243EE008FC3EB65C669FD14BF424C95691064E51C1504
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
import com.tiptech.tipqadatamodel.util.*;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.*;

import static java.util.Objects.isNull;


/**
 * @author muntasir
 */
@Repository(value = "InterfaceDeltekToTipQaDAO")
@Transactional
public class InterfaceDeltekToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaDAO.class);

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private StgProjectDAO stgProjectDAO;

    private List<String> organizationIds;
    private List<String> operatingUnits;

    @PostConstruct
    public void getDeltekEBSConnection() throws SQLException {

        List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfilesByMrp(MRP_TYPE.ORACLE);

        for (InterfaceProfileToBuDTO interfaceProfile : interfaceProfiles) {
            if (!HostConnectionUtils.generateConnectionFactories(interfaceProfile)) {
                logger.error("Error generating connection factory for " + interfaceProfile.getSchemaName());
            }
        }
    }

    public Boolean isViewPresent(SessionFactory sessionFactoryORA, String viewName) {
        Session session = sessionFactoryORA.openSession();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * FROM user_views ");
        sql.append("WHERE view_name = :viewName ");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("viewName", viewName);
        
        List<Object[]> viewList = query.list();

        Boolean isPresent = true;
        if (viewList.size() == 0) {
            isPresent = false;
        }
        session.close();
        return isPresent;
    }

    public StringBuilder appendLastRun(StringBuilder sql, Date lastRan) {
        if (!isNull(lastRan)) {
            sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");  
        }
        return sql;
    }

    public List<String> getOrganizationIds(SessionFactory sessionFactoryORA, String[] orgCodes) {
        if (!isNull(organizationIds)) {
            return organizationIds;
        }

        Session s;
        SQLQuery q;

        try {
            getDeltekEBSConnection();
        } catch (SQLException e) {
        }
//        if (isNull(sessionFactoryORA)) {
//            s = sessionFactoryORA.getCurrentSession();
//        } else {
        s = sessionFactoryORA.openSession();
//        }

        StringJoiner b = new StringJoiner(" ");

        b.add("SELECT ORGANIZATION_ID FROM INV.MTL_PARAMETERS WHERE ORGANIZATION_CODE IN :orgCodes");
        q = s.createSQLQuery(b.toString());
        q.setParameterList("orgCodes", orgCodes);

        organizationIds = (List<String>) q.list();
        return organizationIds;
    }

    public List<String> getOperatingUnits(SessionFactory sessionFactoryORA, String[] orgCodes) {
        if (!isNull(operatingUnits)) {
            return operatingUnits;
        }

        Session s;
        SQLQuery q;
//        if (isNull(sessionFactoryORA)) {
//            s = sessionFactoryORA.getCurrentSession();
//        } else {
            s = sessionFactoryORA.openSession();
//        }

        StringJoiner b = new StringJoiner(" ");

        b.add("select OPERATING_UNIT from APPS.ORG_ORGANIZATION_DEFINITIONS where ORGANIZATION_CODE in :orgCodes");
        q = s.createSQLQuery(b.toString());
        q.setParameterList("orgCodes", orgCodes);

        operatingUnits = (List<String>) q.list();
        return operatingUnits;
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

    public Boolean processAgentBom(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentItemMaster(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId, String subAgentWorkOrder)      // subAgentWorkOrder is not null if its run from its subagent
            throws Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        boolean isSuccessful = false;

        return isSuccessful;

    }

    public Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentProject(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");

            Date lastRan = null;
            Date hostRecordDate = null;
            Date currentDate = null;

            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PROJECT");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_PROJECT_V ");
            if (!isNull(lastRan)) {
                sql.append("where (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostProjects = query.list();
                    for (Object[] queryResult : hostProjects) {
                        hostRecordDate = (Date) queryResult[0];
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Project record: " + (String) queryResult[3] + "; Task: " + (String) queryResult[7], logs);
                        StgProject stgProject = new StgProject();
                        stgProject.setTransType("A");
                        stgProject.setrStatus("A");
                        stgProject.setBusinessUnit(agentInfo.getBusinessUnit());
//                        stgProject.setHostOrganization(queryResult[1].toString());
                        stgProject.setHostLastImportDate(dateUtils.getDateTime());
                        stgProject.setHostMrpType(agentInfo.getMrpType());
                        stgProject.setHostLastModifiedDate(hostRecordDate);

                        response = stgProjectDAO.saveProject(stgProject, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }

                    }
                } catch (Exception e) {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceOracleToTipQaDAO.processAgentProject Exception: " + e.getMessage(), logs);
                }
                finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }

        }
        catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processAgentProject Exception: " + e.getMessage(), logs);
        }
        finally{
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Project");
        }
        return response;
    }


    public Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentPoLine(AgentInfoDTO agentInfo, long logId)
            throws Exception {

        Boolean response = false;
        return response;
    }

    public Boolean processAgentRouting(AgentInfoDTO agentInfo, long logId)
            throws  Exception {
        Boolean response = false;
        return response;
    }

    public Boolean processAgentRepairOrder(AgentInfoDTO agentInfo, long logId)
            throws Exception {
        Boolean response = false;

        return response;
    }


    public Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId)
            throws Exception{
        Boolean response = false;
        return  response;
    }

}
