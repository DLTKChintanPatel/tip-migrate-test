// LINT_TAG 22693E0C38A3C7C47C6601CC827CFC2886317B03BBE97A5064F4C429DCC84DFB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.OracleToQAOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_ORACLE_VERSION;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import static com.tiptech.tipqadatamodel.util.HostConnectionUtils.sessionFactoryORA;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "InterfaceOracleToTipQaDAO")
@Transactional
public class InterfaceOracleToTipQaDAO {
    
    final static Logger logger = LogManager.getLogger(InterfaceOracleToTipQaDAO.class);

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;
    
    @Autowired
    private AgentLog agentLog;

    @PostConstruct
    public void getOracleEBSConnection() throws SQLException {
        
        /** @TODO: Remove hard coded inputs. Need to get the business unit before fetching InterfaceProfile and generating ConnectionFactory */
        //GBusinessUnit bu = businessUnitDAO.getGBusinessUnit(businessUnit?);

        /** @TODO uncomment to activate host connections */
       
        GInterfaceProfile profile = interfaceDAO.getInterfaceProfileByMrp("PRD", MRP_TYPE.ORACLE, MRP_ORACLE_VERSION.R12);
        if (!Objects.isNull(profile)
            && !HostConnectionUtils.generateConnectionFactory(profile.getDbConnUrl(), profile.getSchemaName(), profile.getSchemaPassword())) {
                logger.error("Error generating connection factory for " + profile.getSchemaName());
        }
        
        //hostConnectionUtils.HostConnectionUtils("jdbc:oracle:thin:@erpr12:1521:vis", "TIPQA710", "TipqaAdmin1");
    }
    
    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactory();
    }
        
    public Boolean processAgentCommodity(String businessUnit, AgentInfoDTO agentInfo, long logId)
            throws SQLException, IOException, Exception {
        Boolean response = false;

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            if (agentOptions.commCode.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Commodity filter 'Commodity Category Set' is empty");
                return false;
            }

            Date lastRan = null;
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(businessUnit, "COMMODITY");
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            sql.append("select * from TIPQA_CATEGORIES_V ");
            sql.append("where upper(CATEGORY_SET_NAME) = :categorySetName ");
            if (!Objects.isNull(lastRan)) {
                sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            if (!Objects.isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
                Session session = sessionFactoryORA.openSession();
                try {
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    query.setParameter("categorySetName", agentOptions.commCode);  //"PURCHASING"
                    if (!Objects.isNull(lastRan)) {
                        query.setParameter("lastRan", lastRan);
                    }
                    else {
                        lastRan = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
                    }

                    currentDate = lastRan;

                    List<Object[]> hostCommodities = query.list();
                    for (Object[] queryResult : hostCommodities) {
                        String commRefNum = (String)queryResult[3];
                        hostRecordDate = (Date)queryResult[0];
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Commodity record: " + commRefNum);

                        //hostRecordDateSets = (Date)queryResult[2];
                        StgCommCode stgCommodity = new StgCommCode();
                        stgCommodity.setTransType("A");
                        stgCommodity.setrStatus("A");
                        stgCommodity.setCommRefNum(commRefNum);
                        stgCommodity.setBusinessUnit(businessUnit);
                        stgCommodity.setHostLastImportDate(dateUtils.getDateTime());
                        stgCommodity.setHostMrpType(agentInfo.getMrpType());

                        stgCommodity.setHostLastModifiedDate(hostRecordDate);  //or hostRecordDateSets
                        stgCommodity.setCommDesc((String)queryResult[4]);
                        stgCommodity.setHostOrganization((String)queryResult[8]);

                        //long intSn = intCommCodeDAO.getNextId(businessUnit);
                        //stgCommodity.setIntCommodityCodeSn(intSn);

                        response = stgCommCodeDAO.saveCommodityCode(stgCommodity, true, logId, agentInfo);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                        //if (hostRecordDateSets.after(currentDate)) {
                        //    currentDate = hostRecordDateSets;
                        //}
                    }
                }
                finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
                    session.close();
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Commodity");
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "InterfaceOracleToTipQaDAO.processAgentCommodity Exception: " + e.getMessage());
        }
        return response;
    }
    
}
