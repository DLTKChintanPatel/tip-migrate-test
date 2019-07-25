// LINT_TAG 9EBC67A30B2735EFC0A3565876E19B5BBB4CD4FE0557B7E5CE90721437B9E7D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.ArrayList;
import java.util.StringJoiner;

import static java.util.Objects.isNull;


/**
 * @author muntasir
 */
@Repository(value = "InterfaceDeltekToTipQaDAO")
@Transactional
public class InterfaceDeltekToTipQaDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaDAO.class);

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private StgProjectDAO stgProjectDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private StgAslDAO stgAslDAO;


    private String DEFAULT_LAST_RUN = "1970-01-01 00:00:00";

    private SimpleDateFormat lastRunDateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");

    @PostConstruct
    public void getEBSConnection() throws Exception {
        super.getEBSConnection(MRP_TYPE.DELTEK);
    }

    public Boolean isViewPresent(SessionFactory sessionFactoryDeltek, String viewName) {
        Session session = sessionFactoryDeltek.openSession();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * ");
        sql.append(" FROM sys.views ");
        //todo add schema name for sql also
        sql.append(" WHERE object_id=OBJECT_ID(:viewName) ");

        //todo add support for oracle view check
        /*sql.append(" FROM user_views ");
        sql.append(" WHERE view_name = :viewName ");*/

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
        List<AgentLogDTO> logs = new ArrayList<>();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "COMMODITY");
            lastRan = hostDateObj.getDateModified();

            String viewName = "TIPQA_COMM_CODE_V";

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * FROM ");
            sql.append(viewName);
            if (!isNull(lastRan)) {
                sql.append(" WHERE (LAST_UPDATE_DATE > :lastRan)");
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {

                    Boolean isMainViewPresent = isViewPresent(sessionFactoryDeltek, viewName);

                    if (!isMainViewPresent) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Commodity View: " + viewName + " is missing", logs);
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!isNull(lastRan)) {
                        String lastRanString =  lastRunDateFormat.format(lastRan);
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }

                    currentDate = lastRan;

                    List<Object[]> hostCommodities = query.list();
                    for (Object[] queryResult : hostCommodities) {

                        String commRefNum = (String) queryResult[0];
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Commodity record: " + commRefNum, logs);


                        StgCommCode stgCommodity = new StgCommCode();
                        stgCommodity.setCommDesc((String) queryResult[1]);
                        stgCommodity.setHostOrganization((String) queryResult[2]);
                        hostRecordDate = (Date) queryResult[3];
                        stgCommodity.setTransType("A");
                        stgCommodity.setrStatus("A");
                        stgCommodity.setCommRefNum(commRefNum);
                        stgCommodity.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgCommodity.setHostLastImportDate(dateUtils.getDateTime());
                        stgCommodity.setHostMrpType(agentInfo.getMrpType());

                        stgCommodity.setHostLastModifiedDate(hostRecordDate);


                        response = stgCommCodeDAO.saveCommodityCode(stgCommodity, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }

        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentCommodity Exception: " + e.getMessage(), logs);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");
        }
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

        Date lastRan;
        Date hostRecordDate;
        Date currentDate = null;

        DeltekToQAOptions agentOptions;
        GHostTableDates hostDate;

        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL Agent", logs);

            String viewName = "TIPQA_APPROVED_SUPPLIER_LIST_V";
            StringJoiner b = new StringJoiner(" ");
            b.add("SELECT [SUPPLIER_NUMBER], [PART_NUMBER], [SUPPLIER_STATUS], [SITE_CODE], [TIME_STAMP], [HOST_ORGANIZATION]")
                    .add("FROM ")
                    .add(viewName)
                    .add("WHERE 1=1");

            agentOptions = agentInfo.getInterfaceOptions().deltekToQAOptions;
            String organizationID = agentOptions.companyID;
            String[] organizationFilter = organizationID.split(";");

            if (agentOptions.companyID != null && !agentOptions.companyID.isEmpty()) {
                b.add("AND HOST_ORGANIZATION IN :hostOrganizationFilter");
            }

            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ASL");
            lastRan = hostDate.getDateModified();
            if (!isNull(lastRan)) {
                b.add("AND (TIME_STAMP > :lastRan)");
            }

            SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryDel)) {

                Session session = sessionFactoryDel.openSession();
                try {
                    Boolean isMainViewPresent = isViewPresent(sessionFactoryDel, viewName);

                    if (!isMainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL View: " + viewName + " is missing");
                        session.close();
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(b.toString());

                    if (agentOptions.companyID != null && !agentOptions.companyID.isEmpty()) {
                        query.setParameterList("hostOrganizationFilter", organizationFilter);
                    }

                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }

                    currentDate = lastRan;

                    List<Object[]> hostASLs = query.list();

                    try {
                        if (hostASLs.size() < 1) {
                            session.close();
                            return true;
                        }
                        for (Object[] queryResult : hostASLs) {

                            hostRecordDate = DateUtils.getDateFromISOString(String.valueOf(queryResult[4]));

                            StgAsl asl = new StgAsl();
                            asl.setSupplierNumber(StringHelper.getStringValueFromQueryResult(queryResult[0]));
                            asl.setPartNumber(StringHelper.getStringValueFromQueryResult(queryResult[1]));
                            asl.setStatus((StringHelper.getStringValueFromQueryResult(queryResult[2])));
                            asl.setSiteCode(StringHelper.setNotApplicableForNullString(StringHelper.getStringValueFromQueryResult(queryResult[3])));
                            asl.setHostOrganization(StringHelper.getStringValueFromQueryResult(queryResult[5]));
                            asl.setBusinessUnit(agentInfo.getBusinessUnit());
                            asl.setHostImportedAt(new Date());
                            asl.setHostMrpType(agentInfo.getMrpType());
                            asl.setrStatus("A");
                            asl.setTransactionType("A");

                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, String.format("ASL Record: (%s, %s, %s, %s)",
                                    asl.getSiteCode(),
                                    asl.getCommodityCode(),
                                    asl.getPartNumber(),
                                    asl.getSupplierNumber()
                            ), logs);

                            isSuccessful = stgAslDAO.saveASL(asl, true, logId, agentInfo, logs);

                            if (isSuccessful && hostRecordDate.after(currentDate)) {
                                currentDate = hostRecordDate;
                            }
                        }
                    } catch (Exception e) {
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                "Error in ASL Agent: " + e.getMessage(), logs);
                    }
                } catch (Exception e) {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "Error in ASL Agent: " + e.getMessage(), logs);
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan);
                    session.close();
                }
            }
        } catch (Exception ex) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Error in ASL Agent: " + ex.getMessage(), logs);
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL Agent", logs);
            agentLog.pushAgentLog(logs, true);
        }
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

            SessionFactory sessionFactoryDeltek = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            String mainViewName = "TIPQA_PROJECT_V";
            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from ");
            sql.append(mainViewName);
            if (!isNull(lastRan)) {
                sql.append(" where (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            if (!isNull(sessionFactoryDeltek)) {
                Session session = sessionFactoryDeltek.openSession();
                try {
                    boolean mainViewExists = isViewPresent(sessionFactoryDeltek, mainViewName);
                    if (!mainViewExists) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Project View:" + mainViewName + " is missing");
                        session.close();
                        return false;
                    }
                    String lastRanString =  lastRunDateFormat.format(lastRan);
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    if (!isNull(lastRan)) {
                        query.setParameter("lastRan", lastRanString);
                    } else {
                        lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
                    }

                    currentDate = lastRan;

                    List<Object[]> hostProjects = query.list();
                    for (Object[] queryResult : hostProjects) {
                        hostRecordDate = (Date) queryResult[0];
                        String project = (String) queryResult[3];
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Project record: " + project, logs);
                        StgProject stgProject = new StgProject();
                        stgProject.setTransType("A");
                        stgProject.setrStatus("A");
                        stgProject.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgProject.setHostOrganization(queryResult[7].toString());
                        stgProject.setHostLastImportDate(dateUtils.getDateTime());
                        stgProject.setHostMrpType(agentInfo.getMrpType());
                        stgProject.setHostLastModifiedDate(hostRecordDate);

                        stgProject.setProject(project);
                        stgProject.setContract((String) queryResult[4]);
                        stgProject.setPriorityRating((String) queryResult[5]);
                        stgProject.setProjectDesc((String) queryResult[8]);

                        stgProject.setUseProjMrbAppr("F");

                        response = stgProjectDAO.saveProject(stgProject, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }

                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
        }
        catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceDeltekToTipQaDAO.processAgentProject Exception: " + e.getMessage(), logs);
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
