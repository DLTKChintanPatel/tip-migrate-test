// LINT_TAG 1F0E85DB2A7DE7ECBA38F35F5475BC13B29B26B364BE7662648166CD3B0E2B12
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.QAToOracleOptions;
import com.tiptech.tipqadatamodel.domain.GHostVendorCommodityStatus;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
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

import static java.util.Objects.isNull;
import org.hibernate.Transaction;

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
    private AgentLog agentLog;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private GHostVendorCommodityStatusDao gHostVendorCommodityStatusDao;

    @Autowired
    private GHostVendorPartStatusDAO gHostVendorPartStatusDAO;


    @PostConstruct
    public void getEBSConnection() throws Exception {
        getEBSConnection(MRP_TYPE.ORACLE);
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        boolean isSuccessful = true;



        QAToOracleOptions agentOptions;

        String aslStatusViewName = "TIPQA_ASL_STATUSES_V";
        String vendorSiteViewName = "TIPQA_VENDOR_SITES_V";
        String categoryViewName = "TIPQA_CATEGORIES_V";
        String definationViewName = "TIPQA_ORG_DEFINITIONS_V";
        String itemMasterViewName = "TIPQA_ITEM_MASTER_V";
        List<AgentLogDTO> logs = new ArrayList<>();
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL Out Agent", logs);

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            agentOptions = agentInfo.getInterfaceOptions().qaToOracleOptions;

            if (!isNull(sessionFactoryORA)) {

                Session session = sessionFactoryORA.openSession(); 
                
                try {

                    boolean isAslStatusViewPresent = isViewPresent(sessionFactoryORA, aslStatusViewName, agentInfo);
                    boolean isVendorSiteViewPresent = isViewPresent(sessionFactoryORA, vendorSiteViewName, agentInfo);
                    boolean isCategoryViewPresent = isViewPresent(sessionFactoryORA, categoryViewName, agentInfo);
                    boolean isItemMasterViewPresent = isViewPresent(sessionFactoryORA, itemMasterViewName, agentInfo);
                    boolean isDefinationViewPresent = isViewPresent(sessionFactoryORA, definationViewName, agentInfo);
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

                    if (!isCategoryViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "ASL agent Error: " + categoryViewName + " not found");
                        return false;
                    }

                    if (!isItemMasterViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "ASL agent Error: " + itemMasterViewName + " not found");
                        return false;
                    }

                    if (!isDefinationViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "ASL agent Error: " + definationViewName + " not found");
                        return false;
                    }
                    
                    List<GHostVendorCommodityStatus> statuses = gHostVendorCommodityStatusDao.getHostVendorCommodityStatuses(agentInfo.getBusinessUnit(), MRP_TYPE.ORACLE);

                    if (statuses.size() == 0) {
                        return true;
                    }
                    Transaction tx = session.beginTransaction();
                    tx.setTimeout(1000);                
                    for (GHostVendorCommodityStatus status : statuses) {                      
                        try{
                        Date now = dateUtils.getDateTime();                       
                        try {
                            String orgIdForAsl = null;
                            String orgIdKey = null;
                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "ASL OUT ID: " + status.getGHostVendorCommStatusPk(), logs);
                            if (status.getHostOrganizationAsl() != null && !status.getHostOrganizationAsl().isEmpty()) {
                                orgIdForAsl = status.getHostOrganizationAsl();
                            }
                            if (status.getHostOrganizationVendor() != null && !status.getHostOrganizationVendor().isEmpty()) {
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

                            Object[] vendorSite = (Object[]) siteQuery.uniqueResult();

                            if (vendorSite == null) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "The vendor " + status.getSupplierNumber() + " and vendor site " + status.getSiteCode() + " could not be found in Oracle ERP.", logs);
                                continue;
                            }
                            long vendorSiteId = Long.parseLong(vendorSite[1].toString());
                            long vendorId = Long.parseLong(vendorSite[0].toString());
                            if ( orgIdForAsl == null || "0".equals(orgIdForAsl)) {
                                orgIdForAsl = orgIdKey;
                            }

                            StringBuilder catSql = new StringBuilder();

                            catSql.append(" SELECT CATEGORY_ID FROM TIPQA_CATEGORIES_V WHERE 1=1 ");
                            catSql.append(" AND CATEGORY_SET_NAME = :commCode AND UPPER(CATEGORY) = UPPER(:commRefNum) ");
                            SQLQuery catQuery = session.createSQLQuery(catSql.toString());
                            catQuery.setParameter("commCode",agentOptions.commCode);
                            catQuery.setParameter("commRefNum", status.getCommRefNum());

                            Object categoryIdO = catQuery.uniqueResult();
                            if (categoryIdO == null) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "The Commodity " + status.getCommRefNum() + " could not be found in Oracle ERP.", logs);
                                continue;
                            }
                            long categoryId = Long.parseLong((categoryIdO.toString()));
                            GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());// K no Complicated..
                            long usingOrgId = 0L;
                            boolean hostOrgDefaultInOrgId = isHostOrgDefaultInOrgId(buObject.getHostOrganizationAslDefault(), agentOptions.organizationID);
                            if (buObject.getHostOrganizationAslEnabled().equals("T") && hostOrgDefaultInOrgId) {
                                usingOrgId = -1L;
                            } else if (buObject.getHostOrganizationAslEnabled().equals("T") && !hostOrgDefaultInOrgId) {
                                usingOrgId = Long.parseLong(orgIdForAsl);
                            } else if (!buObject.getHostOrganizationAslEnabled().equals("T")) {
                                usingOrgId = -1L;
                            }
                     
                            if (orgIdForAsl == null || "0".equals(orgIdForAsl)) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "No CATEGORY_ID information available to locate existing ASL records in Oracle ERP.", logs);
                                continue;
                            }
                            if (vendorSite[0] == null || "0".equals(vendorSite[0])) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "No Vendor information available to locate existing ASL records in Oracle ERP.", logs);
                                continue;
                            }
                            if (vendorSite[1] == null || "0".equals(vendorSite[1])) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "No Vendor Site information available to locate existing ASL records in Oracle ERP.", logs);
                                continue;
                            }

                            StringBuilder supplyListSql = new StringBuilder();

                            supplyListSql.append("SELECT ASL_ID FROM PO.PO_APPROVED_SUPPLIER_LIST ");
                            supplyListSql.append("WHERE USING_ORGANIZATION_ID = :usingOrgId ");
                            supplyListSql.append("AND OWNING_ORGANIZATION_ID IN ");
                            supplyListSql.append("(SELECT ORGANIZATION_ID FROM TIPQA_ORG_DEFINITIONS_V where OPERATING_UNIT = ");
                            supplyListSql.append("(SELECT OPERATING_UNIT from TIPQA_ORG_DEFINITIONS_V WHERE ORGANIZATION_ID = :orgIdForAsl)) ");
                            supplyListSql.append("AND CATEGORY_ID = :categoryId ");
                            supplyListSql.append("AND VENDOR_SITE_ID = :vendorSiteId ");
                            supplyListSql.append("AND VENDOR_ID = :vendorId ORDER BY USING_ORGANIZATION_ID ");

                            SQLQuery supplyListQuery = session.createSQLQuery(supplyListSql.toString());
                            supplyListQuery.setParameter("usingOrgId", usingOrgId);
                            supplyListQuery.setParameter("orgIdForAsl", orgIdForAsl);
                            supplyListQuery.setParameter("categoryId", categoryId);
                            supplyListQuery.setParameter("vendorSiteId", vendorSiteId);
                            supplyListQuery.setParameter("vendorId", vendorId);

                            Object aslId = supplyListQuery.uniqueResult();
                            Object newAslId = null;
                            

                            if (aslId == null || "0".equals(aslId.toString())) { ///INSERTING .....
                                StringBuffer insertIntoSql = new StringBuffer();
                                insertIntoSql.append("INSERT INTO PO.PO_APPROVED_SUPPLIER_LIST ");
                                insertIntoSql.append("(ASL_ID,OWNING_ORGANIZATION_ID,USING_ORGANIZATION_ID,VENDOR_BUSINESS_TYPE,CREATION_DATE, ");
                                insertIntoSql.append("CREATED_BY,CATEGORY_ID,VENDOR_ID,VENDOR_SITE_ID,ASL_STATUS_ID,LAST_UPDATE_DATE,LAST_UPDATED_BY, ");
                                insertIntoSql.append("COMMENTS,DISABLE_FLAG ");
                                insertIntoSql.append(" ) ");
                                insertIntoSql.append("VALUES ( ");
                                insertIntoSql.append(":aslId, :owningOrganizationId, :usingOrganizationId, :vendorBusinessType, :creationDate, ");
                                insertIntoSql.append(":createdBy,:categoryId,:vendorId,:vendorSiteId,:aslStatusId,:lastUpdateDate,:lastUpdatedBy, ");
                                insertIntoSql.append(":comments,:disableFlag ");
                                insertIntoSql.append(" )");
                                SQLQuery insertIntoQuery = session.createSQLQuery(insertIntoSql.toString());
                                StringBuffer gettingIdSql = new StringBuffer();
                                gettingIdSql.append("select PO.PO_APPROVED_SUPPLIER_LIST_S.nextval from dual ");
                                SQLQuery gettingIdQuery = session.createSQLQuery(gettingIdSql.toString());
                                newAslId = gettingIdQuery.uniqueResult();
                                insertIntoQuery.setParameter("aslId", Long.parseLong(newAslId.toString()));
                                insertIntoQuery.setParameter("owningOrganizationId", Long.parseLong(orgIdForAsl));
                                insertIntoQuery.setParameter("usingOrganizationId", usingOrgId);
                                insertIntoQuery.setParameter("vendorBusinessType", "DIRECT");
                                insertIntoQuery.setParameter("creationDate", now);
                                insertIntoQuery.setParameter("createdBy", 0L);
                                insertIntoQuery.setParameter("categoryId", categoryId);
                                insertIntoQuery.setParameter("vendorSiteId", vendorSiteId);
                                insertIntoQuery.setParameter("vendorId", vendorId);
                                insertIntoQuery.setParameter("aslStatusId", Long.parseLong(statusId.toString()));
                                insertIntoQuery.setParameter("lastUpdateDate", now);
                                insertIntoQuery.setParameter("lastUpdatedBy", 0L);
                                insertIntoQuery.setParameter("comments", "TIPQA Added");
                                insertIntoQuery.setParameter("disableFlag", status.getTransType() != "D" ? "N" : "Y");
                                
                                           
                                insertIntoQuery.executeUpdate();
                                
                                
                            } else {
                                StringBuffer updateSql = new StringBuffer();
                                updateSql.append("UPDATE PO.PO_APPROVED_SUPPLIER_LIST ");
                                updateSql.append("SET  OWNING_ORGANIZATION_ID =:owningOrganizationId,USING_ORGANIZATION_ID = :usingOrganizationId, ");
                                updateSql.append("VENDOR_BUSINESS_TYPE = :vendorBusinessType, CREATION_DATE =:creationDate, ");
                                updateSql.append("CREATED_BY = :createdBy ,CATEGORY_ID = :categoryId,VENDOR_ID = :vendorId,VENDOR_SITE_ID = :vendorSiteId, ");
                                updateSql.append("ASL_STATUS_ID = :aslStatusId,LAST_UPDATE_DATE = :lastUpdateDate,LAST_UPDATED_BY = :lastUpdatedBy, ");
                                updateSql.append("COMMENTS = :comments,DISABLE_FLAG = :disableFlag ");
                                updateSql.append(" WHERE ASL_ID = :aslId ");
                                SQLQuery updateQuery = session.createSQLQuery(updateSql.toString());

                                newAslId = aslId;
                                updateQuery.setParameter("aslId", Long.parseLong(aslId.toString()));
                                updateQuery.setParameter("owningOrganizationId", Long.parseLong(orgIdForAsl));
                                updateQuery.setParameter("usingOrganizationId", usingOrgId);
                                updateQuery.setParameter("vendorBusinessType", "DIRECT");
                                updateQuery.setParameter("creationDate", now);
                                updateQuery.setParameter("createdBy", 0L);
                                updateQuery.setParameter("categoryId", categoryId);
                                updateQuery.setParameter("vendorSiteId", vendorSiteId);
                                updateQuery.setParameter("vendorId", vendorId);
                                updateQuery.setParameter("aslStatusId", Long.parseLong(statusId.toString()));
                                updateQuery.setParameter("lastUpdateDate", now);
                                updateQuery.setParameter("lastUpdatedBy", 0L);
                                updateQuery.setParameter("comments", "TIPQA Added");
                                updateQuery.setParameter("disableFlag", status.getTransType() != "D" ? "N" : "Y");
                                          
                                updateQuery.executeUpdate();
   
                            }

                            if (aslId == null || "0".equals(aslId.toString())) {
                                StringBuilder attrSql = new StringBuilder();
                                attrSql.append(" INSERT INTO PO.PO_ASL_ATTRIBUTES ");
                                attrSql.append(" (");
                                attrSql.append(" ASL_ID, USING_ORGANIZATION_ID, DOCUMENT_SOURCING_METHOD ");
                                attrSql.append(" ,LAST_UPDATE_DATE,LAST_UPDATED_BY,CREATION_DATE ");
                                attrSql.append(" , CREATED_BY, VENDOR_ID, VENDOR_SITE_ID ");
                                attrSql.append(" ,CATEGORY_ID");
                                attrSql.append(" )");
                                attrSql.append("VALUES (");
                                attrSql.append(" :aslId, :usingOrganizationId, :documentSourcingMethod ");
                                attrSql.append(" ,:lastUpdateDate,:lastUpdatedBy,:creationDate ");
                                attrSql.append(" ,:createdBy, :vendorId,:vendorSiteId ");
                                attrSql.append(" ,:categoryId ");
                                attrSql.append(")");

                                SQLQuery attrQuery = session.createSQLQuery(attrSql.toString());

                                attrQuery.setParameter("aslId", Long.parseLong(newAslId.toString()));
                                attrQuery.setParameter("usingOrganizationId", usingOrgId);
                                attrQuery.setParameter("documentSourcingMethod", "ASL");
                                attrQuery.setParameter("lastUpdateDate", now);
                                attrQuery.setParameter("lastUpdatedBy", 0L);
                                attrQuery.setParameter("creationDate", now);
                                attrQuery.setParameter("createdBy", 0L);
                                attrQuery.setParameter("vendorId", vendorId);
                                attrQuery.setParameter("vendorSiteId", vendorSiteId);
                                attrQuery.setParameter("categoryId", categoryId);
                                           
                                attrQuery.executeUpdate();
                                
                                
                                

                            }
                            status.setErrorMsg("");
                            status.setHostTransDate((Date) now);
                            status.setErrorCode(EnumTypes.AGENT_STAT.SUCCESS.getValue());
                            
                            status.setTranstat("E");
                        } catch (Exception e) {
                            status.setErrorMsg(e.getMessage());
                            status.setHostTransDate((Date) now);
                            status.setErrorCode(EnumTypes.AGENT_STAT.FAILURE.getValue());
                            status.setTranstat("C");
                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "Error in ASL Out Agent: " + e.getMessage(), logs);
                        }
                        gHostVendorCommodityStatusDao.updateHostVendorCommodityStatus(status,tx);
                        } catch(Exception e){
                            isSuccessful = false;
                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "Error in ASL Out Agent: " + e.getMessage(), logs);
                        }
                        
                    }
                    tx.commit();
                    
               

                    List<GHostVendorPartStatus> partStatuses = gHostVendorPartStatusDAO.getHostVendorPartStatuses(agentInfo.getBusinessUnit(), MRP_TYPE.ORACLE);
                    if (partStatuses.size() == 0) {
                        return true;
                    }
                    tx = session.beginTransaction();
                    tx.setTimeout(1000);   
                    for (GHostVendorPartStatus status : partStatuses) {
                        
                        try{
                        Date now = dateUtils.getDateTime();
                        try {
                            String orgIdForAsl = null;
                            String orgIdKey = null;
                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "ASL OUT ID: " + status.getGHostVendorPartStatusPk(), logs);
                            if (status.getHostOrganizationAsl() != null && !status.getHostOrganizationAsl().isEmpty()) {
                                orgIdForAsl = status.getHostOrganizationAsl();
                            }
                            if (status.getHostOrganizationPart() != null && !status.getHostOrganizationPart().isEmpty()) {
                                orgIdKey = status.getHostOrganizationPart();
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
                            siteSql.append("WHERE ORG_ID = :orgId AND V_NUMBER=:vNumber AND SITE_CODE=:siteCode ");

                            SQLQuery siteQuery = session.createSQLQuery(siteSql.toString());
                            siteQuery.setParameter("orgId", status.getHostOrganizationVendor());
                            siteQuery.setParameter("vNumber", status.getSupplierNumber());
                            siteQuery.setParameter("siteCode", status.getSiteCode());

                            Object[] vendorSite = (Object[]) siteQuery.uniqueResult();

                            if (vendorSite == null) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "The vendor " + status.getSupplierNumber() + " and vendor site " + status.getSiteCode() + " could not be found in Oracle ERP.", logs);
                                continue;
                            }
                            long vendorSiteId = Long.parseLong(vendorSite[1].toString());
                            long vendorId = Long.parseLong(vendorSite[0].toString());

                            if (orgIdForAsl == null || "0".equals(orgIdForAsl)) {
                                orgIdForAsl = orgIdKey;
                            }

                            StringBuilder itemSql = new StringBuilder();
                            itemSql.append("SELECT ITEM_ID FROM TIPQA_ITEM_MASTER_V WHERE 1=1 ");
                            itemSql.append("and ORGANIZATION_ID = :orgIdKey AND UPPER(PART_NUMBER) = UPPER(:partNumber) ");
                            SQLQuery itemQuery = session.createSQLQuery(itemSql.toString());
                            itemQuery.setParameter("orgIdKey", orgIdKey);
                            itemQuery.setParameter("commRefNum", status.getPartNumber());

                            Object itemIdO = itemQuery.uniqueResult();
                            if (itemIdO == null) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "The Commodity " + status.getPartNumber() + " could not be found in Oracle ERP. For Organization ID " + orgIdKey, logs);
                                continue;
                            }
                            long itemId = Long.parseLong(itemIdO.toString());
                            GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
                            long usingOrgId = 0L;
                            boolean hostOrgDefaultInOrgId = isHostOrgDefaultInOrgId(buObject.getHostOrganizationAslDefault(), agentOptions.organizationID);
                            if (buObject.getHostOrganizationAslEnabled().equals("T") && hostOrgDefaultInOrgId) {
                                usingOrgId = -1L;
                            } else if (buObject.getHostOrganizationAslEnabled().equals("T") && !hostOrgDefaultInOrgId) {
                                usingOrgId = Long.parseLong(orgIdForAsl);
                            } else if (!buObject.getHostOrganizationAslEnabled().equals("T")) {
                                usingOrgId = -1L;
                            }
                           
                            if (orgIdForAsl == null || "0".equals(orgIdForAsl) ) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "No CATEGORY_ID information available to locate existing ASL records in Oracle ERP.", logs);
                                continue;
                            }
                            if (vendorSite[0] == null || "0".equals(vendorSite[0]) ) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "No Vendor information available to locate existing ASL records in Oracle ERP.", logs);
                                continue;
                            }
                            if (vendorSite[1] == null || "0".equals(vendorSite[1])) {
                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "No Vendor Site information available to locate existing ASL records in Oracle ERP.", logs);
                                continue;
                            }

                            StringBuilder supplyListSql = new StringBuilder();

                            supplyListSql.append("SELECT ASL_ID FROM PO.PO_APPROVED_SUPPLIER_LIST ");
                            supplyListSql.append("WHERE USING_ORGANIZATION_ID = :usingOrgId ");
                            supplyListSql.append("AND OWNING_ORGANIZATION_ID IN ");
                            supplyListSql.append("(SELECT ORGANIZATION_ID FROM TIPQA_ORG_DEFINITIONS_V where OPERATING_UNIT = ");
                            supplyListSql.append("(SELECT OPERATING_UNIT from TIPQA_ORG_DEFINITIONS_V WHERE ORGANIZATION_ID = :orgIdForAsl)) ");
                            supplyListSql.append("AND ITEM_ID = :itemId ");
                            supplyListSql.append("AND VENDOR_SITE_ID = :vendorSiteId ");
                            supplyListSql.append("AND VENDOR_ID = :vendorId ORDER BY USING_ORGANIZATION_ID ");

                            SQLQuery supplyListQuery = session.createSQLQuery(supplyListSql.toString());
                            supplyListQuery.setParameter("usingOrgId", usingOrgId);
                            supplyListQuery.setParameter("orgIdForAsl", orgIdForAsl);
                            supplyListQuery.setParameter("itemId", itemId);
                            supplyListQuery.setParameter("vendorSiteId", vendorSiteId);
                            supplyListQuery.setParameter("vendorId", vendorId);

                            Object aslId = supplyListQuery.uniqueResult();
                            Object newAslId = null;
                            

                            if (aslId == null || "0".equals(aslId.toString())) { 
                                StringBuffer insertIntoSql = new StringBuffer();
                                insertIntoSql.append("INSERT INTO PO.PO_APPROVED_SUPPLIER_LIST ");
                                insertIntoSql.append("(ASL_ID,OWNING_ORGANIZATION_ID,USING_ORGANIZATION_ID,VENDOR_BUSINESS_TYPE,CREATION_DATE, ");
                                insertIntoSql.append("CREATED_BY,ITEM_ID,VENDOR_ID,VENDOR_SITE_ID,ASL_STATUS_ID,LAST_UPDATE_DATE,LAST_UPDATED_BY, ");
                                insertIntoSql.append("COMMENTS,DISABLE_FLAG ");
                                insertIntoSql.append(" ) ");
                                insertIntoSql.append("VALUES ( ");
                                insertIntoSql.append(":aslId, :owningOrganizationId, :usingOrganizationId, :vendorBusinessType, :creationDate, ");
                                insertIntoSql.append(":createdBy,:itemId,:vendorId,:vendorSiteId,:aslStatusId,:lastUpdateDate,:lastUpdatedBy, ");
                                insertIntoSql.append(":comments,:disableFlag ");
                                insertIntoSql.append(" ) ");
                                SQLQuery insertIntoQuery = session.createSQLQuery(insertIntoSql.toString());
                                StringBuffer gettingIdSql = new StringBuffer();
                                gettingIdSql.append("select PO.PO_APPROVED_SUPPLIER_LIST_S.nextval from dual; ");
                                SQLQuery gettingIdQuery = session.createSQLQuery(gettingIdSql.toString());
                                newAslId = gettingIdQuery.uniqueResult();
                                insertIntoQuery.setParameter("aslId", Long.parseLong(newAslId.toString()));
                                insertIntoQuery.setParameter("owningOrganizationId", Long.parseLong(orgIdForAsl));
                                insertIntoQuery.setParameter("usingOrganizationId", usingOrgId);
                                insertIntoQuery.setParameter("vendorBusinessType", "DIRECT");
                                insertIntoQuery.setParameter("creationDate", now);
                                insertIntoQuery.setParameter("createdBy", 0L);
                                insertIntoQuery.setParameter("itemId", itemId);
                                insertIntoQuery.setParameter("vendorSiteId", vendorSiteId);
                                insertIntoQuery.setParameter("vendorId", vendorId);
                                insertIntoQuery.setParameter("aslStatusId", Long.parseLong(statusId.toString()));
                                insertIntoQuery.setParameter("lastUpdateDate", now);
                                insertIntoQuery.setParameter("lastUpdatedBy", 0L);
                                insertIntoQuery.setParameter("comments", "TIPQA Added");
                                insertIntoQuery.setParameter("disableFlag", status.getTransType() != "D" ? "N" : "Y");
                  
                                insertIntoQuery.executeUpdate();
                            } else {
                                StringBuffer updateSql = new StringBuffer();
                                updateSql.append("UPDATE PO.PO_APPROVED_SUPPLIER_LIST ");
                                updateSql.append("SET OWNING_ORGANIZATION_ID =:owningOrganizationId,USING_ORGANIZATION_ID = :usingOrganizationId, ");
                                updateSql.append("VENDOR_BUSINESS_TYPE = :vendorBusinessType, CREATION_DATE =:creationDate, ");
                                updateSql.append("CREATED_BY = :createdBy ,ITEM_ID = :itemId,VENDOR_ID = :vendorId,VENDOR_SITE_ID = :vendorSiteId, ");
                                updateSql.append("ASL_STATUS_ID = :aslStatusId,LAST_UPDATE_DATE = :lastUpdateDate,LAST_UPDATED_BY = :lastUpdatedBy,");
                                updateSql.append("COMMENTS = :comments,DISABLE_FLAG = :disableFlag ");
                                updateSql.append(" WHERE ASL_ID = :aslId");
                                SQLQuery updateQuery = session.createSQLQuery(updateSql.toString());

                                newAslId = aslId;
                                updateQuery.setParameter("aslId", Long.parseLong(aslId.toString()));
                                updateQuery.setParameter("owningOrganizationId", Long.parseLong(orgIdForAsl));
                                updateQuery.setParameter("usingOrganizationId", usingOrgId);
                                updateQuery.setParameter("vendorBusinessType", "DIRECT");
                                updateQuery.setParameter("creationDate", now);
                                updateQuery.setParameter("createdBy", 0L);
                                updateQuery.setParameter("itemId", itemId);
                                updateQuery.setParameter("vendorSiteId", vendorSiteId);
                                updateQuery.setParameter("vendorId", vendorId);
                                updateQuery.setParameter("aslStatusId", Long.parseLong(statusId.toString()));
                                updateQuery.setParameter("lastUpdateDate", now);
                                updateQuery.setParameter("lastUpdatedBy", 0L);
                                updateQuery.setParameter("comments", "TIPQA Added");
                                updateQuery.setParameter("disableFlag", status.getTransType() != "D" ? "N" : "Y");
                                
                                updateQuery.executeUpdate();
                                                          
                            }

                            if (aslId == null || aslId.toString().equals("0")) {
                                StringBuilder attrSql = new StringBuilder();
                                attrSql.append(" INSERT INTO PO.PO_ASL_ATTRIBUTES ");
                                attrSql.append(" (");
                                attrSql.append(" ASL_ID, USING_ORGANIZATION_ID, DOCUMENT_SOURCING_METHOD ");
                                attrSql.append(" ,LAST_UPDATE_DATE,LAST_UPDATED_BY,CREATION_DATE ");
                                attrSql.append(" , CREATED_BY, VENDOR_ID, VENDOR_SITE_ID ");
                                attrSql.append(" ,ITEM_ID");
                                attrSql.append(" )");
                                attrSql.append("VALUES (");
                                attrSql.append(" :aslId, :usingOrganizationId, :documentSourcingMethod ");
                                attrSql.append(" ,:lastUpdateDate,:lastUpdatedBy,:creationDate ");
                                attrSql.append(" ,:createdBy, :vendorId,:vendorSiteId ");
                                attrSql.append(" ,:itemId ");
                                attrSql.append(")");

                                SQLQuery attrQuery = session.createSQLQuery(attrSql.toString());

                                attrQuery.setParameter("aslId", Long.parseLong(newAslId.toString()));
                                attrQuery.setParameter("usingOrganizationId", usingOrgId);
                                attrQuery.setParameter("documentSourcingMethod", "ASL");
                                attrQuery.setParameter("lastUpdateDate", now);
                                attrQuery.setParameter("lastUpdatedBy", 0L);
                                attrQuery.setParameter("creationDate", now);
                                attrQuery.setParameter("createdBy", 0L);
                                attrQuery.setParameter("vendorId", vendorId);
                                attrQuery.setParameter("vendorSiteId", vendorSiteId);
                                attrQuery.setParameter("itemId", itemId);
                                
                                attrQuery.executeUpdate();
                                 
                                
                            }
                            status.setErrorMsg("");
                            status.setHostTransDate((Date) now);                           
                            status.setErrorCode(EnumTypes.AGENT_STAT.SUCCESS.getValue());
                            status.setTranstat("E");

                        } catch (Exception e) {
                            status.setErrorMsg(e.getMessage());
                            status.setHostTransDate((Date) now);
                            status.setErrorCode(EnumTypes.AGENT_STAT.FAILURE.getValue());
                            status.setTranstat("C");
                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "Error in ASL Out Agent: " + e.getMessage(), logs);
                        }
                        gHostVendorPartStatusDAO.updateHostVendorPartStatus(status,tx);
                        } catch (Exception e){
                            isSuccessful = false;
                            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "Error in ASL Out Agent: " + e.getMessage(), logs);
                        }
                    }
                    tx.commit();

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
            isSuccessful = false;
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Error in ASL Agent: " + ex.getMessage(), logs);
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL Agent", logs);
            agentLog.pushAgentLog(logs, true);
        }
        return isSuccessful;
    }

    boolean isHostOrgDefaultInOrgId(String searching, String whereToSearch) {
        String[] whereToSearchList = whereToSearch.split((";"));
        for (String current : whereToSearchList) {
            if (current == searching) {
                return true;
            }
        }
        return false;
    }
}
