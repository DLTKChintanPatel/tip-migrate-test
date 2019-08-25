// LINT_TAG BAE32696FA1DC3DE7527D4804C19E1122FBC4CEAD558FF514194D0BC685FFECB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.*;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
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
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.StringJoiner;

import static java.util.Objects.isNull;


/**
 * @author mob
 */
@Repository(value = "InterfaceTipQaToOracleDAO")
@Transactional
public class InterfaceTipQaToOracleDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceTipQaToOracleDAO.class);

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private GHostVendorCommodityStatusDao gHostVendorCommodityStatusDao;

    @Autowired
    private GSerialAssignDAO serialAssignDAO;
    
    @Autowired
    private ItemDAO itemDAO;

    @PostConstruct
    public void getEBSConnection() throws Exception {
        getEBSConnection(MRP_TYPE.ORACLE);
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        boolean isSuccessful = false;

        List<String> orgIds;
        List<String> opUnits;
        Date currentDate = null;

        QAToOracleOptions agentOptions;

        String aslStatusViewName = "TIPQA_ASL_STATUSES_V";
        String vendorSiteViewName = "TIPQA_VENDOR_SITES_V";

        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL Out Agent", logs);

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            agentOptions = agentInfo.getInterfaceOptions().qaToOracleOptions;
            orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
            opUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));


            if (!isNull(sessionFactoryORA)) {

                Session session = sessionFactoryORA.openSession();
                try {

                    boolean isAslStatusViewPresent = isViewPresent(sessionFactoryORA, aslStatusViewName, agentInfo);
                    boolean isVendorSiteViewPresent = isViewPresent(sessionFactoryORA, vendorSiteViewName, agentInfo);
                    if (!isAslStatusViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "ASL agent Error: " + aslStatusViewName + " not found");
                        return false;
                    }

                    if (!isVendorSiteViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "ASL agent Error: " + vendorSiteViewName + " not found");
                        return false;
                    }

                    List<GHostVendorCommodityStatus> statuses = gHostVendorCommodityStatusDao.getHostVendorCommodityStatuses(agentInfo.getBusinessUnit(), MRP_TYPE.ORACLE);

                    if (statuses.size() == 0) {
                        return true;
                    }

                    for (GHostVendorCommodityStatus status: statuses) {
                        String orgIdForAsl = null;
                        String orgIdKey = null;
                        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "ASL OUT ID: " + status.getGHostVendorCommStatusPk(), logs);
                        if (status.getHostOrganizationAsl() != null && !status.getHostOrganizationAsl().isEmpty() ) {
                            orgIdForAsl = status.getHostOrganizationAsl();
                        }
                        if (status.getHostOrganizationVendor() != null && !status.getHostOrganizationVendor().isEmpty() ) {
                            orgIdKey = status.getHostOrganizationVendor();
                        }
                        StringBuilder aslSql = new StringBuilder();
                        aslSql.append("SELECT STATUS_ID FROM TIPQA_ASL_STATUSES_V ");
                        aslSql.append("WHERE UPPER(STATUS) = UPPER(:supplierStatus) ");

                        SQLQuery aslQuery = session.createSQLQuery(aslSql.toString());
                        aslQuery.setParameter("supplierStatus", status.getSupplierStatus());

                        Object statusId = aslQuery.uniqueResult();

                        if (statusId == null) {
                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "The ASL Status " + status.getSupplierStatus() + " could not be found in Oracle ERP", logs);
                            continue;
                        }

                        StringBuilder siteSql = new StringBuilder();
                        siteSql.append("SELECT VENDOR_ID, VENDOR_SITE_ID FROM TIPQA_VENDOR_SITES_V ");
                        siteSql.append("WHERE ORG_ID = :orgId AND V_NUMBER=:vNumber AND SITE_CODE=:siteCode");

                        SQLQuery siteQuery = session.createSQLQuery(siteSql.toString());
                        siteQuery.setParameter("orgId", status.getHostOrganizationVendor());
                        siteQuery.setParameter("vNumber", status.getSupplierNumber());
                        siteQuery.setParameter("siteCode", status.getSiteCode());

                        Object vendorSite = siteQuery.uniqueResult();

                        if (vendorSite == null) {
                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "The vendor " + status.getSupplierNumber() + " and vendor site " + status.getSiteCode() + " could not be found in Oracle ERP.", logs);
                            continue;
                        }
                    }
                } catch (Exception e) {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "Error in ASL Out Agent: " + e.getMessage(), logs);
                } finally {
                    agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL Out", logs);
                    agentLog.pushAgentLog(logs, true);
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
}
