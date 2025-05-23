// LINT_TAG B5D61538A5261D8914C7B54E100C965090D10BB2A3B1CE0598EDC7AF1CA13995
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDeliver;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GHostVendorCommodityStatus;
import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.QAToOracleOptions;
import com.tiptech.tipqadatamodel.domain.RiPoDistributions;
import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.domain.StgBase;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentNotificationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.exception.JDBCConnectionException;
import org.hibernate.internal.SessionImpl;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import java.math.BigDecimal;
import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static org.springframework.beans.BeanUtils.copyProperties;

/**
 * @author mob
 */
@Repository(value = "InterfaceTipQaToOracleDAO")
@Transactional
public class InterfaceTipQaToOracleDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceTipQaToOracleDAO.class);

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private GHostTransDAO gHostTransDAO;

    @Autowired
    private GHostTransDispDAO gHostTransDispDAO;

    @Autowired
    private GHostTransDeliverDAO gHostTransDeliverDAO;

    @Autowired
    private GWorkOrderDAO gWorkOrderDAO;

    @Autowired
    private SrReceiverDAO srReceiverDAO;

    @Autowired
    RiPoDistributionsDAO riPoDistributionsDAO;

    private Map<String, Long> groupIdByReceiverNumMap;

    @PostConstruct
    public void getEBSConnection() throws Exception {
        getEBSConnection(MRP_TYPE.ORACLE);
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }


    long insertIntoTransactionsInterface(Session session, Session sessionOra,GHostTrans gHostTrans,GHostTransDisp gHostTransDisp,Transaction tx, AgentInfoDTO agentInfo) throws Exception {

        long success = -1;


        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        Date currentDateInInterfaceTimeZone = dateUtils.convertTimeZone(dateUtils.getCurrentUTCDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
        java.sql.Timestamp now = new java.sql.Timestamp(currentDateInInterfaceTimeZone.getTime());
        Long transactionOwner = getTransactionOwner(agentInfo);
        StringBuilder sql = new StringBuilder();
        sql.append("BEGIN ");
        sql.append(" INSERT INTO APPS.MTL_TRANSACTIONS_INTERFACE");
        sql.append(" (");
        sql.append(" TRANSACTION_INTERFACE_ID,SOURCE_CODE,SOURCE_HEADER_ID,SOURCE_LINE_ID,PROCESS_FLAG,");
        sql.append(" TRANSACTION_MODE,LAST_UPDATED_BY,LAST_UPDATE_DATE,CREATION_DATE,");
        sql.append(" CREATED_BY,LAST_UPDATE_LOGIN,TRANSACTION_DATE,");
        sql.append(" ORGANIZATION_ID,TRANSACTION_QUANTITY,TRANSACTION_UOM,");
        sql.append(" TRANSACTION_TYPE_ID,ITEM_SEGMENT1,TRANSACTION_SOURCE_NAME,SUBINVENTORY_CODE,OPERATION_SEQ_NUM,PROJECT_ID,TASK_ID,LOCATOR_ID,");
        sql.append(" REVISION");
        sql.append(" )");
        sql.append(" VALUES (");
        sql.append(" APPS.MTL_MATERIAL_TRANSACTIONS_S.NEXTVAL,:sourceCode,:sourceHeaderId,:sourceLineId,:processFlag,");
        sql.append(" :transactionMode,:lastUpdatedBy,:lastUpdateDate,:creationDate,");
        sql.append(" :createdBy,:lastUpdateLogin,:transactionDate,");
        sql.append(" :organizationId,:transactionQuantity,:transactionUom,");
        sql.append(" :transactionTypeId,:itemSegment1,:transactionSourceName,:subinventoryCode,:operationSeqNum,:projectId,:taskId,:locatorId,");
        sql.append(" :revision");
        sql.append(" )");
        sql.append(" RETURNING TRANSACTION_INTERFACE_ID into :transactionInterfaceId ;");
        sql.append(" END;");

        // Track connection and statement for proper resource cleanup
        SessionImpl sessionImpl = (SessionImpl) sessionOra;
        Connection conn = null;
        CallableStatement query = null;
        try {
            // Get connection from Hibernate's connection provider
            conn = sessionImpl.getJdbcConnectionAccess().obtainConnection();
            query = conn.prepareCall(sql.toString());
            query.setString("sourceCode","TIPQA");
            query.setLong("sourceHeaderId",1L);
            query.setLong("sourceLineId",1L);
            query.setLong("processFlag",1L);
            query.setLong("transactionMode",3L);
            query.setLong("lastUpdatedBy", transactionOwner);
            query.setTimestamp("lastUpdateDate", now);
            query.setTimestamp("creationDate",
                    (java.sql.Timestamp) dateUtils.convertTimeZone(gHostTrans.getDateCompleted(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId));
            query.setLong("createdBy", transactionOwner);
            query.setLong("lastUpdateLogin", transactionOwner);
            query.setTimestamp("transactionDate",
                    (java.sql.Timestamp) dateUtils.convertTimeZone(gHostTrans.getDateCompleted(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId));
            query.setLong("organizationId",Long.parseLong(gHostTrans.getHostOrganization()));
            query.setBigDecimal("transactionQuantity", gHostTrans.getQtyAccepted());
            query.setString("transactionUom",gHostTrans.getInventoryUom());
            query.setLong("transactionTypeId", Long.parseLong(gHostTrans.getHostOrderNumber()));
            query.setString("itemSegment1",gHostTrans.getPartNumber());
            query.setString("transactionSourceName",gHostTrans.getQaOrderNumber());
            query.setString("subinventoryCode",gHostTrans.getLocationAccept());

            if (gHostTrans.getStepOrder() != null) {
                query.setLong("operationSeqNum",gHostTrans.getStepOrder());
            } else {
                query.setNull("operationSeqNum", java.sql.Types.NUMERIC);
            }
            if (gHostTrans.getProjectId() != null) {
                query.setLong("projectId",gHostTrans.getProjectId());
            } else {
                query.setNull("projectId",java.sql.Types.NUMERIC);
            }
            if(gHostTrans.getTaskId() != null) {
                query.setLong("taskId",gHostTrans.getTaskId());
            } else {
                query.setNull("taskId",java.sql.Types.NUMERIC);
            }
            if(gHostTrans.getLocatorId() != null) {
                String locatorId = gHostTrans.getLocatorId();
                query.setLong("locatorId", Long.parseLong(locatorId));
            } else {
                query.setNull("locatorId",java.sql.Types.NUMERIC);
            }
            query.setString("revision",gHostTrans.getPartRevision());

            query.registerOutParameter("transactionInterfaceId", java.sql.Types.NUMERIC);
            query.execute();
            success = query.getLong("transactionInterfaceId");
            return success;
        } catch (Exception e) {
            e.printStackTrace();
            logger.error("InterfaceTipQaToOracleDAO.insertIntoTransactionsInterface Exception[179] ", e);
            throw e;
        } finally {
            // Properly close JDBC resources to prevent connection leaks
            try {
                if (query != null && !query.isClosed()) {
                    query.close();
                }
                if (conn != null && !conn.isClosed()) {
                    // Return connection to the pool instead of physically closing it
                    try {
                       conn.close();
                    } catch (SQLException sqle) {
                        logger.error("Error returning connection to pool", sqle);
                    }
                }
            } catch (Exception ex) {
                logger.error("Error closing database resources", ex);
                // Don't rethrow to avoid masking the original exception
            }
        }
    }

    void insertIntoRCVTransactionsLotInterface (Session sessionOra,GHostTrans gHostTrans,GHostTransDisp gHostTransDisp, Boolean insertLotNumber, Boolean insertLotExpirationDate, String sendReceiverNumberAsLotCode, Transaction tx,long id, AgentInfoDTO agentInfo) throws Exception {

        try {
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
//            Date now = dateUtils.convertTimeZone(dateUtils.getCurrentUTCDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
            String lotCode = gHostTransDisp.getLotCode();
            if (("T").equals(sendReceiverNumberAsLotCode)) {
                lotCode = gHostTransDisp.getQaOrderNumber();
            }
            Long transactionOwner = getTransactionOwner(agentInfo);
            StringBuilder sql = new StringBuilder();
            sql.append(" INSERT INTO APPS.RCV_LOTS_INTERFACE");
            sql.append(" (");//
            sql.append(" INTERFACE_TRANSACTION_ID, LAST_UPDATE_DATE, LAST_UPDATED_BY, CREATION_DATE, CREATED_BY, QUANTITY, TRANSACTION_DATE, LAST_UPDATE_LOGIN "); //Mandatory Fields except Expiration Date & Last update Login
            /** Commenting out non mandatory fields below */
            //sql.append(" , ITEM_ID, LAST_UPDATE_LOGIN, PARENT_LOT_NUMBER, PRIMARY_QUANTITY, PROGRAM_APPLICATION_ID, PROGRAM_ID, PROGRAM_UPDATE_DATE, QC_GRADE, REASON_CODE, REQUEST_ID, SECONDARY_QUANTITY, SHIPMENT_LINE_ID, SUBLOT_NUM ");
            if (insertLotExpirationDate) {
                sql.append(" , EXPIRATION_DATE");
            }
            if (insertLotNumber) {
                sql.append(" , LOT_NUM ");
            }
            sql.append(" )");
            sql.append(" VALUES (");
            sql.append(" :transactionInterfaceId, SYSDATE, :lastUpdatedBy, SYSDATE, :createdBy, :transactionQuantity, SYSDATE, :lastUpdateLogin ");
            if (insertLotExpirationDate) {
                sql.append(" , :lotExpirationDate");
            }
            if (insertLotNumber) {
                sql.append(" , :lotNumber ");
            }
            sql.append(" )");

            NativeQuery query = sessionOra.createNativeQuery(sql.toString());

            query.setParameter("transactionInterfaceId",id);
//            query.setParameter("lastUpdateDate",now);
            query.setParameter("lastUpdatedBy", transactionOwner);
//            query.setParameter("creationDate", dateUtils.convertTimeZone(gHostTrans.getDateModified(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId));
            query.setParameter("createdBy", transactionOwner);
            if (insertLotNumber) {
                query.setParameter("lotNumber", lotCode);
            }
            query.setParameter("transactionQuantity",gHostTransDisp.getQuantity());
//            query.setParameter("transactionDate", dateUtils.convertTimeZone(gHostTrans.getDateModified(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId));
            if (insertLotExpirationDate) {
                query.setParameter("lotExpirationDate", gHostTransDisp.getShelfLifeExpire(), StandardBasicTypes.DATE);
            }
            query.setParameter("lastUpdateLogin", transactionOwner);
            query.executeUpdate();

        } catch (Exception e) {
            e.printStackTrace();
            logger.error("InterfaceTipQaToOracleDAO.insertIntoRCVTransactionsLotInterface Exception[228] ", e);
            throw e;

        }
    }
    void insertIntoTransactionsLotInterface (Session session, Session sessionOra,GHostTrans gHostTrans,GHostTransDisp gHostTransDisp,Transaction tx,long id, AgentInfoDTO agentInfo) throws Exception {

        try {
            String interfaceTimeZneId = getInterfaceTimeZoneId(agentInfo);
            Date now = dateUtils.convertTimeZone(dateUtils.getDateTime(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZneId);
            Long transactionOwner = getTransactionOwner(agentInfo);
            StringBuilder sql = new StringBuilder();
            sql.append(" INSERT INTO APPS.MTL_TRANSACTION_LOTS_INTERFACE");
            sql.append(" (");
            sql.append(" TRANSACTION_INTERFACE_ID,SOURCE_CODE,SOURCE_LINE_ID,PROCESS_FLAG,");
            sql.append(" LAST_UPDATED_BY,LAST_UPDATE_DATE,CREATION_DATE,");
            sql.append(" CREATED_BY,LAST_UPDATE_LOGIN,TRANSACTION_QUANTITY,LOT_NUMBER,LOT_EXPIRATION_DATE");
            sql.append(" )");
            sql.append(" VALUES (");
            sql.append(" :transactionInterfaceId,:sourceCode,:sourceLineId,:processFlag,");
            sql.append(" :lastUpdatedBy,:lastUpdateDate,:creationDate,");
            sql.append(" :createdBy,:lastUpdateLogin,:transactionQuantity,:lotNumber,:lotExpirationDate");
            sql.append(" )");

            NativeQuery query = sessionOra.createNativeQuery(sql.toString());

            Date dateCompleted = dateUtils.convertTimeZone(gHostTrans.getDateCompleted(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZneId);
            query.setParameter("transactionInterfaceId",id);
            query.setParameter("sourceCode","TIPQA");
            query.setParameter("sourceLineId",1L);
            query.setParameter("processFlag",1L);
            query.setParameter("lastUpdatedBy", transactionOwner);
            query.setParameter("lastUpdateDate",now);
            query.setParameter("creationDate", dateCompleted);
            query.setParameter("createdBy", transactionOwner);
            query.setParameter("lastUpdateLogin", transactionOwner);
            query.setParameter("transactionQuantity",gHostTransDisp.getQuantity());
            query.setParameter("lotNumber",gHostTransDisp.getLotCode());
            query.setParameter("lotExpirationDate", gHostTransDisp.getShelfLifeExpire(), StandardBasicTypes.DATE);
            query.executeUpdate();

        } catch (Exception e) {
            e.printStackTrace();
            logger.error("InterfaceTipQaToOracleDAO.insertIntoTransactionsLotInterface Exception[218] ", e);
            throw e;

        }
    }

    void insertIntoRCVSerialNumbersInterface (Session sessionOra,GHostTrans gHostTrans,GHostTransDisp gHostTransDisp,Transaction tx, long id, AgentInfoDTO agentInfo) throws Exception {

        try {
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
//            Date now = dateUtils.convertTimeZone(dateUtils.getCurrentUTCDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
            Long transactionOwner = getTransactionOwner(agentInfo);
            StringBuilder sql = new StringBuilder();
            sql.append(" INSERT INTO APPS.RCV_SERIALS_INTERFACE ");
            sql.append(" (");
            sql.append(" INTERFACE_TRANSACTION_ID, LAST_UPDATE_DATE, LAST_UPDATED_BY, CREATION_DATE, CREATED_BY, LAST_UPDATE_LOGIN, TRANSACTION_DATE, FM_SERIAL_NUM, LOT_NUM "); //Mandatory Fields except Lot Num
            /** Commenting out non mandatory fields below */
            //sql.append(" , REQUEST_ID , PROGRAM_APPLICATION_ID, PROGRAM_ID, PROGRAM_UPDATE_DATE, TO_SERIAL_NUM, VENDOR_SERIAL_NUM, VENDOR_LOT_NUM, ITEM_ID, ORGANIZATION_ID ");
            sql.append(" )");
            sql.append(" VALUES( ");
            sql.append(" :transactionInterfaceId, SYSDATE, :lastUpdatedBy, SYSDATE, :createdBy, :lastUpdateLogin, SYSDATE, :fmSerialNumber, :lotNumber ");
            sql.append(" ");
            sql.append(" )");
            sql.append(" ");

            NativeQuery query = sessionOra.createNativeQuery(sql.toString());

            Date creationDate = dateUtils.convertTimeZone(gHostTrans.getDateModified(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
            query.setParameter("transactionInterfaceId",id);
//            query.setParameter("lastUpdateDate",now);
            query.setParameter("lastUpdatedBy", transactionOwner);
//            query.setParameter("creationDate",creationDate);
            query.setParameter("createdBy", transactionOwner);
            query.setParameter("lastUpdateLogin", transactionOwner);
//            query.setParameter("transactionDate", creationDate);
            query.setParameter("fmSerialNumber",gHostTransDisp.getSerialNum());
            query.setParameter("lotNumber",gHostTransDisp.getLotCode());
            query.executeUpdate();

        } catch (Exception e) {
            e.printStackTrace();
            logger.error("InterfaceTipQaToOracleDAO.insertIntoRCVSerialNumbersInterface Exception[255] ", e);
            throw e;
        }
    }

    void insertIntoSerialNumbersInterface (Session session, Session sessionOra,GHostTrans gHostTrans,GHostTransDisp gHostTransDisp,Transaction tx, long id, AgentInfoDTO agentInfo) throws Exception {

        try {
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            Date now = dateUtils.convertTimeZone(dateUtils.getDateTime(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
            Long transactionOwner = getTransactionOwner(agentInfo);
            StringBuilder sql = new StringBuilder();
            sql.append(" INSERT INTO APPS.MTL_SERIAL_NUMBERS_INTERFACE");
            sql.append(" (");
            sql.append(" TRANSACTION_INTERFACE_ID,SOURCE_CODE,SOURCE_LINE_ID,LAST_UPDATED_BY,");
            sql.append(" LAST_UPDATE_DATE,CREATION_DATE,CREATED_BY,LAST_UPDATE_LOGIN,");
            sql.append(" FM_SERIAL_NUMBER");
            sql.append(" )");
            sql.append(" VALUES(");
            sql.append(" :transactionInterfaceId,:sourceCode,:sourceLineId,:lastUpdatedBy,");
            sql.append(" :lastUpdateDate,:creationDate,:createdBy,:lastUpdateLogin,");
            sql.append(" :fmSerialNumber");
            sql.append(" )");
            sql.append(" ");

            NativeQuery query = sessionOra.createNativeQuery(sql.toString());

            query.setParameter("transactionInterfaceId",id);
            query.setParameter("sourceCode","TIPQA");
            query.setParameter("sourceLineId",1L);
            query.setParameter("lastUpdatedBy", transactionOwner);
            query.setParameter("lastUpdateDate",now);
            query.setParameter("creationDate", dateUtils.convertTimeZone(gHostTrans.getDateCompleted(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId));
            query.setParameter("createdBy", transactionOwner);
            query.setParameter("lastUpdateLogin", transactionOwner);
            query.setParameter("fmSerialNumber",gHostTransDisp.getSerialNum());
            query.executeUpdate();

        } catch (Exception e) {
            e.printStackTrace();
            logger.error("InterfaceTipQaToOracleDAO.insertIntoSerialNumbersInterface Exception[255] ", e);
            throw e;
        }
    }
    public Boolean processAgentMaterialTransactions (InterfaceAgentLogDTO interfaceAgentLogDTO){
        Boolean response = false;
        Session sessionOra = null;
        Session session = null;
        Transaction tx = null;
        int agentRecordProcessCount = 0;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIdentifier = "";

        try{
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if(!isNull(sessionFactoryORA)){

                session = sessionFactory.getCurrentSession();
                sessionOra = sessionFactoryORA.openSession();

                try {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started MaterialTransactions Agent", logs);
                    List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransList (session,agentInfo);

                    if(gHostTransList != null) {
                        agentRecordProcessCount = gHostTransList.size();
                    }

                    for( GHostTrans gHostTrans : gHostTransList){
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        uniqueIdentifier = "TCM Material Allocation - G Host Trans Pk :" + gHostTrans.getGHostTransPk() + ", Transaction Type Id :" + gHostTrans.getHostOrderNumber()
                                + " Work Order " + gHostTrans.getQaOrderNumber() + ", Component Part Number " + gHostTrans.getPartNumber() + ", Quantity:  " + gHostTrans.getQtyAccepted();

                        GHostTransDisp gHostTransDisp = gHostTransDispDAO.getGHostTransDisp (session, gHostTrans.getGHostTransPk(), agentInfo);
                        if(gHostTransDisp == null){
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "TCM Material Allocation Record Failed: No G Host Trans Disp record is associated with G HOST TRANS record. G Host Trans Pk :"+ gHostTrans.getGHostTransPk() +
                                    " Transaction Type Id :"+ gHostTrans.getHostOrderNumber() + "  for Work Order " + gHostTrans.getQaOrderNumber() + ", Component Part Number " + gHostTrans.getPartNumber() + " Quantity:  "
                                            + gHostTrans.getQtyAccepted(),logs);
                            agentRecordProcessCount--;
                            continue;
                        }

                        if(gHostTrans.getHostOrderNumber() == null || !gHostTrans.getHostOrderNumber().chars().allMatch(Character::isDigit)) {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "TCM Material Allocation Record Failed: Invalid Transaction Type Id :"+ gHostTrans.getHostOrderNumber() +
                                    "  for Work Order " + gHostTrans.getQaOrderNumber() + ", Component Part Number " + gHostTrans.getPartNumber() + " Quantity:  "
                                            + gHostTrans.getQtyAccepted() +" Serial Number: "+ gHostTransDisp.getSerialNum()
                                            + " Lot Expiration Date:  " + gHostTransDisp.getShelfLifeExpire(), logs);
                            agentRecordProcessCount--;
                            continue;
                        }

                        long id = -1L;
                        try{
                           tx = sessionOra.beginTransaction();

                           tx.setTimeout(1000);

                           id = insertIntoTransactionsInterface (session, sessionOra,gHostTrans,gHostTransDisp,tx, agentInfo);

                            if (gHostTransDisp.getLotCode() != null) {
                                insertIntoTransactionsLotInterface(session, sessionOra, gHostTrans, gHostTransDisp, tx, id, agentInfo);
                            }
                            if (gHostTransDisp.getSerialNum() != null) {
                                insertIntoSerialNumbersInterface(session, sessionOra, gHostTrans, gHostTransDisp, tx, id, agentInfo);
                            }
                           gHostTrans.setTranstat("C");
                           gHostTransDisp.setTranstat("C");
                           tx.commit();
                           response = true;
                           agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                "Processed TCM Material Allocation Record: TCM Allocation Status used Transaction Type ID "+ gHostTrans.getHostOrderNumber() +" Interface Transaction ID"
                                    + id + "  for Work Order " + gHostTrans.getQaOrderNumber() + ", Component Part Number " + gHostTrans.getPartNumber() + " Quantity:  "
                                    + gHostTrans.getQtyAccepted() +" Serial Number: "+ gHostTransDisp.getSerialNum() +" Lot Code: " ///Lot Code Naai...
                                    + " Lot Expiration Date:  " + gHostTransDisp.getShelfLifeExpire(), logs);
                        } catch (Exception e) {
                            e.printStackTrace();
                            logger.error("InterfaceTipQaToOracleDAO.processAgentMaterialTransactions Exception[307] ", e);
                            //Adding this before rollback because transaction can not roll back when host connection is failed.
                            if (isHostConnectionFailed(e)) {
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg(), logs);
                                return false;
                            }
                            if(tx != null) {
                                tx.rollback();
                            }
                            gHostTrans.setTranstat("E");
                            gHostTransDisp.setTranstat("E");
                            String stackTrace =  AgentUtil.getStackTraceMessage(e);
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "TCM Material Allocation Record Failed: TCM Allocation Status used Transaction Type ID "+ gHostTrans.getHostOrderNumber() +" Interface Transaction ID "
                                            + id +" for Work Order  " + gHostTrans.getQaOrderNumber()
                                            + ",Component Part Number " + gHostTrans.getPartNumber() + " Quantity: " + gHostTrans.getQtyAccepted() +"Serial Number: "+ gHostTransDisp.getSerialNum() +" Lot Code: <LOT> Lot "
                                            + "Expiration Date: " + gHostTransDisp.getShelfLifeExpire() + " " + e.getMessage() ,logs, stackTrace);

                            handleAgentNotifications(e.getMessage(), uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                        }
                        gHostTransDAO.updateGHostTrans(gHostTrans);
                        gHostTransDispDAO.updateGHostTransDisp(gHostTransDisp);
                    }
                } catch(Exception e) {
                    logExceptionForAgent(e, "InterfaceTipQaToOracleDAO.processAgentMaterialTransactions", uniqueIdentifier, interfaceAgentLogDTO);
                    return false;
                } finally {
                    completeAgentLogForAgent(agentRecordProcessCount, interfaceAgentLogDTO);
                }
            }
        } catch(Exception e) {
            e.printStackTrace();
            logger.error("InterfaceTipQaToOracleDAO.processAgentMaterialTransactions Exception[355] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                   "Exception in MaterialTransacations : " + e.getMessage(),logs, stackTrace);
            return false;
        } finally {
            if (sessionOra != null) {
                sessionOra.close();
            }
        }
        return response;
    }

    public GBusinessUnit getGBusinessUnit(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GBusinessUnit.class, conditions);
    }

    public Boolean updateHostVendorCommodityStatus(GHostVendorCommodityStatus status) throws Exception{
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.update(status);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error("InterfaceTipQaToOracleDAO.updateHostVendorCommodityStatus Exception[371] ", e);
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public Boolean updateHostVendorPartStatus(GHostVendorPartStatus status) throws Exception{
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.update(status);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error("InterfaceTipQaToOracleDAO.updateHostVendorPartStatus Exception[393] ", e);
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public List<GHostVendorPartStatus> getHostVendorPartStatuses(String businessUnit, EnumTypes.MRP_TYPE mrpType, boolean isMsSQL){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "hostMrpType", mrpType.getValue()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "transtat", "R"));
        conditions.add(new QueryCondition(ConditionType.NOT_NULL, "hostOrganizationAsl", ""));
        conditions.add(new QueryCondition(ConditionType.NOT_NULL, "hostOrganizationPart", ""));
        conditions.add(new QueryCondition(ConditionType.NOT_NULL, "hostOrganizationVendor", ""));
        if(isMsSQL) {
            conditions.add(new QueryCondition(ConditionType.NE, "hostOrganizationAsl", ""));
            conditions.add(new QueryCondition(ConditionType.NE, "hostOrganizationPart", ""));
            conditions.add(new QueryCondition(ConditionType.NE, "hostOrganizationVendor", ""));
        }
        return queryList(GHostVendorPartStatus.class, conditions);
    }

    public List<GHostVendorCommodityStatus> getHostVendorCommodityStatuses(String businessUnit, EnumTypes.MRP_TYPE mrpType, boolean isMsSQL){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "hostMrpType", mrpType.getValue()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "transtat", "R"));
        conditions.add(new QueryCondition(ConditionType.NOT_NULL, "hostOrganizationAsl", ""));
        conditions.add(new QueryCondition(ConditionType.NOT_NULL, "hostOrganizationVendor", ""));
        if(isMsSQL) {
            conditions.add(new QueryCondition(ConditionType.NE, "hostOrganizationAsl", ""));
            conditions.add(new QueryCondition(ConditionType.NE, "hostOrganizationVendor", ""));
        }
        return queryList(GHostVendorCommodityStatus.class, conditions);
    }

    public Boolean processAgentASL(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        boolean isSuccessful = true;
        QAToOracleOptions agentOptions;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIndentifier = "";

        String aslStatusViewName = "TIPQA_ASL_STATUSES_V";
        String vendorSiteViewName = "TIPQA_VENDOR_SITES_V";
        String categoryViewName = "TIPQA_CATEGORIES_V";
        String definationViewName = "TIPQA_ORG_DEFINITIONS_V";
        String itemMasterViewName = "TIPQA_ITEM_MASTER_V";
        List<AgentLogDTO> logs = new ArrayList<>();
        int agentRecordProcessCount = 0;
        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL Out Agent", logs);

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GBusinessUnit buObject = getGBusinessUnit(agentInfo.getBusinessUnit());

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
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL agent Error: " + aslStatusViewName + " not found", logs);
                        return false;
                    }

                    if (!isVendorSiteViewPresent) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL agent Error: " + vendorSiteViewName + " not found", logs);
                        return false;
                    }

                    if (!isCategoryViewPresent) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL agent Error: " + categoryViewName + " not found", logs);
                        return false;
                    }

                    if (!isItemMasterViewPresent) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL agent Error: " + itemMasterViewName + " not found", logs);
                        return false;
                    }

                    if (!isDefinationViewPresent) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL agent Error: " + definationViewName + " not found", logs);
                        return false;
                    }

                    List<GHostVendorCommodityStatus> statuses = getHostVendorCommodityStatuses(agentInfo.getBusinessUnit(), MRP_TYPE.ORACLE, ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL));
                    if(statuses != null) {
                        agentRecordProcessCount = agentRecordProcessCount + statuses.size();
                    }
                    for (GHostVendorCommodityStatus status : statuses) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        uniqueIndentifier = "GHostVendorCommodityStatus Trans ID: " + status.getTransId();
                        Transaction tx = null;
                        Date now = dateUtils.convertTimeZone(dateUtils.getCurrentUTCDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
                        try {
                            tx = session.beginTransaction();
                            tx.setTimeout(1000);
                            String orgIdForAsl = null;
                            String orgIdKey = null;
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "ASL OUT ID: " + status.getGHostVendorCommStatusPk(), logs);
                            if (status.getHostOrganizationAsl() != null && !status.getHostOrganizationAsl().isEmpty()) {
                                orgIdForAsl = status.getHostOrganizationAsl();
                            }
                            if (status.getHostOrganizationVendor() != null && !status.getHostOrganizationVendor().isEmpty()) {
                                orgIdKey = status.getHostOrganizationVendor();
                            }
                            StringBuilder aslSql = new StringBuilder();
                            aslSql.append("SELECT STATUS_ID FROM TIPQA_ASL_STATUSES_V ");
                            aslSql.append("WHERE STATUS = :supplierStatus ");

                            NativeQuery aslQuery = session.createNativeQuery(aslSql.toString());
                            aslQuery.setParameter("supplierStatus", status.getSupplierStatus());

                            Object statusId = aslQuery.uniqueResult();

                            if (statusId == null) {
                                String logMsg = "The ASL Status " + status.getSupplierStatus() + " could not be found in Oracle ERP";
                                setErrorStatusToHostVendorCommodityStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }

                            StringBuilder siteSql = new StringBuilder();
                            siteSql.append("SELECT VENDOR_ID, VENDOR_SITE_ID FROM TIPQA_VENDOR_SITES_V ");
                            siteSql.append("WHERE ORG_ID = :orgId AND V_NUMBER=:vNumber AND SITE_CODE=:siteCode");

                            NativeQuery siteQuery = session.createNativeQuery(siteSql.toString());
                            siteQuery.setParameter("orgId", Long.parseLong(status.getHostOrganizationVendor()));
                            siteQuery.setParameter("vNumber", status.getSupplierNumber());
                            siteQuery.setParameter("siteCode", status.getSiteCode());

                            Object[] vendorSite = (Object[]) siteQuery.uniqueResult();

                            if (vendorSite == null) {
                                String logMsg = "The vendor " + status.getSupplierNumber() + " and vendor site " + status.getSiteCode() + " could not be found in Oracle ERP.";
                                setErrorStatusToHostVendorCommodityStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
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
                            NativeQuery catQuery = session.createNativeQuery(catSql.toString());
                            catQuery.setParameter("commCode",agentOptions.commCode);
                            catQuery.setParameter("commRefNum", status.getCommRefNum());

                            Object categoryIdO = catQuery.uniqueResult();
                            if (categoryIdO == null) {
                                String logMsg = "The Commodity " + status.getCommRefNum() + " could not be found in Oracle ERP.";
                                setErrorStatusToHostVendorCommodityStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }
                            long categoryId = Long.parseLong((categoryIdO.toString()));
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
                                String logMsg = "No CATEGORY_ID information available to locate existing ASL records in Oracle ERP.";
                                setErrorStatusToHostVendorCommodityStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }
                            if (vendorSite[0] == null || "0".equals(vendorSite[0])) {
                                String logMsg = "No Vendor information available to locate existing ASL records in Oracle ERP.";
                                setErrorStatusToHostVendorCommodityStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }
                            if (vendorSite[1] == null || "0".equals(vendorSite[1])) {
                                String logMsg = "No Vendor Site information available to locate existing ASL records in Oracle ERP.";
                                setErrorStatusToHostVendorCommodityStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }

                            StringBuilder supplyListSql = new StringBuilder();

                            supplyListSql.append("SELECT ASL_ID FROM APPS.PO_APPROVED_SUPPLIER_LIST ");
                            supplyListSql.append("WHERE USING_ORGANIZATION_ID = :usingOrgId ");
                            supplyListSql.append("AND OWNING_ORGANIZATION_ID IN ");
                            supplyListSql.append("(SELECT ORGANIZATION_ID FROM TIPQA_ORG_DEFINITIONS_V where OPERATING_UNIT = ");//shakil: should use IN
                            supplyListSql.append("(SELECT OPERATING_UNIT from TIPQA_ORG_DEFINITIONS_V WHERE ORGANIZATION_ID = :orgIdForAsl)) ");
                            supplyListSql.append("AND CATEGORY_ID = :categoryId ");
                            supplyListSql.append("AND VENDOR_SITE_ID = :vendorSiteId ");
                            supplyListSql.append("AND VENDOR_ID = :vendorId ORDER BY USING_ORGANIZATION_ID ");

                            NativeQuery supplyListQuery = session.createNativeQuery(supplyListSql.toString());
                            supplyListQuery.setParameter("usingOrgId", usingOrgId);
                            supplyListQuery.setParameter("orgIdForAsl", orgIdForAsl);
                            supplyListQuery.setParameter("categoryId", categoryId);
                            supplyListQuery.setParameter("vendorSiteId", vendorSiteId);
                            supplyListQuery.setParameter("vendorId", vendorId);

                            Object aslId = supplyListQuery.uniqueResult();
                            Object newAslId = null;


                            if (aslId == null || "0".equals(aslId.toString())) { ///INSERTING .....
                                StringBuffer insertIntoSql = new StringBuffer();
                                insertIntoSql.append("INSERT INTO APPS.PO_APPROVED_SUPPLIER_LIST ");
                                insertIntoSql.append("(ASL_ID,OWNING_ORGANIZATION_ID,USING_ORGANIZATION_ID,VENDOR_BUSINESS_TYPE,CREATION_DATE, ");
                                insertIntoSql.append("CREATED_BY,CATEGORY_ID,VENDOR_ID,VENDOR_SITE_ID,ASL_STATUS_ID,LAST_UPDATE_DATE,LAST_UPDATED_BY, ");
                                insertIntoSql.append("COMMENTS,DISABLE_FLAG ");
                                insertIntoSql.append(" ) ");
                                insertIntoSql.append("VALUES ( ");
                                insertIntoSql.append(":aslId, :owningOrganizationId, :usingOrganizationId, :vendorBusinessType, :creationDate, ");
                                insertIntoSql.append(":createdBy,:categoryId,:vendorId,:vendorSiteId,:aslStatusId,:lastUpdateDate,:lastUpdatedBy, ");
                                insertIntoSql.append(":comments,:disableFlag ");
                                insertIntoSql.append(" )");
                                NativeQuery insertIntoQuery = session.createNativeQuery(insertIntoSql.toString());
                                StringBuffer gettingIdSql = new StringBuffer();
                                gettingIdSql.append("select APPS.PO_APPROVED_SUPPLIER_LIST_S.nextval from dual ");
                                NativeQuery gettingIdQuery = session.createNativeQuery(gettingIdSql.toString());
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
                                updateSql.append("UPDATE APPS.PO_APPROVED_SUPPLIER_LIST ");
                                updateSql.append("SET  OWNING_ORGANIZATION_ID =:owningOrganizationId,USING_ORGANIZATION_ID = :usingOrganizationId, ");
                                updateSql.append("VENDOR_BUSINESS_TYPE = :vendorBusinessType, CREATION_DATE =:creationDate, ");
                                updateSql.append("CREATED_BY = :createdBy ,CATEGORY_ID = :categoryId,VENDOR_ID = :vendorId,VENDOR_SITE_ID = :vendorSiteId, ");
                                updateSql.append("ASL_STATUS_ID = :aslStatusId,LAST_UPDATE_DATE = :lastUpdateDate,LAST_UPDATED_BY = :lastUpdatedBy, ");
                                updateSql.append("COMMENTS = :comments,DISABLE_FLAG = :disableFlag ");
                                updateSql.append(" WHERE ASL_ID = :aslId ");
                                NativeQuery updateQuery = session.createNativeQuery(updateSql.toString());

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
                                attrSql.append(" INSERT INTO APPS.PO_ASL_ATTRIBUTES ");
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

                                NativeQuery attrQuery = session.createNativeQuery(attrSql.toString());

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
                            status.setHostTransDate(dateUtils.getCurrentUTCDate());
                            status.setErrorCode(EnumTypes.AGENT_STAT.SUCCESS.getValue());

                            status.setTranstat("C");
                            tx.commit();
                        } catch (Exception e) {
                            //Adding this before rollback because transaction can not roll back when host connection is failed.
                            if (isHostConnectionFailed(e)) {
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg(), logs);
                                return false;
                            }
                            if(tx != null) {
                                tx.rollback();
                            }
                            logger.error("InterfaceTipQaToOracleDAO.processAgentASL Exception[710] ", e);
                            String stackTrace =  AgentUtil.getStackTraceMessage(e);
                            status.setErrorMsg(e.getMessage());
                            status.setHostTransDate(dateUtils.getCurrentUTCDate());
                            status.setErrorCode(EnumTypes.AGENT_STAT.FAILURE.getValue());
                            status.setTranstat("E");
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Error in ASL Out Agent: " + e.getMessage(), logs, stackTrace);

                            StgBase stgBase = new StgBase();
                            copyProperties(status, stgBase);
                            handleAgentNotifications(stgBase, uniqueIndentifier, interfaceAgentLogDTO.getAgentNotifications());
                        }
                        try {
                            updateHostVendorCommodityStatus(status);
                        } catch (Exception ex) {
                            logExceptionForAgent(ex, "InterfaceTipQaToOracleDAO.processAgentASL", uniqueIndentifier, interfaceAgentLogDTO);
                        }
                    }



                    List<GHostVendorPartStatus> partStatuses = getHostVendorPartStatuses(agentInfo.getBusinessUnit(), MRP_TYPE.ORACLE, ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL));
                    if(partStatuses != null) {
                        agentRecordProcessCount = agentRecordProcessCount + partStatuses.size();
                    }
                    for (GHostVendorPartStatus status : partStatuses) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        uniqueIndentifier = "GHostVendorPartStatus Trans ID: " + status.getTransId();
                        Transaction tx = null;
                        Date now = dateUtils.convertTimeZone(dateUtils.getCurrentUTCDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
                        try {
                            tx = session.beginTransaction();
                            tx.setTimeout(1000);
                            Long orgIdForAsl = null;
                            Long orgIdKey = null;
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "ASL OUT ID: " + status.getGHostVendorPartStatusPk(), logs);
                            if (status.getHostOrganizationAsl() != null && !status.getHostOrganizationAsl().isEmpty()) {
                                //orgIdForAsl = status.getHostOrganizationAsl();
                                StringBuilder hostAslSql = new StringBuilder();
                                hostAslSql.append("SELECT ORGANIZATION_ID FROM TIPQA_ORG_DEFINITIONS_V  ");
                                hostAslSql.append("WHERE 1=1 AND ORGANIZATION_CODE = :orgCode ");

                                NativeQuery hostAslQuery = session.createNativeQuery(hostAslSql.toString());
                                hostAslQuery.setParameter("orgCode", status.getHostOrganizationAsl());
                                Object orgIdAsl = hostAslQuery.uniqueResult();
                                if (orgIdAsl != null) {
                                    orgIdForAsl = ((BigDecimal) hostAslQuery.uniqueResult()).longValue();
                                } else {
                                    orgIdForAsl = Long.valueOf(status.getHostOrganizationAsl());
                                }
                            }
                            if (status.getHostOrganizationPart() != null && !status.getHostOrganizationPart().isEmpty()) {
                                //orgIdKey = status.getHostOrganizationPart();
                                StringBuilder hostPartSql = new StringBuilder();
                                hostPartSql.append("SELECT ORGANIZATION_ID FROM TIPQA_ORG_DEFINITIONS_V  ");
                                hostPartSql.append("WHERE 1=1 AND ORGANIZATION_CODE = :orgCode ");

                                NativeQuery hostPartQuery = session.createNativeQuery(hostPartSql.toString());
                                hostPartQuery.setParameter("orgCode", status.getHostOrganizationPart());
                                Object orgIdPartAsl = hostPartQuery.uniqueResult();
                                if (orgIdPartAsl != null) {
                                    orgIdKey = ((BigDecimal) hostPartQuery.uniqueResult()).longValue();
                                } else {
                                    orgIdKey = Long.valueOf(status.getHostOrganizationPart());
                                }
                            }
                            StringBuilder aslSql = new StringBuilder();
                            aslSql.append("SELECT STATUS_ID FROM TIPQA_ASL_STATUSES_V ");
                            aslSql.append("WHERE STATUS = :supplierStatus ");

                            NativeQuery aslQuery = session.createNativeQuery(aslSql.toString());
                            aslQuery.setParameter("supplierStatus", status.getSupplierStatus());

                            Object statusId = aslQuery.uniqueResult();

                            if (statusId == null) {
                                String logMsg = "The ASL Status " + status.getSupplierStatus() + " could not be found in Oracle ERP";
                                setErrorStatusToHostVendorPartStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }

                            StringBuilder siteSql = new StringBuilder();
                            siteSql.append("SELECT VENDOR_ID, VENDOR_SITE_ID FROM TIPQA_VENDOR_SITES_V ");
                            siteSql.append("WHERE ORG_ID = :orgId AND V_NUMBER=:vNumber AND SITE_CODE=:siteCode ");

                            NativeQuery siteQuery = session.createNativeQuery(siteSql.toString());
                            siteQuery.setParameter("orgId", status.getHostOrganizationVendor());
                            siteQuery.setParameter("vNumber", status.getSupplierNumber());
                            siteQuery.setParameter("siteCode", status.getSiteCode());

                            Object[] vendorSite = (Object[]) siteQuery.uniqueResult();

                            if (vendorSite == null) {
                                String logMsg = "The vendor " + status.getSupplierNumber() + " and vendor site " + status.getSiteCode() + " could not be found in Oracle ERP.";
                                setErrorStatusToHostVendorPartStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }
                            long vendorSiteId = Long.parseLong(vendorSite[1].toString());
                            long vendorId = Long.parseLong(vendorSite[0].toString());

                            if (orgIdForAsl == null || "0".equals(orgIdForAsl)) {
                                orgIdForAsl = orgIdKey;
                            }

                            StringBuilder itemSql = new StringBuilder();
                            itemSql.append("SELECT INVENTORY_ITEM_ID FROM TIPQA_ITEM_MASTER_V WHERE 1=1 "); // There is no Item_id column in the view table but INVENTORY_ITEM_ID. We are assuming INVENTORY_ITEM_ID is the right column
                            itemSql.append("and ORGANIZATION_ID = :orgIdKey AND UPPER(PART_NUMBER) = UPPER(:partNumber) ");
                            NativeQuery itemQuery = session.createNativeQuery(itemSql.toString());
                            itemQuery.setParameter("orgIdKey", orgIdKey);
                            itemQuery.setParameter("partNumber", status.getPartNumber());

                            Object itemIdO = itemQuery.uniqueResult();
                            if (itemIdO == null) {
                                String logMsg = "The part number " + status.getPartNumber() + " could not be found in Oracle ERP. For Organization ID " + orgIdKey;
                                setErrorStatusToHostVendorPartStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }
                            long itemId = Long.parseLong(itemIdO.toString());
                            long usingOrgId = 0L;
                            boolean hostOrgDefaultInOrgId = isHostOrgDefaultInOrgId(buObject.getHostOrganizationAslDefault(), agentOptions.organizationID);
                            if (buObject.getHostOrganizationAslEnabled().equals("T") && hostOrgDefaultInOrgId) {
                                usingOrgId = -1L;
                            } else if (buObject.getHostOrganizationAslEnabled().equals("T") && !hostOrgDefaultInOrgId) {
                                usingOrgId = orgIdForAsl;
                            } else if (!buObject.getHostOrganizationAslEnabled().equals("T")) {
                                usingOrgId = -1L;
                            }

                            if (orgIdForAsl == null || "0".equals(orgIdForAsl) ) {
                                String logMsg = "No CATEGORY_ID information available to locate existing ASL records in Oracle ERP.";
                                setErrorStatusToHostVendorPartStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }
                            if (vendorSite[0] == null || "0".equals(vendorSite[0]) ) {
                                String logMsg = "No Vendor information available to locate existing ASL records in Oracle ERP.";
                                setErrorStatusToHostVendorPartStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }
                            if (vendorSite[1] == null || "0".equals(vendorSite[1])) {
                                String logMsg = "No Vendor Site information available to locate existing ASL records in Oracle ERP.";
                                setErrorStatusToHostVendorPartStatus(status, logMsg);
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, logMsg, logs);
                                tx.commit();
                                continue;
                            }

                            StringBuilder supplyListSql = new StringBuilder();

                            supplyListSql.append("SELECT ASL_ID FROM APPS.PO_APPROVED_SUPPLIER_LIST ");
                            supplyListSql.append("WHERE USING_ORGANIZATION_ID = :usingOrgId ");
                            supplyListSql.append("AND OWNING_ORGANIZATION_ID IN ");
                            supplyListSql.append("(SELECT ORGANIZATION_ID FROM TIPQA_ORG_DEFINITIONS_V where OPERATING_UNIT = ");
                            supplyListSql.append("(SELECT OPERATING_UNIT from TIPQA_ORG_DEFINITIONS_V WHERE ORGANIZATION_ID = :orgIdForAsl)) ");
                            supplyListSql.append("AND ITEM_ID = :itemId ");
                            supplyListSql.append("AND VENDOR_SITE_ID = :vendorSiteId ");
                            supplyListSql.append("AND VENDOR_ID = :vendorId ORDER BY USING_ORGANIZATION_ID ");

                            NativeQuery supplyListQuery = session.createNativeQuery(supplyListSql.toString());
                            supplyListQuery.setParameter("usingOrgId", usingOrgId);
                            supplyListQuery.setParameter("orgIdForAsl", orgIdForAsl);
                            supplyListQuery.setParameter("itemId", itemId);
                            supplyListQuery.setParameter("vendorSiteId", vendorSiteId);
                            supplyListQuery.setParameter("vendorId", vendorId);

                            Object aslId = supplyListQuery.uniqueResult();
                            Object newAslId = null;


                            if (aslId == null || "0".equals(aslId.toString())) {
                                StringBuffer insertIntoSql = new StringBuffer();
                                insertIntoSql.append("INSERT INTO APPS.PO_APPROVED_SUPPLIER_LIST ");
                                insertIntoSql.append("(ASL_ID,OWNING_ORGANIZATION_ID,USING_ORGANIZATION_ID,VENDOR_BUSINESS_TYPE,CREATION_DATE, ");
                                insertIntoSql.append("CREATED_BY,ITEM_ID,VENDOR_ID,VENDOR_SITE_ID,ASL_STATUS_ID,LAST_UPDATE_DATE,LAST_UPDATED_BY, ");
                                insertIntoSql.append("COMMENTS,DISABLE_FLAG ");
                                insertIntoSql.append(" ) ");
                                insertIntoSql.append("VALUES ( ");
                                insertIntoSql.append(":aslId, :owningOrganizationId, :usingOrganizationId, :vendorBusinessType, :creationDate, ");
                                insertIntoSql.append(":createdBy,:itemId,:vendorId,:vendorSiteId,:aslStatusId,:lastUpdateDate,:lastUpdatedBy, ");
                                insertIntoSql.append(":comments,:disableFlag ");
                                insertIntoSql.append(" ) ");
                                NativeQuery insertIntoQuery = session.createNativeQuery(insertIntoSql.toString());
                                StringBuffer gettingIdSql = new StringBuffer();
                                gettingIdSql.append("select APPS.PO_APPROVED_SUPPLIER_LIST_S.nextval from dual ");
                                NativeQuery gettingIdQuery = session.createNativeQuery(gettingIdSql.toString());
                                newAslId = gettingIdQuery.uniqueResult();
                                insertIntoQuery.setParameter("aslId", Long.parseLong(newAslId.toString()));
                                insertIntoQuery.setParameter("owningOrganizationId", orgIdForAsl);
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
                                updateSql.append("UPDATE APPS.PO_APPROVED_SUPPLIER_LIST ");
                                updateSql.append("SET OWNING_ORGANIZATION_ID =:owningOrganizationId,USING_ORGANIZATION_ID = :usingOrganizationId, ");
                                updateSql.append("VENDOR_BUSINESS_TYPE = :vendorBusinessType, CREATION_DATE =:creationDate, ");
                                updateSql.append("CREATED_BY = :createdBy ,ITEM_ID = :itemId,VENDOR_ID = :vendorId,VENDOR_SITE_ID = :vendorSiteId, ");
                                updateSql.append("ASL_STATUS_ID = :aslStatusId,LAST_UPDATE_DATE = :lastUpdateDate,LAST_UPDATED_BY = :lastUpdatedBy,");
                                updateSql.append("COMMENTS = :comments,DISABLE_FLAG = :disableFlag ");
                                updateSql.append(" WHERE ASL_ID = :aslId");
                                NativeQuery updateQuery = session.createNativeQuery(updateSql.toString());

                                newAslId = aslId;
                                updateQuery.setParameter("aslId", Long.parseLong(aslId.toString()));
                                updateQuery.setParameter("owningOrganizationId", orgIdForAsl);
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
                                attrSql.append(" INSERT INTO APPS.PO_ASL_ATTRIBUTES ");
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

                                NativeQuery attrQuery = session.createNativeQuery(attrSql.toString());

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
                            status.setHostTransDate(dateUtils.getCurrentUTCDate());
                            status.setErrorCode(EnumTypes.AGENT_STAT.SUCCESS.getValue());
                            status.setTranstat("C");
                            tx.commit();

                        } catch (Exception e) {
                            //Adding this before rollback because transaction can not roll back when host connection is failed.
                            if (isHostConnectionFailed(e)) {
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg(), logs);
                                return false;
                            }
                            if(tx != null) {
                                tx.rollback();
                            }
                            logger.error("InterfaceTipQaToOracleDAO.processAgentASL Exception[956] ", e);
                            status.setErrorMsg(e.getMessage());
                            status.setHostTransDate(dateUtils.getCurrentUTCDate());
                            status.setErrorCode(EnumTypes.AGENT_STAT.FAILURE.getValue());
                            status.setTranstat("E");
                            String stackTrace =  AgentUtil.getStackTraceMessage(e);
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                    "Error in ASL Out Agent: " + e.getMessage(), logs, stackTrace);
                            StgBase stgBase = new StgBase();
                            copyProperties(status, stgBase);
                            handleAgentNotifications(stgBase, uniqueIndentifier, interfaceAgentLogDTO.getAgentNotifications());
                        }
                        try {
                            updateHostVendorPartStatus(status);
                        } catch (Exception ex) {
                            logExceptionForAgent(ex, "InterfaceTipQaToOracleDAO.processAgentASL", uniqueIndentifier, interfaceAgentLogDTO);
                        }
                    }

                } catch (Exception e) {
                    logExceptionForAgent(e, "InterfaceTipQaToOracleDAO.processAgentASL", uniqueIndentifier, interfaceAgentLogDTO);
                } finally {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed ASL Out", logs);
                    session.close();
                }

            }
        } catch (Exception ex) {
            isSuccessful = false;
            logExceptionForAgent(ex, "InterfaceTipQaToOracleDAO.processAgentASL", uniqueIndentifier, interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent(agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return isSuccessful;
    }

    private void setErrorStatusToHostVendorCommodityStatus(GHostVendorCommodityStatus status, String errorMessage) throws SQLException {
        status.setErrorMsg(errorMessage);
        status.setHostTransDate(dateUtils.getCurrentUTCDate());
        status.setErrorCode(EnumTypes.AGENT_STAT.FAILURE.getValue());
        status.setTranstat("E");
    }

    private void setErrorStatusToHostVendorPartStatus(GHostVendorPartStatus status, String errorMessage) {
        status.setErrorMsg(errorMessage);
        status.setHostTransDate(dateUtils.getCurrentUTCDate());
        status.setErrorCode(EnumTypes.AGENT_STAT.FAILURE.getValue());
        status.setTranstat("E");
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

    public Boolean notNull(Object obj) {
        return (obj != null);
    }

    public void addSqlAnd(StringBuilder sql, String property, Object value) {
        if (notNull(value)) {
            if (value.getClass().getSimpleName().contains("String")) {
                sql.append(" AND " + property + " = '" + value + "' ");
            } else {
                sql.append(" AND " + property + " = " + value + " ");
            }
        } else {
            sql.append(" AND " + property + " = NULL ");
        }
    }

    public void addSqlValue(StringBuilder sql, Object value, Boolean comma) {
        if (notNull(value)) {
            if (value.getClass().getSimpleName().contains("String")) {
                sql.append(" '" + value + "' ");
            } else if (value.getClass().getSimpleName().contains("Timestamp")) {
                sql.append(" TIMESTAMP '" + value + "' ");
                sql.append(" " + value + " ");
            }
        } else {
            sql.append(" NULL ");
        }
        if (comma) {
            sql.append(", ");
        }
    }

    public void addSqlValue(StringBuilder sql, Object value, Boolean comma, List<Object> parameters) {
        if (notNull(value)) {
            // Add parameter placeholder
            sql.append(" ? ");

            // Add parameter to list
            parameters.add(value);
        } else {
            sql.append(" NULL ");
        }

        if (comma) {
            sql.append(", ");
        }
    }

    public List<GHostTrans> getGHostTransRecords(AgentInfoDTO agentInfo, List<String> moduleCodeList, String transStat, long logId, List<AgentLogDTO> logs) throws Exception {
        List<GHostTrans> gHostTrans = new ArrayList<>();
        Session session = null;
        try {
            session = sessionFactory.getCurrentSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT * FROM G_HOST_TRANS ");
            sql.append(" WHERE (MODULE_CODE IN :moduleCodeList AND TRANSTAT = :transtat AND BUSINESS_UNIT = :businessUnit)");
            sql.append(" ORDER BY TRANS_ID ");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameterList("moduleCodeList", moduleCodeList);
            sqlQuery.setParameter("transtat", transStat);
            sqlQuery.setParameter("businessUnit", agentInfo.getBusinessUnit());
            sqlQuery.addEntity(GHostTrans.class);
            gHostTrans = (List<GHostTrans>) sqlQuery.list();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getGHostTransRecords Exception[1057] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Error in receiverOut : " + e.getMessage(), logs, stackTrace);
        } finally {

        }
        return gHostTrans;
    }

    public Boolean anyQtyHasNegativeValue(AgentInfoDTO agentInfo, GHostTrans record, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            response |= (notNull(record.getQtyAccepted()) && record.getQtyAccepted().longValue() < 0L);
            response |= (notNull(record.getQtyRejected()) && record.getQtyRejected().longValue() < 0L);
            response |= (notNull(record.getQtyScrap()) && record.getQtyScrap().longValue() < 0L);
            response |= (notNull(record.getQtyMrb()) && record.getQtyMrb().longValue() < 0L);
            response |= (notNull(record.getQtyDestroyed()) && record.getQtyDestroyed().longValue() < 0L);
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.anyQtyHasNegativeValue Exception[1076] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        }
        return response;
    }

    public Boolean insertIntoGHostTransDeliver(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Long interfaceTransId, Long orgId, String status,
                                               long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        Transaction tx = null;
        List<Object> parameters = new ArrayList<>();
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            StringBuilder sql = new StringBuilder(5000);
            sql.append(" INSERT INTO G_HOST_TRANS_DELIVER ( ");
            sql.append(" G_HOST_TRANS_ID, INTERFACE_TRANSACTION_ID, ORGANIZATION_ID, GROUP_ID, TRANSACTION_TYPE, ");
            sql.append(" BUSINESS_UNIT, TRANSTAT, PARENT_TRANSACTION_ID, NCNUMBER, QA_ORDER_NUMBER, HOST_ORDER_NUMBER ) ");

            sql.append(" VALUES( " + gHostTrans.getTransId() + " , ");
            sql.append(" " + interfaceTransId + " , ");
            sql.append(" " + orgId + ", ");
            sql.append(" -1, ");
            sql.append(" '" + status + "',");
            sql.append(" '" + gHostTrans.getBusinessUnit() + "', ");
            sql.append(" 'W', ");

            addSqlValue(sql, gHostTrans.getHostOrderNumber(), true, parameters);
            addSqlValue(sql, gHostTrans.getNcnumber(), true, parameters);
            addSqlValue(sql, gHostTrans.getQaOrderNumber(), true, parameters);
            addSqlValue(sql, gHostTrans.getHostOrderNumber(), false, parameters);
            sql.append(" )");

            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            bindParameters(sqlQuery, parameters);
            sqlQuery.executeUpdate();

            tx.commit();
            response = true;
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.insertIntoGHostTransDeliver Exception[1117] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
            if(isHostConnectionFailed(e)) {
                throw e;
            }
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public Long getNextSequenceFromPoRcvInterface(AgentInfoDTO agentInfo, Session session, Long logId, List<AgentLogDTO> logs) throws Exception {
        Long nextSequence = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT APPS.RCV_TRANSACTIONS_INTERFACE_S.NEXTVAL AS NEXT_SEQUENCE FROM DUAL ");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            nextSequence = ((BigDecimal) sqlQuery.uniqueResult()).longValue();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getNextSequenceFromPoRcvInterface Exception[1137] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        }
        return nextSequence;
    }

    public Long getNextSequenceFromMTLMaterialTransaction(AgentInfoDTO agentInfo, Session session, Long logId, List<AgentLogDTO> logs) throws Exception {
        Long nextSequence = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT APPS.MTL_MATERIAL_TRANSACTIONS_S.NEXTVAL AS NEXT_SEQUENCE FROM DUAL ");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            nextSequence = ((BigDecimal) sqlQuery.uniqueResult()).longValue();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getNextSequenceFromMTLMaterialTransaction Exception[1346] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        }
        return nextSequence;
    }


    public Long getNextSequenceFromMTLItemLocation(AgentInfoDTO agentInfo, Session session, Long logId, List<AgentLogDTO> logs) throws Exception {
        Long nextSequence = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT APPS.MTL_ITEM_LOCATIONS_S.NEXTVAL AS NEXT_SEQUENCE FROM DUAL ");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            nextSequence = ((BigDecimal) sqlQuery.uniqueResult()).longValue();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getNextSequenceFromMTLItemLocation Exception[1137] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
            throw e;
        }
        return nextSequence;
    }


    public Long getNextGroupIDForRcvInterface(AgentInfoDTO agentInfo, Session session, Long logId, List<AgentLogDTO> logs) throws Exception {
        Long nextSequence = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT APPS.RCV_INTERFACE_GROUPS_S.NEXTVAL AS NEXT_SEQUENCE FROM DUAL ");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            nextSequence = ((BigDecimal) sqlQuery.uniqueResult()).longValue();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getNextGroupIDForRcvInterface Exception[1153] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        }
        return nextSequence;
    }

    public List<BigDecimal> getQtyValues(AgentInfoDTO agentInfo, GHostTrans record, Long logId, List<AgentLogDTO> logs) throws Exception {
        List<BigDecimal> response = new ArrayList<>();
        try {
            response.add(record.getQtyAccepted());
            response.add(record.getQtyRejected());
            response.add(record.getQtyScrap());
            response.add(record.getQtyMrb());
            response.add(record.getQtyDestroyed());
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getQtyValues Exception[1170] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        }
        return response;
    }

    public String getRiRecordTraceFromHost(AgentInfoDTO agentInfo, GHostTrans record, Long orgId, SessionFactory sessionFactoryORA,
                                           Long logId, List<AgentLogDTO> logs) throws Exception {
        String response = null;
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT DISTINCT RI.TRACE_FROM_HOST");
            sql.append(" FROM SR_RECEIVER SR");
            sql.append(" LEFT JOIN RI_RECORD RI ON RI.RECEIVER_NUM = SR.RECEIVER_NUM AND SR.BUSINESS_UNIT = RI.BUSINESS_UNIT");
            sql.append(" WHERE SR.BUSINESS_UNIT = :businessUnit");
            sql.append(" AND SR.RECEIVER_NUM = :receiverNum");
            sql.append(" AND SR.HOST_ORDER_NUMBER = :hostOrderNumber");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameter("businessUnit", record.getBusinessUnit());
            sqlQuery.setParameter("receiverNum", record.getQaOrderNumber());
            sqlQuery.setParameter("hostOrderNumber", record.getHostOrderNumber());
            List<Object> queryResult = sqlQuery.list();
            if (queryResult.size() > 0) {
                response = (queryResult.get(0) != null) ? ((String) queryResult.get(0)) : null;
            }
            tx.commit();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getRiRecordTraceFromHost Exception[1203] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public List<BigDecimal> getTipQaReceiverValues(AgentInfoDTO agentInfo, GHostTrans record, Long orgId, SessionFactory sessionFactoryORA,
                                                   Long logId, List<AgentLogDTO> logs) throws Exception {
        List<BigDecimal> response = new ArrayList<>();
        Session session = null;
        Session sessionOra = null;
        try {
            session = sessionFactory.openSession();
            sessionOra = sessionFactoryORA.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT DISTINCT RI.PO_NUMBER, RI.LINE_NUMBER, SR.SHIPMENT_NUM ");
            sql.append(" FROM SR_RECEIVER SR ");
            sql.append(" LEFT JOIN RI_RECORD RI ON RI.RECEIVER_NUM = SR.RECEIVER_NUM AND SR.BUSINESS_UNIT = RI.BUSINESS_UNIT ");
            sql.append(" WHERE SR.BUSINESS_UNIT = :businessUnit ");
            sql.append(" AND  SR.RECEIVER_NUM = :receiverNum ");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameter("businessUnit", record.getBusinessUnit());
            sqlQuery.setParameter("receiverNum", record.getQaOrderNumber());
            List<Object[]> queryResult = sqlQuery.list();

            String poNumber = null;
            BigDecimal lineNumber = null;
            BigDecimal shipmentNum = null;

            if (queryResult.size() > 0) {
                Object[] result = queryResult.get(0);
                poNumber = (String) result[0];
                lineNumber = (BigDecimal) result[1];
                shipmentNum = (BigDecimal) result[2];
            }

            StringBuilder sqlOra = new StringBuilder(1024);
            sqlOra.append(" SELECT PO_HEADER_ID, PO_LINE_ID, LINE_LOCATION_ID  FROM TIPQA_PO_LINE_ITEM_V "); //TODO !Bad Practice - Linter to check
            sqlOra.append(" WHERE SHIP_TO_ORGANIZATION_ID = :orgId ");
            if(poNumber != null){
                addSqlAnd(sqlOra, "PO_NUMBER", poNumber);
            }
            else{
                sqlOra.append("AND PO_NUMBER IS NULL ");
            }
            if(lineNumber != null){
                addSqlAnd(sqlOra, "PO_LINE", lineNumber);
            }else{
                sqlOra.append("AND PO_LINE IS NULL ");
            }
            if(shipmentNum != null){
                addSqlAnd(sqlOra, "SHIPMENT_NUM", shipmentNum);
            }else{
                sqlOra.append("AND SHIPMENT_NUM IS NULL ");
            }

            NativeQuery sqlQueryOra = sessionOra.createNativeQuery(sqlOra.toString());
            sqlQueryOra.setParameter("orgId", orgId);

            List<Object[]> queryResultOra = sqlQueryOra.list();

            if (queryResultOra.size() > 0) {
                Object[] result = queryResultOra.get(0);
                Number resultElement = (Number)result[0];
                response.add((resultElement == null) ? null :  new BigDecimal(resultElement.longValue()));
                resultElement = (Number)result[1];
                response.add((resultElement == null) ? null :  new BigDecimal(resultElement.longValue()));
                resultElement = (Number)result[2];
                response.add((resultElement == null) ? null :  new BigDecimal(resultElement.longValue()));
            } else {
                response.add(null);
                response.add(null);
                response.add(null);
            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getTipQaReceiverValues Exception[1281] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
            if (sessionOra != null) {
                sessionOra.close();
            }
        }
        return response;
    }

    public Long getOrgIdFromMap(List<Object[]> map, AgentInfoDTO agentInfo, String hostOrganization, Long logId,
                                List<AgentLogDTO> logs) throws Exception {
        Long response = 0L;
        if (notNull(hostOrganization)) {
            for (Object[] result: map) {
                if ((result[0]).equals(hostOrganization)) {
                    response = ((BigDecimal)result[1]).longValue();
                    break;
                }
            }
        }
        return response;
    }

    public List<Object[]> getOrgCodeToOrgIdMap(AgentInfoDTO agentInfo, Session session, Long logId, List<AgentLogDTO> logs) throws Exception {
        List<Object[]> response = new ArrayList<>();
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT ORGANIZATION_CODE, ORGANIZATION_ID ");
            sql.append(" FROM APPS.ORG_ORGANIZATION_DEFINITIONS ");
            sql.append(" WHERE ORGANIZATION_CODE IN :organizationCodes ");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());

            QAToOracleOptions agentOptions = agentInfo.getInterfaceOptions().qaToOracleOptions;
            String[] orgCodes = agentOptions.organizationID.split(";");

            sqlQuery.setParameterList("organizationCodes", orgCodes);

            response = sqlQuery.list();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getOrgCodeToOrgIdMap Exception[1326] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
            throw e;
        }
        return response;
    }

     public GWarehouse getWarehouse(GHostTrans gHostTrans, Long logId, List<AgentLogDTO> logs) {

        GWarehouse gWarehouse =null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", gHostTrans.getBusinessUnit()));
        if(gHostTrans.getWarehouse() != null && !gHostTrans.getWarehouse().isEmpty()){
            conditions.add(new QueryCondition(ConditionType.EQ, "warehouse", gHostTrans.getWarehouse()));
        } else {
            gWarehouse = new GWarehouse();
            return gWarehouse;
        }

        gWarehouse = querySingle(GWarehouse.class, conditions);

        if(gWarehouse == null){
            gWarehouse = new GWarehouse();
        }

        return gWarehouse;
    }

    public List<Object[]> getGWareHouseRecord(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Long logId, List<AgentLogDTO> logs) throws Exception {
        List<Object[]> response = new ArrayList<>();
        Session session = null;
        try {
            session = sessionFactory.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT W.LOCATION_ACCEPT, W.LOCATION_REJECT, W.LOCATION_SCRAP, W.LOCATION_MRB, W.LOCATION_DIT,");
            sql.append(" W.LOCATION_ACCEPT_BIN, W.LOCATION_REJECT_BIN, W.LOCATION_SCRAP_BIN, W.LOCATION_MRB_BIN, W.LOCATION_DIT_BIN ");
            sql.append(" FROM  G_WAREHOUSE W , G_HOST_TRANS G ");
            sql.append(" WHERE W.BUSINESS_UNIT = :businessUnit ");
            addSqlAnd(sql, "W.WAREHOUSE", gHostTrans.getWarehouse());
            addSqlAnd(sql, "G.HOST_ORDER_NUMBER", gHostTrans.getHostOrderNumber());

            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameter("businessUnit", gHostTrans.getBusinessUnit());

            response = sqlQuery.list();

        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getGWareHouseRecord Exception[1377] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    private Object[] getReceiverRecordFromView(Session session, String inspOrigin, String hostOrderNumber) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT ");
        if ("I".equals(inspOrigin)) {
            sql.append(" REQUISITION_LINE_ID, ");
            sql.append(" REQ_DISTRIBUTION_ID, ");
            sql.append(" UNIT_OF_MEASURE, ");
            sql.append(" ITEM_ID ");
            sql.append(" FROM TIPQA_INTERNAL_RECEIVER_V ");
        } else {
            sql.append(" PO_HEADER_ID, ");
            sql.append(" PO_LINE_ID, ");
            sql.append(" PO_LINE_LOCATION_ID, ");
            sql.append(" UNIT_OF_MEASURE, ");
            sql.append(" ITEM_ID ");
            sql.append(" FROM TIPQA_RECEIVER_V ");
        }
        sql.append("  where HOST_ORDER_NUMBER = :hostOrderNumber ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("hostOrderNumber", hostOrderNumber);
        List<Object[]> queryResult = query.list();
        if(queryResult != null && !queryResult.isEmpty()) {
            return  queryResult.get(0);
        }
        return null;
    }

    public List<Object[]> getRiPoDistributions(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Long logId, List<AgentLogDTO> logs) throws Exception {
        List<Object[]> queryResult = new ArrayList<>();
        Session session = null;
        try {
            session = sessionFactory.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT D.PROJECT_ID, D.TASK_ID, D.PO_DISTRIBUTION_ID ");
            sql.append(" FROM  RI_PO_DISTRIBUTIONS D ");
            sql.append(" WHERE D.BUSINESS_UNIT = :businessUnit ");
            addSqlAnd(sql, "D.RECEIVER_NUM", gHostTrans.getQaOrderNumber());

            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameter("businessUnit", gHostTrans.getBusinessUnit());
            queryResult = sqlQuery.list();

        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getRiPoDistributions Exception[1405] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return queryResult;
    }

    public List<RiPoDistributions> convertToRiPoDistributions(AgentInfoDTO agentInfo, List<Object[]> queryResult, Long logId, List<AgentLogDTO> logs) throws Exception {
        List<RiPoDistributions> riPoDistributions = new ArrayList<>();
        try {
            if (queryResult.size() > 0) {
                for(Object[] result : queryResult) {
                    RiPoDistributions riPoDistribution = new RiPoDistributions();
                    riPoDistribution.setProjectId(((BigDecimal) result[0]).longValue());
                    riPoDistribution.setTaskId(((BigDecimal) result[1]).longValue());
                    riPoDistribution.setPoDistributionId(((BigDecimal) result[2]).longValue());
                }
            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.convertToRiPoDistributions Exception[1427] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        }
        return riPoDistributions;
    }

    public Long getLocatorId(AgentInfoDTO agentInfo, GHostTrans reocrd, String location, String subInventoryLocBin, RiPoDistributions riPoDistributions,
                             Long orgId, String status, Session session,
                             Long logId, List<AgentLogDTO> logs) throws Exception {
        Long response = 0L;
//        Session session = null;
        try {
//            session = session.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT INVENTORY_LOCATION_ID ");
            sql.append("FROM APPS.MTL_ITEM_LOCATIONS ");
            sql.append("WHERE ORGANIZATION_ID = " + orgId + " ");
            addSqlAnd(sql, "SUBINVENTORY_CODE", location);
//            String [] locationBins = subInventoryLocBin.split(";");
            addSqlAnd(sql, "SEGMENT1", subInventoryLocBin);
//            addSqlAnd(sql, "SEGMENT2", locationBins[1]);
//            addSqlAnd(sql, "SEGMENT3", locationBins[2]);
            if(riPoDistributions.getProjectId() != null) {
                addSqlAnd(sql, "PROJECT_ID", riPoDistributions.getProjectId());
            }
            else{
                sql.append("AND PROJECT_ID IS NULL ");
            }
            if(riPoDistributions.getTaskId() != null){
                addSqlAnd(sql, "TASK_ID", riPoDistributions.getTaskId());
            }
            else{
                sql.append("AND TASK_ID IS NULL ");
            }

            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            response = sqlQuery.uniqueResult() != null ? ((BigDecimal) sqlQuery.uniqueResult()).longValue(): 0L;

        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getLocatorId Exception[1468] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        }
        return response;
    }

    public Long insertIntoRcvTransInterfaceForDeliveryEnable(AgentInfoDTO agentInfo, int iter, GHostTrans record, RiPoDistributions riPoDistribution, List<BigDecimal> qtyValues,BigDecimal deliveryQty, String status, Long orgId, Long interfaceTransId, SessionFactory sessionFactoryORA,
                                                             Long logId, List<AgentLogDTO> logs, Date now, Long groupId) throws Exception {
        Long response = null;
//        List<Object[]> queryResult;
        GWarehouse gWarehouse;
//        List<RiPoDistributions> riPoDistributions;
        Session session = null;
        Transaction tx = null;
        List<Object> parameters = new ArrayList<>();
        try {
            session = sessionFactoryORA.openSession();
            tx = session.beginTransaction();
            gWarehouse = getWarehouse(record, logId, logs);
            if(!checkWarehouseValidity(gWarehouse)) {
                record.setTranstat("E");
                record.setDateModified(now);
                gHostTransDAO.saveOrUpdateGHostTrans(record, false);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Warehouse " + record.getWarehouse() + " is not configured for Delivery Transactions. Please configure Warehouse " + record.getWarehouse(), logs);
            } else {
                String hostOrderNumber = getOriginalHostOrderNumber(session, record.getHostOrderNumber());
                Object[] receiverData = getReceiverRecordFromView(session, record.getInspOrigin(), hostOrderNumber);


                Object[] locatorFields = getLocatorFields(session, record, riPoDistribution, orgId, iter, status, now, logId, logs, agentInfo);
                boolean inspectOrigin = "I".equals(record.getInspOrigin());
                Long transactionOwner = getTransactionOwner(agentInfo);

                //if (riPoDistribution != null) {
                    Long nextSequence = getNextSequenceFromPoRcvInterface(agentInfo, session, logId, logs);
                    StringBuilder sql = new StringBuilder(3000);
                    sql.append(" INSERT INTO APPS.RCV_TRANSACTIONS_INTERFACE ( ");
                    sql.append(" INTERFACE_TRANSACTION_ID, " +
                            "PARENT_INTERFACE_TXN_ID, " +
                            "GROUP_ID, " +
                            "TRANSACTION_TYPE, " +
                            "INSPECTION_STATUS_CODE," +
                            " LAST_UPDATE_DATE, " + //5
                            "LAST_UPDATED_BY, " +
                            "CREATION_DATE, " +
                            "CREATED_BY, " +
                            "LAST_UPDATE_LOGIN, " +
                            "TRANSACTION_DATE, " +  //10
                            "PROCESSING_STATUS_CODE, " +
                            "PROCESSING_MODE_CODE, " +
                            "TRANSACTION_STATUS_CODE, " +
                            "INTERFACE_SOURCE_CODE, " +
                            "AUTO_TRANSACT_CODE, " +  //15
                            "TO_ORGANIZATION_ID ," +
                            "RECEIPT_SOURCE_CODE," +
                            "SOURCE_DOCUMENT_CODE, " +
                            "PO_HEADER_ID, " +
                            "PO_LINE_ID, " +  //20
                            "PO_LINE_LOCATION_ID, " +
                            "REQUISITION_LINE_ID, " +
                            "REQ_DISTRIBUTION_ID ," +
                            "DESTINATION_TYPE_CODE, " +
                            "VALIDATION_FLAG, " +  //25
                            "QUANTITY," +
                            " LOCATOR_ID, " +
                            "LOCATOR," +
                            "SUBINVENTORY, " +
                            "PROJECT_ID, " +
                            "TASK_ID, " +
                            "PO_DISTRIBUTION_ID, " +
                            "UNIT_OF_MEASURE, " +
                            "ITEM_ID) ");

                    sql.append(" VALUES( " +
                            nextSequence + ", " +
                            interfaceTransId + ", " +
                            groupId + ", " +
                            " 'DELIVER', " +
                            "'DELIVER', " +
                            " SYSDATE, " +  //5
                            transactionOwner + ", " +
                            "SYSDATE, " +
                            transactionOwner + ", " +
                            transactionOwner + ", " +
                            "SYSDATE, " +  //10
                            "'PENDING', " +
                            "'BATCH', " +
                            "'PENDING', " +
                            "'RCV', " +
                            "'DELIVER', ");
                    addSqlValue(sql, orgId, true, parameters);
                    addSqlValue(sql, inspectOrigin ? "INTERNAL ORDER" : "VENDOR", true, parameters);
                    addSqlValue(sql, inspectOrigin ? "REQ" : "PO", true, parameters);
                    addSqlValue(sql, inspectOrigin || receiverData == null ? null : receiverData[0], true, parameters);
                    addSqlValue(sql, inspectOrigin || receiverData == null ? null : receiverData[1], true, parameters);  //20
                    addSqlValue(sql, inspectOrigin || receiverData == null ? null : receiverData[2], true, parameters);
                    addSqlValue(sql, inspectOrigin && receiverData != null ? receiverData[0] : null, true, parameters);
                    addSqlValue(sql, inspectOrigin && receiverData != null ? receiverData[1] : null, true, parameters);
                    sql.append(" 'INVENTORY', 'Y', ");
                    addSqlValue(sql, deliveryQty, true, parameters); //26
                    addSqlValue(sql, locatorFields[0], true, parameters);
                    addSqlValue(sql, locatorFields[1], true, parameters);
                    addSqlValue(sql, locatorFields[2], true, parameters);
                    addSqlValue(sql, ((riPoDistribution != null && riPoDistribution.getProjectId() != null && riPoDistribution.getProjectId() != 0) ? riPoDistribution.getProjectId() : null), true, parameters);
                    addSqlValue(sql, ((riPoDistribution != null && riPoDistribution.getTaskId() != null && riPoDistribution.getTaskId() != 0) ? riPoDistribution.getTaskId() : null), true, parameters);
                    addSqlValue(sql, ((riPoDistribution != null && riPoDistribution.getPoDistributionId() > 0) ? riPoDistribution.getPoDistributionId() : null), true, parameters);
                    addSqlValue(sql, receiverData == null ? null : (inspectOrigin ? receiverData[2] : receiverData[3]), true, parameters);
                    addSqlValue(sql, receiverData == null ? null : (inspectOrigin ? receiverData[3] : receiverData[4]), false, parameters);
                    sql.append(" )");

                    NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
                    bindParameters(sqlQuery, parameters);
                    sqlQuery.executeUpdate();

                    tx.commit();
                    response = nextSequence;
                //}
                String project = riPoDistribution != null? riPoDistribution.getProject() : null;
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Delivering Transaction: " + record.getQaOrderNumber()+ ", Qty: " + deliveryQty + ", To the following Location: " + locatorFields[2]
                                + ", Locator: " + locatorFields[1] + ", LocatorID: " + locatorFields[0]
                                + ", Project: " + project, logs);
            }


        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.insertIntoRcvTransInterfaceForDeliveryEnable Exception[1543] ", e);
            //Adding this before rollback because transaction can not roll back when host connection is failed.
            if (isHostConnectionFailed(e)) {
                throw e;
            }
            record.setTranstat("E");
            record.setDateModified(now);
            gHostTransDAO.saveOrUpdateGHostTrans(record, false);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "Receiver Number: " + record.getQaOrderNumber()+ ", Transaction Type: DELIVER"
                            + ", Host Order Number: " + record.getHostOrderNumber()
                            + ", Error Message: " + e.getMessage(), logs, stackTrace);
            if (tx != null) {
                tx.rollback();
            }
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    BigDecimal bigDecimalAddOrSubstract(BigDecimal firstValue, BigDecimal secondValue, boolean add) {
        if(firstValue == null && secondValue == null) {
            return  null;
        }
        if(firstValue == null) {
            firstValue = BigDecimal.ZERO;
        }
        if(secondValue == null) {
            secondValue = BigDecimal.ZERO;
        }
        if(add) {
            return firstValue.add(secondValue);
        } else {
            return firstValue.subtract(secondValue);
        }
    }

    private Map<Long,BigDecimal> getDeliverQuantity(
            Session session,
            List<RiPoDistributions> riPoDistributionsList,
            GHostTrans gHostTransRecord,
            int iteratorNo, AgentInfoDTO agentInfo, List<AgentLogDTO> logs, Long logId) {

        BigDecimal currentQty = null;
        Map<Long,BigDecimal> resultMap = new HashMap<Long, BigDecimal>(5);
        switch(iteratorNo) {
            case 0:
                currentQty = gHostTransRecord.getQtyAccepted();
                resultMap.put(0L, gHostTransRecord.getQtyAccepted());
                break;
            case 1:
                resultMap.put(-1L, gHostTransRecord.getQtyRejected());
                currentQty = gHostTransRecord.getQtyRejected();
                break;
            case 2:
                resultMap.put(-2L, gHostTransRecord.getQtyScrap());
                currentQty = gHostTransRecord.getQtyScrap();
                break;
            case 3:
                resultMap.put(-3L, gHostTransRecord.getQtyMrb());
                currentQty = gHostTransRecord.getQtyMrb();
                break;
            case 4:
                resultMap.put(-4L, gHostTransRecord.getQtyDestroyed());
                currentQty = gHostTransRecord.getQtyDestroyed();
                break;
            default:
                throw new IllegalStateException("The Accept/Reject Array size cannot be more than 5. Unsupported");

        }

        if(riPoDistributionsList != null && !riPoDistributionsList.isEmpty()) {
            BigDecimal deliveryQty = null;
            boolean skipDelivery = false;
            for(RiPoDistributions riPoDistributions : riPoDistributionsList) {
                if (BigDecimal.ZERO.compareTo(currentQty) >= 0 || skipDelivery) {
                    break;
                }
                //
                RiPoDistributions riPoDistribFromEBS = getRIPODistribFromInterface(session, riPoDistributions.getHostOrderNumber(), riPoDistributions.getPoDistributionId());
                if (riPoDistribFromEBS == null) {
                    //Log that it doesnt exist in ERP
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "PO Distribution record does not exist in Oracle.PO Distribution ID : " +riPoDistributions.getPoDistributionId(), logs);
                } else {
                    if(
                            (riPoDistribFromEBS.getQuantityOrdered() == null) ||
                            (riPoDistribFromEBS.getQuantityOrdered().compareTo(riPoDistributions.getQuantityOrdered()) != 0) ||
                            ( (riPoDistribFromEBS.getQuantityDelivered() != null) &&
                                    (riPoDistribFromEBS.getQuantityDelivered().compareTo(riPoDistributions.getQuantityDelivered()) != 0))
                    ) {
                        //Log that information mismatches
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                "PO Distribution record in Oracle has different ordered and delivered quantity values.PO Distribution ID : " +riPoDistributions.getPoDistributionId(), logs);
                    }
                }

                BigDecimal actualRemaining = bigDecimalAddOrSubstract(riPoDistributions.getQuantityOrdered(),
                        riPoDistributions.getQuantityDelivered(), false);
                BigDecimal deliveryQuantity = null;
                if (actualRemaining != null) {
                    deliveryQuantity = bigDecimalAddOrSubstract(riPoDistributions.getQtyRejected(), riPoDistributions.getQtyAccepted(), true);
                    deliveryQuantity = bigDecimalAddOrSubstract(deliveryQuantity, riPoDistributions.getQtyScrap(), true);
                    deliveryQuantity = bigDecimalAddOrSubstract(deliveryQuantity, riPoDistributions.getQtyMrb(), true);
                    deliveryQuantity = bigDecimalAddOrSubstract(deliveryQuantity, riPoDistributions.getQtyDestroyed(), true);
                    deliveryQuantity = bigDecimalAddOrSubstract(deliveryQuantity, riPoDistributions.getQtyReturned(), false);
                    deliveryQuantity = bigDecimalAddOrSubstract(deliveryQuantity, riPoDistributions.getQtyCorrected(), true);
                }

                if((BigDecimal.ZERO.compareTo(currentQty) < 0) &&
                        (BigDecimal.ZERO.compareTo(riPoDistributions.getQtyOpen()) < 0)) { //Nothing to deliver if these conditions are false
                    deliveryQty = ((riPoDistributions.getQtyOpen().compareTo(currentQty) > 0) ? currentQty : riPoDistributions.getQtyOpen());
                    if(currentQty.compareTo(riPoDistributions.getQtyOpen()) >= 0) {
                        currentQty = bigDecimalAddOrSubstract(currentQty, riPoDistributions.getQtyOpen(), false);
                    } else {
                        currentQty = bigDecimalAddOrSubstract(riPoDistributions.getQtyOpen(), currentQty, false);
                        skipDelivery = true;
                    }
                    resultMap.put(riPoDistributions.getPoDistributionId(), deliveryQty);
//                    if (actualRemaining != null) {
//                        BigDecimal qtyOpen = bigDecimalAddOrSubstract(actualRemaining, deliveryQuantity, false);
//                        riPoDistributions.setQtyOpen(qtyOpen);
//                    }
                }
            }
        }
        return resultMap;
    }

    private String getDelimiter(Session session, String sql) {
        String defaultDelimeter = ".";
        try {
            NativeQuery sqlQuery = session.createNativeQuery(sql);
            List<String> queryResult = sqlQuery.list();
            if(queryResult != null && !queryResult.isEmpty()) {
                defaultDelimeter = queryResult.get(0);
            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getDelimiter Exception[1735] ", e);
            e.printStackTrace();
        }
        return defaultDelimeter;
    }

    private List<Object[]> getSubInventoryList(Session session, Long organizationId, Date now, String interfaceTimeZoneId) {
        String sql = "select SECONDARY_INVENTORY_NAME, ORGANIZATION_ID " +
                " from APPS.MTL_SECONDARY_INVENTORIES " +
                " where ORGANIZATION_ID = :orgId " +
                " and ((DISABLE_DATE IS NULL) or (DISABLE_DATE > :now))";
        NativeQuery sqlQuery = session.createNativeQuery(sql);
        sqlQuery.setParameter("orgId", organizationId);
        sqlQuery.setParameter("now", dateUtils.convertTimeZone(now, EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId));
        return sqlQuery.list();
    }

    private String getSubInventoryLoc(GHostTrans gHostTrans, int iteratorNo) {
        String locatorInv;
        switch (iteratorNo) {
            case 0:
                locatorInv = gHostTrans.getLocationAcceptBin();
                break;
            case 1:
                locatorInv = gHostTrans.getLocationRejectBin();
                break;
            case 2:
                locatorInv = gHostTrans.getLocationScrapBin();
                break;
            case 3:
                locatorInv = gHostTrans.getLocationMrbBin();
                break;
            case 4:
                 locatorInv = gHostTrans.getLocationDitBin();
                 break;
            default:
                locatorInv= "";
                break;
        }
        return locatorInv;
    }

    private String getSubSQLForLocationControlCode(String fieldName, String alais) {
        String sql = "( select fieldName " +
                " from APPS.MTL_ITEM_LOC_DEFAULTS DF, APPS.MTL_ITEM_LOCATIONS IL " +
                " where DF.ORGANIZATION_ID = IL.ORGANIZATION_ID " +
                " and DF.INVENTORY_ITEM_ID = IM.INVENTORY_ITEM_ID " +
                " and DF.LOCATOR_ID = IL.INVENTORY_LOCATION_ID " +
                " and DF.ORGANIZATION_ID = IM.ORGANIZATION_ID " +
                " and DEFAULT_TYPE = 2 " +
                " and (IL.DISABLE_DATE is null or IL.DISABLE_DATE > :now ))  alais ";
       sql = sql.replace("fieldName", fieldName);
       sql = sql.replace("alais", alais);
       return sql;
    }

    private String getSubSQLForRestrictedSubInventories(String fieldName, String alias) {
        String sql = " (select fieldName " +
                "from APPS.MTL_ITEM_SUB_INVENTORIES SI, APPS.MTL_ITEM_LOCATIONS IL, APPS.MTL_SECONDARY_LOCATORS SL " +
                "where SI.ORGANIZATION_ID = IM.ORGANIZATION_ID " +
                "and SI.INVENTORY_ITEM_ID = IM.INVENTORY_ITEM_ID " +
                "and SI.ORGANIZATION_ID = SL.ORGANIZATION_ID " +
                "and SI.INVENTORY_ITEM_ID = SL.INVENTORY_ITEM_ID " +
                "and SI.SECONDARY_INVENTORY = SL.SUBINVENTORY_CODE " +
                "and SL.SECONDARY_LOCATOR = IL.INVENTORY_LOCATION_ID " +
                "and SL.ORGANIZATION_ID = IL.ORGANIZATION_ID " +
                "and SI.INVENTORY_PLANNING_CODE = 2 " +
                "and SI.CREATION_DATE = (Select MAX(CREATION_DATE) From APPS.MTL_ITEM_SUB_INVENTORIES SI2 " +
                "where SI.ORGANIZATION_ID = SI2.ORGANIZATION_ID " +
                "and SI.INVENTORY_ITEM_ID = SI2.INVENTORY_ITEM_ID " +
                "and SI2.INVENTORY_PLANNING_CODE = 2) " +
                "and (IL.DISABLE_DATE is null or IL.DISABLE_DATE > :now)) as alias ";
        sql = sql.replace("fieldName", fieldName);
        sql = sql.replace("alias", alias);
        return sql;
    }

    private List<Object[]> getLocationControlCode(Session session, GHostTrans gHostTrans, Date now, Long orgId, String interfaceTimeZoneId) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select  IM.LOCATION_CONTROL_CODE,  " +
                "  (select SUB.SUBINVENTORY_CODE from APPS.MTL_ITEM_SUB_DEFAULTS SUB " +
                " where SUB.ORGANIZATION_ID = IM.ORGANIZATION_ID and SUB.INVENTORY_ITEM_ID = IM.INVENTORY_ITEM_ID " +
                " and DEFAULT_TYPE = 2)  SUBINVENTORY_CODE_SUB , ");
        sql.append(getSubSQLForLocationControlCode("DF.LOCATOR_ID","LOCATOR_ID")).append(", ");
        sql.append(getSubSQLForLocationControlCode("DF.SUBINVENTORY_CODE","SUBINVENTORY_CODE_DF")).append(", ");
        sql.append(getSubSQLForLocationControlCode("IL.SEGMENT1","SEGMENT1")).append(", ");
        sql.append(getSubSQLForLocationControlCode("IL.SEGMENT2","SEGMENT2")).append(", ");
        sql.append(getSubSQLForLocationControlCode("IL.SEGMENT3","SEGMENT3")).append(", ");
        sql.append(getSubSQLForLocationControlCode("IL.SEGMENT4","SEGMENT4")).append(", ");
        sql.append(getSubSQLForLocationControlCode("IL.SEGMENT5","SEGMENT5")).append(", ");
        sql.append(getSubSQLForRestrictedSubInventories("IL.INVENTORY_LOCATION_ID", "RESTRICT_LOCATOR_ID")).append(", ");
        sql.append(getSubSQLForRestrictedSubInventories("SI.SECONDARY_INVENTORY", "SECONDARY_INVENTORY")).append(", ");
        sql.append(getSubSQLForRestrictedSubInventories("IL.SEGMENT1", "RESTRICT_SEGMENT1")).append(", ");
        sql.append(getSubSQLForRestrictedSubInventories("IL.SEGMENT2", "RESTRICT_SEGMENT2")).append(", ");
        sql.append(getSubSQLForRestrictedSubInventories("IL.SEGMENT3", "RESTRICT_SEGMENT3")).append(", ");
        sql.append(getSubSQLForRestrictedSubInventories("IL.SEGMENT4", "RESTRICT_SEGMENT4")).append(", ");
        sql.append(getSubSQLForRestrictedSubInventories("IL.SEGMENT5", "RESTRICT_SEGMENT5")).append(", ");
        sql.append(" IM.RESTRICT_SUBINVENTORIES_CODE,  IM.RESTRICT_LOCATORS_CODE from APPS.MTL_SYSTEM_ITEMS_B IM " +
                " where IM.ORGANIZATION_ID = :orgId " +
                " and IM.SEGMENT1 = :partNumber ");

        NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
        sqlQuery.setParameter("orgId", orgId);
        sqlQuery.setParameter("now", dateUtils.convertTimeZone(now, EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId));
        sqlQuery.setParameter("partNumber", gHostTrans.getPartNumber());
        List<Object[]> queryResult = sqlQuery.list();
        return  queryResult;
    }

    private List<Object[]> getBaseSubInvList(
            Session session, String[] segments, Long orgId,  Date now, String subInvLoc, RiPoDistributions riPoDistributions) { //NOPMD

        StringBuilder sql = new StringBuilder(" select INVENTORY_LOCATION_ID, PHYSICAL_LOCATION_ID, SUMMARY_FLAG, MIXED_ITEMS_FLAG, " +
                "  STATUS_ID, ENABLED_FLAG, LOCATION_CURRENT_UNITS, EMPTY_FLAG , TASK_ID " +
                " from APPS.MTL_ITEM_LOCATIONS " +
                " where ORGANIZATION_ID = :orgId " +
                " and SUBINVENTORY_CODE = :subInvLoc ");
        for(int iter =0 ; iter< segments.length; iter++) {
            sql.append(" and SEGMENT"+ (iter+1) +" = '" + segments[iter]+"' ");
            if(iter == 0) {
                sql.append(" and (DISABLE_DATE is null or DISABLE_DATE > :now) ");
            }
        }

        sql.append(" and PROJECT_ID is NULL ");
        sql.append(" and TASK_ID is NULL");

        NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
        sqlQuery.setParameter("orgId", orgId);
        sqlQuery.setParameter("now", now);
        sqlQuery.setParameter("subInvLoc", subInvLoc);
        return  sqlQuery.list();

    }

    private String getSubInventory(GWarehouse gWarehouse, int iteratorNo) {
        String locatorInv;
        switch (iteratorNo) {
            case 0:
                locatorInv = gWarehouse.getLocationAccept();
                break;
            case 1:
                locatorInv = gWarehouse.getLocationReject();
                break;
            case 2:
                locatorInv = gWarehouse.getLocationScrap();
                break;
            case 3:
                locatorInv = gWarehouse.getLocationMrb();
                break;
            case 4:
                locatorInv = gWarehouse.getLocationDit();
                break;
            default:
                locatorInv= "";
                break;
        }
        return locatorInv;
    }

    private Object[] getLocatorFields (Session session, GHostTrans gHostTrans, RiPoDistributions riPoDistrbutions, Long orgId, int iteratorNo, String acceptRejectType, Date now, long logId, List<AgentLogDTO> logs, AgentInfoDTO agentInfo) throws Exception {
        String locationDelimeterSql = "select CONCATENATED_SEGMENT_DELIMITER  " +
                " from APPS.FND_ID_FLEX_STRUCTURES_VL " +
                "where ID_FLEX_STRUCTURE_CODE = 'STOCK_LOCATORS'";
        String partDelimiterSql = "select CONCATENATED_SEGMENT_DELIMITER " +
                " from apps.fnd_id_flex_structures  " +
                " where ID_FLEX_CODE = 'MTLL' and ROWNUM = 1";
        String locatorDelimiter = getDelimiter(session, locationDelimeterSql);
        String poDelimeter = getDelimiter(session, partDelimiterSql);
        Long locatorId = null;
        String subInventory = null;
        String locator = null;
        String subInvLoc = null;

        Object[] baseSubInv = null;
        Boolean restrictedSubInventoryExists = false;

        //getting subinventoryList
        //object[0] = SECONDARY_INVENTORY_NAME
        //object[1] = ORGANIZATION_ID
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        List<Object[]> subInventoryList = getSubInventoryList(session, orgId, now, interfaceTimeZoneId);
        GWarehouse warehouse = getWarehouse(gHostTrans, logId, logs);
        String wareHouseInvField = getSubInventory(warehouse, iteratorNo);
        for(Object[] subInventoryQueryResult : subInventoryList) {
            if(subInventoryQueryResult[0] != null && subInventoryQueryResult[0].toString().equalsIgnoreCase(wareHouseInvField)) {
                subInvLoc = subInventoryQueryResult[0].toString();
                break;
            }
        }
        String subInventoryLocBin = getSubInventoryLoc(gHostTrans, iteratorNo);

        // Validating Locations and Bin Locations
        if(     isNullorEmpty(gHostTrans.getLocationReject()) ||
                isNullorEmpty(gHostTrans.getLocationScrap()) ||
                isNullorEmpty(gHostTrans.getLocationDit())
        ) {
             String logTrace =  "Cannot send DELIVER Transaction because of Incomplete Warehouse Setup in TIPQA for Reject, Scrap, and DIT Location Codes.\n"+
                    "(Receiver="+ gHostTrans.getQaOrderNumber()+"; Trans Id="+ gHostTrans.getTransId() +"; HostOrderNumber="+ gHostTrans.getHostOrderNumber()+")";
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                     logTrace , logs);
            throw new Exception(logTrace);
        }
        boolean locationEnteredInWarehouse = "ACCEPT".equalsIgnoreCase(acceptRejectType) && !isNullorEmpty(gHostTrans.getLocationAccept());
        String dfltSubInvAcceptLoc = null;

        if("ACCEPT".equalsIgnoreCase(acceptRejectType)) {
            restrictedSubInventoryExists = checkForRestrictedSubInventory(session, orgId, gHostTrans.getPartNumber(), now, interfaceTimeZoneId);
        }
        List<Object[]> locationControlList = getLocationControlCode(session, gHostTrans, now, orgId, interfaceTimeZoneId);
        Object [] locationControlRecord = null;
        if (locationControlList.size() > 0) {
            locationControlRecord = locationControlList.get(0);
        }
        Long locationControlCode = null;
        if(locationControlRecord != null && locationControlRecord[0] != null) {
            locationControlCode = ((BigDecimal) locationControlRecord[0]).longValue();
       }
        Long restrictedSubInventory; //NOPMD
        Long restrictedLocator; //NOPMD
        if(locationControlRecord != null && locationControlRecord[16] != null) {
            restrictedSubInventory = ((BigDecimal) locationControlRecord[16]).longValue();
        }
        if(locationControlRecord != null && locationControlRecord[17] != null) {
            restrictedLocator = ((BigDecimal) locationControlRecord[17]).longValue();
        }

        if(("ACCEPT".equalsIgnoreCase(acceptRejectType) && !locationEnteredInWarehouse) || restrictedSubInventoryExists) {
            //List<Object[]> locationControlList = getLocationControlCode(session, gHostTrans, now, orgId);
            if(locationControlList.isEmpty()) {
                String logTrace = "The Subinventory and/or Locator could not be found in Oracle ERP for Part Number "+ gHostTrans.getPartNumber() +
                        " and Organization ID "+ orgId +".";
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        logTrace , logs);
                throw new Exception(logTrace);
            }

            locator = "";
            StringBuilder locatorBuilder = new StringBuilder(1024);
            if (locationControlRecord[10] == null) {
                for(int segmentField = 4 ; segmentField <=8; segmentField++) {
                    if(locationControlRecord[segmentField] != null) {
                        locatorBuilder.append((String) locationControlRecord[segmentField] + locatorDelimiter);
                    }
                }
            } else {
                for(int segmentField = 11 ; segmentField <=15; segmentField++) {
                    if(locationControlRecord[segmentField] != null) {
                        locatorBuilder.append((String) locationControlRecord[segmentField] + locatorDelimiter);
                    }
                }
            }
            locator = locatorBuilder.toString();
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Part Number : " + gHostTrans.getPartNumber() +"; Location Control Code : "+ locationControlCode +
                            "; Sub Inventory Code Sub : " + locationControlRecord[1] + "; Sub Inventory Code of : " + locationControlRecord[3]  +
                            "; Locator : " + locator +"; Organization Id : " + gHostTrans.getHostOrganization() + "; Secondary Inventory : " + locationControlRecord[10], logs);

//            if(locationControlCode == 1) {
//                dfltSubInvAcceptLoc = (String) locationControlRecord[1];
//            } else if(locationControlCode > 1) {
                if (locationControlRecord[10] != null) {
                    dfltSubInvAcceptLoc = (String) locationControlRecord[10];
                    locatorId = locationControlRecord[9] == null ? null : ((BigDecimal) locationControlRecord[9]).longValue();
                } else {
                    if (locationControlRecord[3] != null) {
                        dfltSubInvAcceptLoc = (String) locationControlRecord[3];
                    }
                    locatorId = locationControlRecord[2] == null ? null : ((BigDecimal) locationControlRecord[2]).longValue();
                }
                if(locatorId == null || locatorId == 0) {
                    String logTrace = "LocatorId ID is Null or 0";
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            logTrace, logs);
                    throw new Exception(logTrace);
                }
//            }

            if (isNullorEmpty(dfltSubInvAcceptLoc)) {
                dfltSubInvAcceptLoc = warehouse.getLocationAccept();
            }

            if(isNullorEmpty(dfltSubInvAcceptLoc)) {
                String option;
                if(locationEnteredInWarehouse) {
                    option = "Warehouse setup in TIPQA";
                } else {
                    option = "Subinventory setup in Oracle ERP";
                }
                String logTrace = "Cannot send DELIVER Transaction because of incomplete " + option  +"." +"\n"+
                        "Location Code is empty for Transaction Type "+acceptRejectType +" for a Non-Project/Task Controlled Receiver PO.";
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        logTrace, logs);
                throw new Exception(logTrace);
            }

            if(locationControlCode > 1 && !isNullorEmpty(subInvLoc) && !restrictedSubInventoryExists) {
                String logTrace = "In Oracle, Part Number "+ gHostTrans.getPartNumber() +" has Locator Control setup in the Item Master. " +
                        " Either remove Locator Control for the material or remove the Accept Location in Warehouse Setup in TIPQA.";
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        logTrace, logs);
                throw new Exception(logTrace);
            }

            if(isNullorEmpty(subInvLoc) || restrictedSubInventoryExists) {
                subInvLoc = dfltSubInvAcceptLoc;
                subInventoryLocBin = locator.replace(locatorDelimiter, ";"); //SUSPICIOUS due to delimiter
            }
        }

        boolean isProjectAndTaskAvailable = (riPoDistrbutions != null &&
                                                riPoDistrbutions.getProjectId() != null &&
                                                riPoDistrbutions.getTaskId() != null &&
                                                riPoDistrbutions.getProjectId() > 0L &&
                                                riPoDistrbutions.getTaskId() > 0L);
        boolean useProjectTask = getProjectReferenceEnabled(session, orgId);

        ///getting base locator id
        if(!isNullorEmpty(subInvLoc) && !isNullorEmpty(subInventoryLocBin)) {
            String [] segments = subInventoryLocBin.split(";");
            List<Object[]> baseSubInvList = getBaseSubInvList(session, segments, orgId, now, subInvLoc, riPoDistrbutions);
            if(!baseSubInvList.isEmpty()) {
                baseSubInv = baseSubInvList.get(0);
                locatorId =  baseSubInv[0] == null ? null : ((BigDecimal) baseSubInv[0]).longValue();
                if(!isProjectAndTaskAvailable && (locatorId == null || locatorId == 0)) {
                    String logTrace = "Cannot send Transaction "+ gHostTrans.getQaOrderNumber() +", Part "+  gHostTrans.getPartNumber() +". " +
                            "The Base INVENTORY_LOCATION_ID (APPS.MTL_ITEM_LOCATIONS) could not be found in Oracle ERP for SUBINVENTORY_CODE " + dfltSubInvAcceptLoc +
                            ", Bin Locations "+ subInventoryLocBin +", and Organization ID  "+ orgId;
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            logTrace, logs);
                    throw new Exception(logTrace);
                }
            }
        }

        if(!isProjectAndTaskAvailable) {
            if(("ACCEPT".equals(acceptRejectType) && !locationEnteredInWarehouse) || restrictedSubInventoryExists) {
                if(isNullorEmpty(dfltSubInvAcceptLoc)) {
                    String option;
                    if(locationEnteredInWarehouse) {
                        option = "Warehouse setup in TIPQA";
                    } else {
                        option = "Subinventory setup in Oracle ERP";
                    }
                    String logTrace = "Cannot send DELIVER Transaction because of incomplete " + option  +"." +"\n"+
                            "Location Code is empty for Transaction Type "+acceptRejectType +" for a Non-Project/Task Controlled Receiver PO.";
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            logTrace, logs);
                    throw new Exception(logTrace);
                } else {
                    subInventory = dfltSubInvAcceptLoc;
                }
            }
        } else {
            if(isNullorEmpty(dfltSubInvAcceptLoc)) {
                dfltSubInvAcceptLoc = subInvLoc;
            }
            boolean useLocationControlRecord = ("ACCEPT".equalsIgnoreCase(acceptRejectType) && !locationEnteredInWarehouse) || restrictedSubInventoryExists;
                Long locatorIdForProject = populateTaskProjectLocator(
                        session,
                        locationControlRecord,
                        now,
                        poDelimeter,
                        subInvLoc, useProjectTask,
                        baseSubInv, riPoDistrbutions, subInventoryLocBin, useLocationControlRecord,
                        orgId, agentInfo, logId, logs);

            if(locatorIdForProject != null && locatorIdForProject <= 0L) {
                locatorIdForProject = getLocatorId(agentInfo, gHostTrans, dfltSubInvAcceptLoc, subInventoryLocBin, riPoDistrbutions,orgId, "", session, logId, logs);
            }

            if(locatorIdForProject != null && locatorIdForProject > 0L) {
                locatorId = locatorIdForProject;
            }

            locator = "";
            subInventory = dfltSubInvAcceptLoc;
        }
        if (restrictedSubInventoryExists) {
            locator = null;
        }
        if (isNullorEmpty(subInventory)) {
            subInventory = subInvLoc;
        }
        Object[]  responseObject = new Object[3];
//        responseObject[0] = (locationControlCode == 1) ? null : locatorId;
//        responseObject[1] = (locationControlCode == 1) ? null : locator;
        responseObject[0] = locatorId;
        responseObject[1] = locator;
        responseObject[2] = subInventory;
        return responseObject;
    }

    private boolean checkForRestrictedSubInventory(Session session, Long organizationId, String partNumber, Date now, String interfaceTimeZoneId) {
        StringBuilder sql = new StringBuilder(1024);

        boolean response = false;

        sql.append(" select IM.LOCATION_CONTROL_CODE, ");
        sql.append(" (select SI.SECONDARY_INVENTORY ");
        sql.append(" from APPS.MTL_ITEM_SUB_INVENTORIES SI, APPS.MTL_ITEM_LOCATIONS IL, APPS.MTL_SECONDARY_LOCATORS SL ");
        sql.append(" where SI.ORGANIZATION_ID = IM.ORGANIZATION_ID ");
        sql.append(" and SI.INVENTORY_ITEM_ID = IM.INVENTORY_ITEM_ID ");
        sql.append(" and SI.ORGANIZATION_ID = SL.ORGANIZATION_ID ");
        sql.append(" and SI.INVENTORY_ITEM_ID = SL.INVENTORY_ITEM_ID ");
        sql.append(" and SI.SECONDARY_INVENTORY = SL.SUBINVENTORY_CODE ");
        sql.append(" and SL.SECONDARY_LOCATOR = IL.INVENTORY_LOCATION_ID ");
        sql.append(" and SL.ORGANIZATION_ID = IL.ORGANIZATION_ID ");
        sql.append(" and SI.INVENTORY_PLANNING_CODE = 2 ");
        sql.append(" and SI.CREATION_DATE = (Select MAX(CREATION_DATE) From APPS.MTL_ITEM_SUB_INVENTORIES SI2 ");
        sql.append(" where SI.ORGANIZATION_ID = SI2.ORGANIZATION_ID ");
        sql.append(" and SI.INVENTORY_ITEM_ID = SI2.INVENTORY_ITEM_ID ");
        sql.append(" and SI2.INVENTORY_PLANNING_CODE = 2) ");
        sql.append(" and (IL.DISABLE_DATE is null or IL.DISABLE_DATE > :now)) as SECONDARY_INVENTORY ");
        sql.append(" from APPS.MTL_SYSTEM_ITEMS_B IM ");
        sql.append(" where IM.ORGANIZATION_ID = :organizationId ");
        sql.append(" and IM.SEGMENT1 = :partNumber ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("organizationId", organizationId);
        query.setParameter("partNumber", partNumber);
        query.setParameter("now", dateUtils.convertTimeZone(now, EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId));

        List<Object[]> queryResults = query.list();

        if (queryResults.size() > 0) {
            Object[] result = queryResults.get(0);
            if (result[1] != null) {
                response = true;
            } else {
                response = false;
            }
        } else {
            response = false;
        }

        return response;
    }

    private List<Object[]> getSpecificSubInvList(Session session, Object[] locationControlRecord, RiPoDistributions riPoDistributions, Date now, Long orgId, String subInvLoc, String[] segments, boolean useLocationControlRecord) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" select INVENTORY_LOCATION_ID, PHYSICAL_LOCATION_ID ");
        sql.append(" from APPS.MTL_ITEM_LOCATIONS ");
        sql.append(" where ORGANIZATION_ID = :orgId ");
        sql.append(" and SUBINVENTORY_CODE = :subInvLoc ");
        if((locationControlRecord != null && locationControlRecord[4] != null && useLocationControlRecord) || (segments != null && segments.length > 0 && segments[0] != null)) {
            sql.append(" and SEGMENT1 = :segment1 ");
            sql.append(" and (DISABLE_DATE is null or DISABLE_DATE > :now) ");
        }
        if((locationControlRecord != null && locationControlRecord[5] != null && useLocationControlRecord) || ( segments != null && segments.length > 1 && segments[1] != null)) {
            sql.append(" and SEGMENT2 = :segment2 ");
        }
        if((locationControlRecord != null && locationControlRecord[6] != null && useLocationControlRecord) || (segments != null && segments.length > 2 && segments[2] != null)) {
            sql.append(" and SEGMENT3 = :segment3 ");
        }
        if(locationControlRecord != null && locationControlRecord[7] != null && useLocationControlRecord) {
            sql.append(" and SEGMENT4 = :segment4 ");
        }
        if(locationControlRecord != null && locationControlRecord[8] != null && useLocationControlRecord) {
            sql.append(" and SEGMENT5 = :segment5 ");
        }
        if (riPoDistributions != null && riPoDistributions.getProjectId() != null && riPoDistributions.getProjectId() > 0L) {
            sql.append(" and PROJECT_ID = :projectId ");
        }
        if (riPoDistributions != null &&  riPoDistributions.getTaskId() != null && riPoDistributions.getTaskId() > 0L) {
            sql.append(" and TASK_ID = :taskId ");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("orgId", orgId);
        if (segments != null && segments.length > 0 && segments[0] != null) {
            query.setParameter("segment1", segments[0]);
            query.setParameter("now", now);
        } else if(locationControlRecord != null && locationControlRecord[4] != null && useLocationControlRecord) {
            query.setParameter("segment1", locationControlRecord[4]);
            query.setParameter("now", now);
        }
        if (segments != null && segments.length > 1 && segments[1] != null) {
            query.setParameter("segment2", segments[1]);
        } else if(locationControlRecord != null && locationControlRecord[5] != null && useLocationControlRecord) {
            query.setParameter("segment2", locationControlRecord[5]);
        }
        if (segments != null && segments.length > 2 && segments[2] != null) {
            query.setParameter("segment3", segments[2]);
        } else if(locationControlRecord != null && locationControlRecord[6] != null && useLocationControlRecord) {
            query.setParameter("segment3", locationControlRecord[6]);
        }
        if(locationControlRecord != null && locationControlRecord[7] != null && useLocationControlRecord) {
            query.setParameter("segment4", locationControlRecord[7]);
        }
        if(locationControlRecord != null && locationControlRecord[8] != null && useLocationControlRecord) {
            query.setParameter("segment5", locationControlRecord[8]);
        }
        if (riPoDistributions != null && riPoDistributions.getProjectId() != null && riPoDistributions.getProjectId() > 0L) {
            query.setParameter("projectId", riPoDistributions.getProjectId());
        }
        if (riPoDistributions != null &&  riPoDistributions.getTaskId() != null && riPoDistributions.getTaskId() > 0L) {
            query.setParameter("taskId", riPoDistributions.getTaskId());
        }
        query.setParameter("subInvLoc", subInvLoc);
        return query.list();

    }

    private boolean getProjectReferenceEnabled(Session session, Long orgId) {
        String sql = "select PROJECT_REFERENCE_ENABLED FROM APPS.MTL_PARAMETERS where ORGANIZATION_ID = :orgId";
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("orgId", orgId);
        BigDecimal projectReferance = (BigDecimal)  query.uniqueResult();
        return BigDecimal.ONE.equals(projectReferance);
    }

    private List<String> getSegmentDataSet (Session session) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" select a.APPLICATION_COLUMN_NAME  SEGMENT ");
        sql.append(" from APPS.FND_ID_FLEX_SEGMENTS_VL a");
        sql.append(" where a.APPLICATION_ID = 401 AND a.id_flex_code = 'MTLL' ");   //401 is Purchasing Category
        sql.append(" and a.ID_FLEX_NUM = (select ID_FLEX_NUM from APPS.FND_ID_FLEX_STRUCTURES where ID_FLEX_CODE = 'MTLL' ) ");
        sql.append(" and a.ENABLED_FLAG = 'Y' AND a.DISPLAY_FLAG = 'Y' ");
        sql.append(" order BY a.SEGMENT_NUM" );
        NativeQuery query = session.createNativeQuery(sql.toString());
        return query.list();
    }


    private Long populateTaskProjectLocator(Session session, Object[] locationControlRecord, Date now, String pLocDelimiter, String subInvLoc, boolean useProjectTask,
                                            Object[] baseSubInv, RiPoDistributions riPoDistributions, String subInventoryLocBin, boolean useLocationControlRecord, Long orgId, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
//        BigDecimal locatorId = null;
        String [] segments = null;
        if (!isNullorEmpty(subInventoryLocBin)) {
            segments = subInventoryLocBin.split(";");
        }
        List<Object[]> specificSubInv = getSpecificSubInvList(session, locationControlRecord, riPoDistributions, now, orgId, subInvLoc, segments, useLocationControlRecord);
        Long locatorIdForProject = 0L;
//        if(!specificSubInv.isEmpty()) {
//            locatorId = (BigDecimal) specificSubInv.get(0)[0];
        if(specificSubInv.isEmpty()) {
            StringBuilder concatSegments = new StringBuilder(1024);
            List<String> segmentDataSet = getSegmentDataSet(session);
            if(!segmentDataSet.isEmpty()) {
                for(String segmentName : segmentDataSet) {
                    if("SEGMENT1".equals(segmentName)) {
                        if (segments != null && segments.length > 0 && segments[0] != null) {
                            concatSegments.append(segments[0]).append(pLocDelimiter);
                        } else if (locationControlRecord != null &&  locationControlRecord[4] != null && useLocationControlRecord) {
                            concatSegments.append(locationControlRecord[4]).append(pLocDelimiter);
                        }
                    }
                    if("SEGMENT2".equals(segmentName)) {
                       if (segments != null && segments.length > 1 && segments[1] != null) {
                            concatSegments.append(segments[1]).append(pLocDelimiter);
                        } else if (locationControlRecord != null &&  locationControlRecord[5] != null && useLocationControlRecord) {
                            concatSegments.append(locationControlRecord[5]).append(pLocDelimiter);
                        }
                    }
                    if("SEGMENT3".equals(segmentName)) {
                      if (segments != null && segments.length > 2 && segments[2] != null) {
                            concatSegments.append(segments[2]).append(pLocDelimiter);
                      } else if (locationControlRecord != null &&  locationControlRecord[6] != null && useLocationControlRecord) {
                            concatSegments.append(locationControlRecord[6]).append(pLocDelimiter);
                      }
                    }
                    if("SEGMENT4".equals(segmentName) && locationControlRecord != null &&  locationControlRecord[7] != null && useLocationControlRecord) {
                        concatSegments.append(locationControlRecord[7]).append(pLocDelimiter);
                    }
                    if("SEGMENT5".equals(segmentName) && locationControlRecord != null &&  locationControlRecord[8] != null && useLocationControlRecord) {
                        concatSegments.append(locationControlRecord[8]).append(pLocDelimiter);
                    }
                }

                if (riPoDistributions != null) {
                    if(useProjectTask) {
                        concatSegments.append(riPoDistributions.getProjectId());
                        concatSegments.append(pLocDelimiter);
                        concatSegments.append(riPoDistributions.getTaskId());
                    } else {
                        int lastOccurance = concatSegments.lastIndexOf(pLocDelimiter);
                        concatSegments = concatSegments.replace(lastOccurance, lastOccurance + pLocDelimiter.length(), "");
                    }

                    createNewLocator(session, concatSegments.toString(), subInvLoc, locationControlRecord, segments,  riPoDistributions.getTaskId(), riPoDistributions.getProjectId(), baseSubInv, agentInfo, logId, logs, orgId);
                }
            }
        } else {
           Object[] specificSubInvForProject = specificSubInv.get(0);
            locatorIdForProject =  specificSubInvForProject[0] == null ? null : ((BigDecimal) specificSubInvForProject[0]).longValue();

        }
        return locatorIdForProject;
    }

    private void createNewLocator(Session session,  String concatSegments, String subInvLoc, Object [] locationControlRecord, String[] segments,
                                   Long taskId, Long projectId, Object[] baseSubInv, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, Long orgId) throws Exception {
        Long nextSequence = getNextSequenceFromMTLItemLocation(agentInfo , session, logId, logs);
        Long transactionOwner = getTransactionOwner(agentInfo);
        List<Object> parameters = new ArrayList<>();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("INSERT INTO APPS.MTL_ITEM_LOCATIONS ( ");
        sql.append("INVENTORY_LOCATION_ID, ");
        sql.append("ORGANIZATION_ID, ");
        sql.append("LAST_UPDATE_DATE, ");
        sql.append("LAST_UPDATED_BY, ");
        sql.append("CREATION_DATE, ");
        sql.append("CREATED_BY, ");
        sql.append("LAST_UPDATE_LOGIN, ");
        sql.append("DESCRIPTION, ");
        sql.append("SUBINVENTORY_CODE, ");
        sql.append("SEGMENT1, ");
        sql.append("SEGMENT2, ");
        sql.append("SEGMENT3, ");
        sql.append("SEGMENT4, ");
        sql.append("SEGMENT5, ");
        sql.append("SEGMENT19, ");
        sql.append("SEGMENT20, ");
        sql.append("SUMMARY_FLAG, ");
        sql.append("ENABLED_FLAG, ");
        sql.append("STATUS_ID, ");
        sql.append("PROJECT_ID, ");
        sql.append("TASK_ID, ");
        sql.append("PHYSICAL_LOCATION_ID, ");
        sql.append("LOCATION_CURRENT_UNITS, ");
        sql.append("EMPTY_FLAG, ");
        sql.append("MIXED_ITEMS_FLAG, ");
        sql.append("INVENTORY_LOCATION_TYPE ) ");
        sql.append("  VALUES ( ");

        addSqlValue(sql, nextSequence, true, parameters);
        addSqlValue(sql, orgId, true, parameters);
        sql.append("SYSDATE,");
        addSqlValue(sql, transactionOwner, true, parameters);
        sql.append("SYSDATE,");
        addSqlValue(sql, transactionOwner, true, parameters);
        addSqlValue(sql, transactionOwner, true, parameters);
        addSqlValue(sql, "Locator " +concatSegments, true, parameters);
        addSqlValue(sql, subInvLoc, true, parameters);
//        addSqlValue(sql, locationControlRecord == null ? null : (locationControlRecord[4] == null ? ((segments!= null && segments.length > 0) ? segments[0] : null) : locationControlRecord[4]), true, parameters);
//        addSqlValue(sql, locationControlRecord == null ? null : locationControlRecord[5], true, parameters);
//        addSqlValue(sql, locationControlRecord == null ? null : locationControlRecord[6], true, parameters);
        addSqlValue(sql, (segments!= null && segments.length > 0) ? segments[0] : ((locationControlRecord == null) ? null : locationControlRecord[4]), true, parameters);
        addSqlValue(sql, (segments!= null && segments.length > 1) ? segments[1] : ((locationControlRecord == null) ? null : locationControlRecord[5]), true, parameters);
        addSqlValue(sql, (segments!= null && segments.length > 2) ? segments[2] : ((locationControlRecord == null) ? null : locationControlRecord[6]), true, parameters);
        addSqlValue(sql, locationControlRecord == null ? null : locationControlRecord[7], true, parameters);
        addSqlValue(sql, locationControlRecord == null ? null : locationControlRecord[8], true, parameters);
        addSqlValue(sql, projectId, true, parameters);
        addSqlValue(sql, taskId, true, parameters);
        addSqlValue(sql, baseSubInv == null? "N" : baseSubInv[2], true, parameters);
        sql.append("  'Y', ");
        sql.append("  1, ");
        addSqlValue(sql, projectId, true, parameters);
        addSqlValue(sql, taskId, true, parameters);
        //sql.append("  1, ");
        Number physicalLocID = (baseSubInv == null) ? null :  (Number)baseSubInv[1];
        addSqlValue(sql, physicalLocID == null? -1L : physicalLocID.longValue(), true, parameters); //5 PHYSICAL_LOCATION_ID
        addSqlValue(sql, baseSubInv == null? 0 : baseSubInv[6], true, parameters);
        addSqlValue(sql, baseSubInv == null? "N": baseSubInv[7], true, parameters);
        addSqlValue(sql, baseSubInv == null? "N" : baseSubInv[3], true, parameters);
        sql.append("  3) ");

        NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
        bindParameters(sqlQuery, parameters);
        sqlQuery.executeUpdate();
    }

    private void updatePoDistributionCurrentField(RiPoDistributions riPoDistributions, BigDecimal deliveryQty, int iteratorNo) {
        BigDecimal value = null;
        switch (iteratorNo) {
            case 0:
                value = bigDecimalAddOrSubstract(riPoDistributions.getQtyAccepted(), deliveryQty, true);
                riPoDistributions.setQtyAccepted(value);
                break;
            case 1:
                value = bigDecimalAddOrSubstract(riPoDistributions.getQtyRejected(), deliveryQty, true);
                riPoDistributions.setQtyRejected(value);
                break;
            case 2:
                value = bigDecimalAddOrSubstract(riPoDistributions.getQtyScrap(), deliveryQty, true);
                riPoDistributions.setQtyScrap(value);
                break;
            case 3:
                value = bigDecimalAddOrSubstract(riPoDistributions.getQtyMrb(), deliveryQty, true);
                riPoDistributions.setQtyMrb(value);
                break;
            case 4:
                value = bigDecimalAddOrSubstract(riPoDistributions.getQtyDestroyed(), deliveryQty, true);
                riPoDistributions.setQtyDestroyed(value);
                break;
            default:
                break;
        }
    }

    private void resetQuantitiesInPoDistributionAndUpdate(RiPoDistributions riPoDistributions, BigDecimal deliveryQty, GHostTrans gHostTrans, int iteratorNo) throws Exception {
            if(riPoDistributions != null) {
                BigDecimal qtyDelivered = bigDecimalAddOrSubstract(riPoDistributions.getQuantityDelivered(), deliveryQty, true);
                riPoDistributions.setQuantityDelivered(qtyDelivered);
                updatePoDistributionCurrentField(riPoDistributions, deliveryQty, iteratorNo);
                BigDecimal qtyOpen = bigDecimalAddOrSubstract(riPoDistributions.getQtyOpen(), deliveryQty, false);
                riPoDistributions.setQtyOpen(qtyOpen);

                riPoDistributions.setLocationAccept(gHostTrans.getLocationAccept());
                riPoDistributions.setLocationAcceptBin(gHostTrans.getLocationAcceptBin());

                riPoDistributions.setLocationReject(gHostTrans.getLocationReject());
                riPoDistributions.setLocationRejectBin(gHostTrans.getLocationRejectBin());

                riPoDistributions.setLocationScrap(gHostTrans.getLocationScrap());
                riPoDistributions.setLocationScrapBin(gHostTrans.getLocationScrapBin());

                riPoDistributions.setLocationMrb(gHostTrans.getLocationMrb());
                riPoDistributions.setLocationMrbBin(gHostTrans.getLocationMrbBin());

                riPoDistributions.setLocationDit(gHostTrans.getLocationDit());
                riPoDistributions.setLocationDitBin(gHostTrans.getLocationDitBin());

                riPoDistributionsDAO.savePoDistribution(riPoDistributions);

                // update open Qty in remaining riPoDistribution records with same distribution ID
                List<RiPoDistributions> riPoDistributionsbyPoDistIdList = riPoDistributionsDAO.getRiPodistributionsByPoDistIdList(
                        riPoDistributions.getBusinessUnit(), riPoDistributions.getPoDistributionId());
                if (riPoDistributionsbyPoDistIdList != null && riPoDistributionsbyPoDistIdList.size() > 0) {
                    for (RiPoDistributions riPoDistRecord : riPoDistributionsbyPoDistIdList) {
                        if (riPoDistRecord.getRiPoDistributionsPk() != riPoDistributions.getRiPoDistributionsPk()) {
                            riPoDistRecord.setQtyOpen(qtyOpen);
                            riPoDistributionsDAO.savePoDistribution(riPoDistRecord);
                        }
                    }
                }
            }
    }


    public Boolean insertIntoRcvTransInterface(AgentInfoDTO agentInfo, GHostTrans record, Long orgId, SessionFactory sessionFactoryORA, String[] acceptReject,
                    Boolean deliveryDisable, Boolean lotCodeProcess, Long logId, List<AgentLogDTO> logs, Date now) throws Exception {
        Boolean response = false;
        List<BigDecimal> qtyValues;
        Long nextSequence;
        Session session = null;
        StringBuilder sql = new StringBuilder(5000);
        NativeQuery sqlQuery;
        String comments;
        Transaction tx = null;
        String status = "";
        List<Object> parameters = new ArrayList<>();
        try {
            session = sessionFactoryORA.openSession();
            tx = session.beginTransaction();
            List<RiPoDistributions> riPoDistributionsList = riPoDistributionsDAO.getRiPoDistributionListByReceiverAndHostOrderNum(
                    record.getQaOrderNumber(), record.getHostOrderNumber(),record.getBusinessUnit());
            qtyValues = getQtyValues(agentInfo,record, logId, logs);
            String hostOrderNumber = getOriginalHostOrderNumber(session, record.getHostOrderNumber());
            Object[] receiverData = getReceiverRecordFromView(session, record.getInspOrigin(), hostOrderNumber);
            boolean inspectOrigin = "I".equals(record.getInspOrigin());
            Boolean enableOkay = true;
            try {

                Long groupId = 0L;
                if(groupIdByReceiverNumMap.containsKey(record.getHostOrderNumber())) {
                    groupId = groupIdByReceiverNumMap.get(record.getHostOrderNumber());
                } else {
                    groupId = getNextGroupIDForRcvInterface(agentInfo, session, logId, logs);
                    groupIdByReceiverNumMap.put(record.getHostOrderNumber(), groupId);
                }
                Long transactionOwner = getTransactionOwner(agentInfo);
                for (int iter = 0; iter < acceptReject.length; iter++) {
                    nextSequence = getNextSequenceFromPoRcvInterface(agentInfo, session, logId, logs);
                    status = acceptReject[iter];
                    BigDecimal quantity = qtyValues.get(iter);
                    BigDecimal zeroAsDecimal = new BigDecimal("0.0");
                    if(quantity.compareTo(zeroAsDecimal) ==0 ){
                        continue;
                    }

                    sql.delete(0, sql.length());

                    sql.append("  INSERT INTO APPS.RCV_TRANSACTIONS_INTERFACE ( ");
                    sql.append(" INTERFACE_TRANSACTION_ID, PARENT_TRANSACTION_ID, TRANSACTION_TYPE,INSPECTION_STATUS_CODE, ");
                    sql.append(" LAST_UPDATE_DATE,LAST_UPDATED_BY,CREATION_DATE,CREATED_BY, ");
                    sql.append(" LAST_UPDATE_LOGIN,TRANSACTION_DATE,PROCESSING_STATUS_CODE,PROCESSING_MODE_CODE, ");
                    sql.append(" TRANSACTION_STATUS_CODE,INTERFACE_SOURCE_CODE,AUTO_TRANSACT_CODE,RECEIPT_SOURCE_CODE, ");
                    sql.append(" TO_ORGANIZATION_ID,SOURCE_DOCUMENT_CODE,PO_HEADER_ID,PO_LINE_ID, ");
                    sql.append(" PO_LINE_LOCATION_ID,DESTINATION_TYPE_CODE,VALIDATION_FLAG, GROUP_ID, QUANTITY, ");
                    //sql.append(" LOCATOR_ID, LOCATOR, SUBINVENTORY, UNIT_OF_MEASURE ");
                    sql.append(" UNIT_OF_MEASURE, ITEM_ID ");

                    if (deliveryDisable) {
                        sql.append(" ,COMMENTS ");
                    }
                    sql.append(")");

                    /*25 fields*/
                    sql.append(" VALUES( ");
                    addSqlValue(sql, nextSequence, true, parameters);
                    addSqlValue(sql, record.getHostOrderNumber(), true, parameters);
                    addSqlValue(sql, status, true, parameters);
                    addSqlValue(sql, status, true, parameters);
                    sql.append(" SYSDATE, ");
                    addSqlValue(sql, transactionOwner, true, parameters);
                    sql.append(" SYSDATE, ");
                    addSqlValue(sql, transactionOwner, true, parameters);
                    addSqlValue(sql, transactionOwner, true, parameters);
                    sql.append(" SYSDATE, 'PENDING', 'BATCH', 'PENDING', 'RCV', 'RECEIVE', 'VENDOR', ");
                    addSqlValue(sql, orgId, true, parameters);
                    addSqlValue(sql, "PO", true, parameters);
                    addSqlValue(sql, inspectOrigin || receiverData == null ? null : receiverData[0] ,true, parameters);
                    addSqlValue(sql, inspectOrigin || receiverData == null ? null : receiverData[1] ,true, parameters);
                    addSqlValue(sql, inspectOrigin || receiverData == null ? null : receiverData[2] ,true, parameters);
                    sql.append(" 'RECEIVING', 'Y', ");
                    addSqlValue(sql, groupId, true, parameters);
                    addSqlValue(sql, quantity, true, parameters);
                    /*addSqlValue(sql, locatorFields[0], true, parameters);
                    addSqlValue(sql, locatorFields[1], true, parameters);
                    addSqlValue(sql, locatorFields[2], true, parameters);*/
                    if (inspectOrigin) {
                        addSqlValue(sql, receiverData == null ? null : receiverData[2], true, parameters);
                        addSqlValue(sql, receiverData == null ? null : receiverData[3], false, parameters);
                    } else {
                        addSqlValue(sql, receiverData == null ? null : receiverData[3], true, parameters);
                        addSqlValue(sql, receiverData == null ? null : receiverData[4], false, parameters);
                    }

                    String ncNumberofCurrentRecord = record.getNcnumber()!=null ? record.getNcnumber() : "";
                    comments = (record.getQtyMrb()!=null && record.getQtyMrb().longValue() > 0L) ? "'PENDING TIPQA MRB DISPOSITION with NCNUMBNER = " + ncNumberofCurrentRecord + "'" : null;

                    if (deliveryDisable) {
                        sql.append(" ,");
                        sql.append((record.getQtyMrb()!=null && record.getQtyMrb().longValue() > 0L) ? comments : "NULL ");
                    }
                    sql.append(")");

                    sqlQuery = session.createNativeQuery(sql.toString());
                    bindParameters(sqlQuery, parameters);
                    sqlQuery.executeUpdate();

                    Long interfaceTransId = nextSequence;
                    if (deliveryDisable) {
                        insertIntoGHostTransDeliver(agentInfo, record, interfaceTransId, orgId, status, logId, logs);
                    } else {
                        Map<Long, BigDecimal> deliveryQtyMap = getDeliverQuantity(session, riPoDistributionsList, record, iter, agentInfo, logs, logId);
                        List<GHostTransDisp> gHostTransDispList = getGHostTransDispByGHostTrans(agentInfo, record, logId, logs);
                        if(riPoDistributionsList == null || riPoDistributionsList.isEmpty()) {
                            BigDecimal deliveryQty = ((iter == 0) ? deliveryQtyMap.get(Long.valueOf(0L)) : deliveryQtyMap.get(Long.valueOf(-iter)));
                            gHostTransDispList = handleDelivery(agentInfo, iter, record, qtyValues, deliveryQty, acceptReject[iter],
                                    orgId, interfaceTransId, sessionFactoryORA, logId, logs, now, lotCodeProcess, null, null, groupId);
                        } else {

                            for(RiPoDistributions riPoDistribution : riPoDistributionsList) {
                                gHostTransDispList = handleDelivery(agentInfo, iter, record, qtyValues, deliveryQtyMap.get(riPoDistribution.getPoDistributionId()), acceptReject[iter],
                                        orgId, interfaceTransId, sessionFactoryORA, logId, logs, now, lotCodeProcess, riPoDistribution, gHostTransDispList, groupId);
                            }
                            gHostTransDispList = null;
                        }
                    }
                }
                tx.commit();
            } catch (Exception e) {
                logger.error("InterfaceTipQaToOracleDAO.insertIntoRcvTransInterface Exception[1655] ", e);
                //Adding this before rollback because transaction can not roll back when host connection is failed.
                if(isHostConnectionFailed(e)) {
                    throw e;
                }
                tx.rollback();
                throw e;
            }


            if (deliveryDisable) {
                record.setTranstat("C");
                record.setDateModified(now);
                gHostTransDAO.saveOrUpdateGHostTrans(record, false);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Receiver Number: " + record.getQaOrderNumber()+ ", Transaction Type: " + status
                                        + ", Host Order Number: " + record.getHostOrderNumber()
                                        + ", Transaction Time: " + LocalDateTime.now(), logs);
            }
            else if(enableOkay){
                record.setTranstat("C");
                record.setDateModified(now);
                gHostTransDAO.saveOrUpdateGHostTrans(record, false);
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Receiver Number: " + record.getQaOrderNumber()+ ", Transaction Type: DELIVER"
                                        + ", Host Order Number: " + record.getHostOrderNumber()
                                        + ", Transaction Time: " + LocalDateTime.now(), logs);
            }
            else{
                record.setTranstat("E");
                record.setDateModified(now);
                gHostTransDAO.saveOrUpdateGHostTrans(record, false);
            }
            response = true;
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.insertIntoRcvTransInterface Exception[1682] ", e);
            if (isHostConnectionFailed(e)) {
                throw e;
            }
            record.setTranstat("E");
            record.setDateModified(now);
            gHostTransDAO.saveOrUpdateGHostTrans(record, false);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception : Receiver Number: " + record.getQaOrderNumber()+ ", Transaction Type: " + status
                            + ", Host Order Number: " + record.getHostOrderNumber()
                            + ", Error Message: " + e.getMessage(), logs, stackTrace);

        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    private List<GHostTransDisp> handleDelivery(AgentInfoDTO agentInfo, int iter, GHostTrans record, List<BigDecimal> qtyValues,
                                                BigDecimal deliveryQty, String status, Long orgId, Long interfaceTransId, SessionFactory sessionFactoryORA,
                                                Long logId, List<AgentLogDTO> logs, Date now, Boolean lotCodeProcess, RiPoDistributions riPoDistribution, List<GHostTransDisp> gHostTransDispList, Long groupId) throws Exception {
        if(deliveryQty != null) {
            Boolean enableOkay = true;
            Long interfaceTransIdForLotCode = insertIntoRcvTransInterfaceForDeliveryEnable(agentInfo, iter, record, riPoDistribution, qtyValues, deliveryQty, status,
                    orgId, interfaceTransId, sessionFactoryORA, logId, logs, now, groupId);
            enableOkay &= (notNull(interfaceTransIdForLotCode));
            if (lotCodeProcess) {
                gHostTransDispList = processLotSnTraceableDeliveryEnabled(agentInfo, record, riPoDistribution, orgId, interfaceTransIdForLotCode, gHostTransDispList, sessionFactoryORA, logId, logs, now);
            }

            resetQuantitiesInPoDistributionAndUpdate(riPoDistribution, deliveryQty, record , iter);
        }
        return gHostTransDispList;
    }

    public Boolean processDeliveryDisable(List<GHostTrans> gHostTrans, Long orgId, SessionFactory sessionFactoryORA,
                                                 long logId, Boolean deliveryDisable, AgentInfoDTO agentInfo, List<AgentLogDTO> logs, Date now) throws Exception {
        Boolean response = false;
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactoryORA.openSession();
            tx = session.beginTransaction();
            String[] acceptReject = {"ACCEPT", "REJECT", "REJECT", "REJECT", "ACCEPT"}; /** Accept, RTV, Scrap, MRB, DIT */
            for (GHostTrans record: gHostTrans) {
                insertIntoRcvTransInterface(agentInfo, record, orgId, sessionFactoryORA, acceptReject, true, false, logId, logs, now);
            }
            response = true;
            tx.commit();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.processDeliveryDisable Exception[1713] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
            if (isHostConnectionFailed(e)) {
                throw e;
            }
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public Boolean processDeliveryEnable(List<GHostTrans> gHostTrans, Long orgId, Boolean lotCodeProcess, SessionFactory sessionFactoryORA,
                                         Long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs, Date now) throws Exception {
        Boolean response = false;
        try {
            String[] acceptReject = {"ACCEPT", "REJECT", "REJECT", "REJECT", "ACCEPT"};
            for (GHostTrans record: gHostTrans) {
                insertIntoRcvTransInterface(agentInfo,record, orgId, sessionFactoryORA, acceptReject, false, lotCodeProcess, logId, logs, now);
            }
            response = true;
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.processDeliveryEnable Exception[1735] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
            if (isHostConnectionFailed(e)) {
                throw e;
            }
        }

        return response;
    }

    public Object getFieldFromTipQaItemMasterVByGHostTrans(AgentInfoDTO agentInfo, String fieldName, GHostTrans gHostTrans, Long orgId, SessionFactory sessionFactoryORA,
                                                           Long logId, List<AgentLogDTO> logs) throws Exception {
        Object response = null;
        Session session = null;
        List<Object> parameters = new ArrayList<>();
        try {
            session = sessionFactoryORA.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT ");
            sql.append(" " + fieldName + " ");
            sql.append(" FROM TIPQA_ITEM_MASTER_V ");
            sql.append(" WHERE ORGANIZATION_ID = ");
            addSqlValue(sql,orgId, false, parameters);
            addSqlAnd(sql, "PART_NUMBER", gHostTrans.getPartNumber());
            sql.append(" AND LAST_UPDATE_DATE = ");
            sql.append(" (SELECT MAX (LAST_UPDATE_DATE) ");
            sql.append(" FROM TIPQA_ITEM_MASTER_V ");
            sql.append(" WHERE ORGANIZATION_ID = ");
            addSqlValue(sql, orgId, false, parameters);
            addSqlAnd(sql, "PART_NUMBER", gHostTrans.getPartNumber());
            sql.append(" )");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            bindParameters(sqlQuery, parameters);
            List<Object[]> queryResult = sqlQuery.list();
            if (queryResult.size() > 0) {
                response = queryResult.get(0);
            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getFieldFromTipQaItemMasterVByGHostTrans Exception[1770] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public List<GHostTransDisp> getGHostTransDispByGHostTrans(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Long logId, List<AgentLogDTO> logs) throws Exception {
        List<GHostTransDisp> gHostTransDisp = new ArrayList<>();
        Session session = null;
        try {
            session = sessionFactory.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT * FROM G_HOST_TRANS_DISP ");
            sql.append(" WHERE BUSINESS_UNIT = :businessUnit");
            sql.append(" AND QA_ORDER_NUMBER = :qaOrderNumber");
            sql.append(" AND HOST_ORDER_NUMBER = :hostOrderNumber");
            sql.append(" AND TRANSTAT = :transStat ");
            if ((gHostTrans.getQtyAccepted() != null && gHostTrans.getQtyAccepted().compareTo(BigDecimal.ZERO) != 0) ||
                    (gHostTrans.getQtyRejected() != null && gHostTrans.getQtyRejected().compareTo(BigDecimal.ZERO) != 0) ||
                    (gHostTrans.getQtyScrap() != null && gHostTrans.getQtyScrap().compareTo(BigDecimal.ZERO) != 0) ||
                    (gHostTrans.getQtyMrb() != null && gHostTrans.getQtyMrb().compareTo(BigDecimal.ZERO) != 0) ||
                    (gHostTrans.getQtyDestroyed() != null && gHostTrans.getQtyDestroyed().compareTo(BigDecimal.ZERO) != 0)) {
                sql.append(" AND DISPOSITION = :disposition ");
            }
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameter("businessUnit", gHostTrans.getBusinessUnit());
            sqlQuery.setParameter("qaOrderNumber", gHostTrans.getQaOrderNumber());
            sqlQuery.setParameter("hostOrderNumber", gHostTrans.getHostOrderNumber());
            sqlQuery.setParameter("transStat", "R");
            if (gHostTrans.getQtyAccepted() != null && gHostTrans.getQtyAccepted().compareTo(BigDecimal.ZERO) != 0){
                sqlQuery.setParameter("disposition", "A");
            }
            if (gHostTrans.getQtyRejected() != null && gHostTrans.getQtyRejected().compareTo(BigDecimal.ZERO) != 0){
                sqlQuery.setParameter("disposition", "R");
            }
            if (gHostTrans.getQtyScrap() != null && gHostTrans.getQtyScrap().compareTo(BigDecimal.ZERO) != 0){
                sqlQuery.setParameter("disposition", "S");
            }
            if (gHostTrans.getQtyMrb() != null && gHostTrans.getQtyMrb().compareTo(BigDecimal.ZERO) != 0){
                sqlQuery.setParameter("disposition", "N");
            }
            if (gHostTrans.getQtyDestroyed() != null && gHostTrans.getQtyDestroyed().compareTo(BigDecimal.ZERO) != 0){
                sqlQuery.setParameter("disposition", "D");
            }
            sqlQuery.addEntity(GHostTransDisp.class);
            gHostTransDisp = (List<GHostTransDisp>) sqlQuery.list();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getGHostTransDispByGHostTrans Exception[1796] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return gHostTransDisp;
    }

    public Long performSerialNumberDeliverTransaction(AgentInfoDTO agentInfo, GHostTrans gHostTrans, GHostTransDisp gHostTransDisp, Long orgId, Long intefaceTransactionId,
                                                      SessionFactory sessionFactoryORA, Long logId, List<AgentLogDTO> logs, Date now) throws Exception {
        Transaction tx = null;
        Session session = null;
        Session session1 = null;
        Long nextSequenceFromMTL = null;
        List<Object> parameters = new ArrayList<>();
        try {
            session1 =  sessionFactoryORA.openSession();
            boolean rcvTableExists = isRCVSerialsInterfaceExist(agentInfo, session1, logId, logs);
            boolean mtlTableExists = isMTLSerialNumberInterfaceExists(agentInfo, session1, logId, logs);

            if (session1 != null) {
                session1.close();
            }

            session = sessionFactoryORA.openSession();
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(gHostTrans.getBusinessUnit());
            String traceableFromHost = getRiRecordTraceFromHost(agentInfo, gHostTrans, orgId, sessionFactoryORA, logId, logs);
            boolean sendReceiptSerialNumber = ("F".equals(gBusinessUnit.getOraRiSerialTrans()));
            if (sendReceiptSerialNumber && "SERIAL".equals(traceableFromHost)) {
                return nextSequenceFromMTL;
            }
            tx = session.beginTransaction();

            gHostTransDisp.setTranstat("E");
            gHostTransDisp.setDateModified(now);
            gHostTransDispDAO.saveOrUpdateGHostTrans(gHostTransDisp, false);
            Long transactionOwner = getTransactionOwner(agentInfo);

            nextSequenceFromMTL = getNextSequenceFromMTLMaterialTransaction(agentInfo, session, logId, logs);
            StringBuilder sql = new StringBuilder(1024);
            if(rcvTableExists) {
                insertIntoRCVSerialNumbersInterface(session, gHostTrans, gHostTransDisp, tx, intefaceTransactionId, agentInfo);
            }

            if (mtlTableExists) {
                sql.append(" INSERT INTO APPS.MTL_SERIAL_NUMBERS_INTERFACE ( ");
                sql.append(" TRANSACTION_INTERFACE_ID, LAST_UPDATE_DATE, LAST_UPDATED_BY, CREATION_DATE, ");
                sql.append(" CREATED_BY, LAST_UPDATE_LOGIN, PRODUCT_CODE, PRODUCT_TRANSACTION_ID, ");
                sql.append(" FM_SERIAL_NUMBER, TO_SERIAL_NUMBER )");
                sql.append(" VALUES( ");
                addSqlValue(sql, nextSequenceFromMTL, true, parameters);
                sql.append(" SYSDATE, ");
                addSqlValue(sql, transactionOwner, true, parameters);
                sql.append(" SYSDATE, ");
                addSqlValue(sql, transactionOwner, true, parameters);
                addSqlValue(sql, transactionOwner, true, parameters);
                sql.append(" 'RCV', ");
                addSqlValue(sql, intefaceTransactionId, true, parameters);
                addSqlValue(sql, gHostTransDisp.getSerialNum(), true, parameters);
                addSqlValue(sql, gHostTransDisp.getSerialNum(), false, parameters);
                sql.append(" )");

                NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
                bindParameters(sqlQuery, parameters);
                sqlQuery.executeUpdate();
            }

            tx.commit();

            gHostTransDisp.setTranstat("C");
            gHostTransDisp.setDateModified(now);
            gHostTransDispDAO.saveOrUpdateGHostTrans(gHostTransDisp, false);
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.performSerialNumberDeliverTransaction Exception[1849] ", e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return nextSequenceFromMTL;
    }

    public Boolean performLotCodeDeliverTransaction(AgentInfoDTO agentInfo, Boolean insertLotNumber, Boolean insertLotExpirationDate, GHostTrans gHostTrans, GHostTransDisp gHostTransDisp, Long orgId,
                                                    Long transactionInterfaceId, Long interfaceTransactionId, SessionFactory sessionFactoryORA,
                                                    Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        Session session1 = null;
        Transaction tx = null;
        List<Object> parameters = new ArrayList<>();
        try {
            session1 =  sessionFactoryORA.openSession();
            boolean rcvTableExists = isRCVLotsInterfaceExist(agentInfo, session1, logId, logs);
            boolean mtlTableExists = isMTLTransactionLotsInterfaceExist(agentInfo, session1, logId, logs);

            if (session1 != null) {
                session1.close();
            }
            session = sessionFactoryORA.openSession();
            Long nextSequenceFromMTL = getNextSequenceFromMTLMaterialTransaction(agentInfo, session, logId, logs);
            String lotCode = gHostTransDisp.getLotCode();
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(gHostTrans.getBusinessUnit());

            String traceFromHost = getRiRecordTraceFromHost(agentInfo, gHostTrans, orgId, sessionFactoryORA, logId, logs);
            String sendReceiverNumberAsLotCode = gBusinessUnit.getReceiverAsLotCode();
            Long transactionOwner = getTransactionOwner(agentInfo);


            if ("LOT".equals(traceFromHost) && "F".equals(sendReceiverNumberAsLotCode)) {
                return response;
            }

            if (("T").equals(sendReceiverNumberAsLotCode)) {
                lotCode = gHostTransDisp.getQaOrderNumber();
            }

            tx = session.beginTransaction();

            StringBuilder sql = new StringBuilder(1024);
            if(rcvTableExists) {
                insertIntoRCVTransactionsLotInterface(session, gHostTrans, gHostTransDisp, insertLotNumber, insertLotExpirationDate, sendReceiverNumberAsLotCode, tx, interfaceTransactionId, agentInfo);
            }

            if(mtlTableExists) {

                sql.append(" INSERT INTO APPS.MTL_TRANSACTION_LOTS_INTERFACE ( ");
                sql.append(" TRANSACTION_INTERFACE_ID, SERIAL_TRANSACTION_TEMP_ID, LAST_UPDATE_DATE, LAST_UPDATED_BY, ");
                sql.append(" CREATION_DATE, CREATED_BY, LAST_UPDATE_LOGIN, TRANSACTION_QUANTITY, PRIMARY_QUANTITY, ");
                sql.append(" PRODUCT_CODE, PRODUCT_TRANSACTION_ID, PROCESS_FLAG, SUPPLIER_LOT_NUMBER ");

                if (insertLotExpirationDate) {sql.append(" , LOT_EXPIRATION_DATE");}
                if (insertLotNumber) {sql.append(" , LOT_NUMBER ");}
                sql.append(" )");

                sql.append(" VALUES ( ");

                addSqlValue(sql, nextSequenceFromMTL, true, parameters);
                if (notNull(gHostTransDisp.getLotCode()) && notNull(gHostTransDisp.getSerialNum())) {
                    addSqlValue(sql, transactionInterfaceId, true, parameters);
                } else {
                    addSqlValue(sql, null, true, parameters);
                }
                sql.append(" SYSDATE, ");
                addSqlValue(sql, transactionOwner, true, parameters);
                sql.append(" SYSDATE, ");
                addSqlValue(sql, transactionOwner, true, parameters);
                addSqlValue(sql, transactionOwner, true, parameters);
                addSqlValue(sql, gHostTransDisp.getQuantity(), true, parameters);
                addSqlValue(sql, gHostTransDisp.getQuantity(), true, parameters);
                sql.append(" 'RCV', ");
                addSqlValue(sql, interfaceTransactionId, true, parameters);
                sql.append(" 'Y', ");
                addSqlValue(sql, lotCode, false, parameters);
                if (insertLotExpirationDate) {
                    sql.append(" , ");
                    addSqlValue(sql, gHostTransDisp.getShelfLifeExpire(), false, parameters);
                }
                if (insertLotNumber) {
                    sql.append(" , ");
                    addSqlValue(sql, lotCode, false, parameters);
                }

                sql.append(" )");

                NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
                bindParameters(sqlQuery, parameters);
                sqlQuery.executeUpdate();
            }

            response = true;
            tx.commit();
        } catch (Exception e) {
            tx.rollback();
            logger.error("InterfaceTipQaToOracleDAO.performLotCodeDeliverTransaction Exception[1928] ", e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public List<GHostTransDisp> processLotSnTraceableDeliveryEnabled(AgentInfoDTO agentInfo, GHostTrans gHostTrans, RiPoDistributions riPoDistribution, Long orgId, Long interfaceTransactionId, List<GHostTransDisp> gHostTransDispList, SessionFactory sessionFactoryORA,
                                                        Long logId, List<AgentLogDTO> logs, Date now) throws Exception {
//        Boolean response = false;
        Boolean gHostTransDispSuccess = true;
        BigDecimal remainingQty = null;
        List<GHostTransDisp> newGHostTransDispList = new ArrayList<>();
        Session session = null;
        if (gHostTransDispList == null || gHostTransDispList.isEmpty()){
            gHostTransDispList = getGHostTransDispByGHostTrans(agentInfo, gHostTrans, logId, logs);
        }
        if(gHostTransDispList == null || gHostTransDispList.isEmpty()) {
//            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
//            "Receiver Number: " + gHostTrans.getQaOrderNumber()+ ", Transaction Type: DELIVER"
//                    + ", Host Order Number: " + gHostTrans.getHostOrderNumber()
//                    + ", Error Message: G_HOST_TRANS_DISP missing for G_HOST_TRANS.TRANS_ID: " + gHostTrans.getTransId(), logs);
            return null;
        }

        try {
            session = sessionFactoryORA.openSession();
            remainingQty = riPoDistribution != null? riPoDistribution.getQtyOpen(): BigDecimal.ZERO;
            for (GHostTransDisp gHostTransDisp : gHostTransDispList) {
                try {
                    if(BigDecimal.ZERO.compareTo(remainingQty) < 0) {
                        if (remainingQty.compareTo(gHostTransDisp.getQuantity()) >= 0) {
                            remainingQty = remainingQty.subtract(gHostTransDisp.getQuantity());
                        } else {
                            GHostTransDisp newGHostTransDisp = new GHostTransDisp();
                            copyProperties(gHostTransDisp, newGHostTransDisp);
                            newGHostTransDisp.setQuantity(newGHostTransDisp.getQuantity().subtract(remainingQty));
                            gHostTransDisp.setQuantity(remainingQty);
                            newGHostTransDispList.add(newGHostTransDisp);
                            remainingQty = BigDecimal.ZERO;
                        }
                        Long transactionInterfaceId = null;
                        boolean containsSerialNumber = !isNullorEmpty(gHostTransDisp.getSerialNum());
                        boolean containsExpirationDate = gHostTransDisp.getShelfLifeExpire() != null;
                        boolean containsLotCode = !isNullorEmpty(gHostTransDisp.getLotCode());

                        if (containsSerialNumber) {
                            Object resultField = getFieldFromTipQaItemMasterVByGHostTrans(agentInfo, "SERIAL_NUMBER_CONTROL_CODE", gHostTrans,
                                    orgId, sessionFactoryORA, logId, logs);
                            Long serialNumberControlCode = (notNull(resultField)) ? ((BigDecimal) resultField).longValue() : null;
                            if (notNull(serialNumberControlCode) && serialNumberControlCode != 1L) {
                                transactionInterfaceId = performSerialNumberDeliverTransaction(agentInfo, gHostTrans, gHostTransDisp, orgId, interfaceTransactionId,
                                        sessionFactoryORA, logId, logs, now);
                            } else {
                                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                        gHostTrans.getPartNumber() + " is not Serialized in Oracle Inventory Organization " + gHostTrans.getWarehouse()
                                                + ". Serial Number " + gHostTransDisp.getSerialNum() + " supressed", logs);
                                gHostTransDispSuccess = false;
                            }
                        }

                        Boolean insertLotNumber = true;
                        Boolean insertLotExpirationDate = true;

                        String traceByShelfLife = null;

                        if (containsExpirationDate) {
                            Object resultField = getFieldFromTipQaItemMasterVByGHostTrans(agentInfo, "TRACE_BY_SHELF_LIFE", gHostTrans, orgId,
                                    sessionFactoryORA, logId, logs);
                            traceByShelfLife = (notNull(resultField)) ? ((String) resultField) : null;

                        }
                        if (!notNull(traceByShelfLife) || ("F").equals(traceByShelfLife)) {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    gHostTrans.getPartNumber() + " is not Shelf Life Traceable in Oracle Inventory Organization " + gHostTrans.getWarehouse()
                                            + ". Shelf Life Expiration Date supressed for " + gHostTransDisp.getQaOrderNumber(), logs);
                            insertLotExpirationDate = false;
                        }

                        boolean useReceiverNumberAsLotCode = getGBusinessUnit(gHostTrans.getBusinessUnit()).getReceiverAsLotCode().equals("T");
                        String traceByLotCode = null;

                        if (useReceiverNumberAsLotCode) {
                            traceByLotCode = (notNull(gHostTransDisp.getQaOrderNumber())) ? (gHostTransDisp.getQaOrderNumber()) : null;
                        } else {
                            if (containsLotCode) {
                                Object resultField = getFieldFromTipQaItemMasterVByGHostTrans(agentInfo, "TRACE_BY_LOT_CODE", gHostTrans, orgId,
                                        sessionFactoryORA, logId, logs);
                                traceByLotCode = (notNull(resultField)) ? ((String) resultField) : null;
                            }
                        }
                        if (!notNull(traceByLotCode) || ("F").equals(traceByLotCode)) {
                            insertLotNumber = false;
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    gHostTrans.getPartNumber() + " is not Lot Code Traceable in Oracle Inventory Organization " + gHostTrans.getWarehouse()
                                            + ". Lot Code supressed for " + gHostTransDisp.getQaOrderNumber(), logs);
                            gHostTransDispSuccess = false;
                        }

                        if (insertLotNumber) {
                            gHostTransDispSuccess &= performLotCodeDeliverTransaction(agentInfo, insertLotNumber, insertLotExpirationDate, gHostTrans, gHostTransDisp, orgId,
                                    (containsLotCode && containsSerialNumber && transactionInterfaceId != 0L) ? transactionInterfaceId : null,
                                    interfaceTransactionId, sessionFactoryORA, logId, logs);
                        }
//                        response = true;
                    } else {
                        newGHostTransDispList.add(gHostTransDisp);
                    }

                } catch (Exception e) {
                    logger.error("InterfaceTipQaToOracleDAO.processLotSnTraceableDeliveryEnabled Exception[2019] ", e);
                    if (isHostConnectionFailed(e)) {
                        throw e;
                    }
                    gHostTransDisp.setTranstat("E");
                    gHostTransDisp.setDateModified(now);
                    gHostTransDispDAO.saveOrUpdateGHostTrans(gHostTransDisp, false);
                    String stackTrace = AgentUtil.getStackTraceMessage(e);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Receiver Number: " + gHostTrans.getQaOrderNumber() + ", Transaction Type: DELIVER"
                                    + ", Host Order Number: " + gHostTrans.getHostOrderNumber()
                                    + ", Error Message: " + e.getMessage(), logs, stackTrace);

                }
                gHostTransDisp.setTranstat(gHostTransDispSuccess ? "C" : "E");
                gHostTransDisp.setDateModified(now);
                gHostTransDispDAO.saveOrUpdateGHostTrans(gHostTransDisp, false);
            }
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return newGHostTransDispList;
    }

    public GHostTransDeliver getTransDeliverByTransId(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Long logId, List<AgentLogDTO> logs) throws Exception {
        Session session = null;
        GHostTransDeliver response = new GHostTransDeliver();
        List<Object> parameters = new ArrayList<>();
        try {
            session = sessionFactory.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT * FROM G_HOST_TRANS_DELIVER WHERE TRANSTAT = 'W' ");
            sql.append(" AND PARENT_TRANSACTION_ID = ");
            addSqlValue(sql, gHostTrans.getHostOrderNumber(), false, parameters);
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            bindParameters(sqlQuery, parameters);
            sqlQuery.addEntity(GHostTransDeliver.class);
            List<GHostTransDeliver> queryResult = (List<GHostTransDeliver>) sqlQuery.list();
            if (queryResult.size() > 0) {
                response = queryResult.get(0);
            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getTransDeliverByTransId Exception[2055] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public GHostTransDeliver getTransDeliverByTransIdandBusinessUnit(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Long logId, List<AgentLogDTO> logs) throws Exception {
        Session session = null;
        GHostTransDeliver response = new GHostTransDeliver();
        try {
            session = sessionFactory.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT * FROM G_HOST_TRANS_DELIVER WHERE TRANSTAT = 'W' ");
            sql.append(" AND PARENT_TRANSACTION_ID = :parentTransactionID");
            sql.append(" AND BUSINESS_UNIT = :businessUnit");

            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameter("parentTransactionID", Long.parseLong(gHostTrans.getHostOrderNumber()));
            sqlQuery.setParameter("businessUnit", gHostTrans.getBusinessUnit());
            sqlQuery.addEntity(GHostTransDeliver.class);

            List<GHostTransDeliver> queryResult = (List<GHostTransDeliver>) sqlQuery.list();
            if (queryResult != null && queryResult.size() > 0) {
                response = queryResult.get(0);
            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getTransDeliverByTransIdandBusinessUnit Exception[2085] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public Long getTransactionIdForCorrections(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Session sessionOra,
                                               Long logId, List<AgentLogDTO> logs) throws Exception {
        Long response = null;
        List<Object> parameters = new ArrayList<>();
        try {
            StringBuilder sql = new StringBuilder(1024);
            Long interfaceTransactionId = null;
            GHostTransDeliver gHostTransDeliver = getTransDeliverByTransIdandBusinessUnit(agentInfo, gHostTrans, logId, logs);
            if (notNull(gHostTransDeliver.getInterfaceTransactionId())) {
                interfaceTransactionId = gHostTransDeliver.getInterfaceTransactionId().longValue();
            }
            if(interfaceTransactionId != null) {
                sql.append(" SELECT TRANSACTION_ID ");
                sql.append(" FROM APPS.RCV_TRANSACTIONS ");
                sql.append(" WHERE INTERFACE_TRANSACTION_ID = ");
                addSqlValue(sql, interfaceTransactionId, false, parameters);

                NativeQuery sqlQuery = sessionOra.createNativeQuery(sql.toString());
                bindParameters(sqlQuery, parameters);
                List<Object> queryResult = sqlQuery.list();

                if (queryResult != null && !queryResult.isEmpty()) {
                    Number result = (Number) queryResult.get(0);
                    response = result.longValue();
                }
            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getTransactionIdForCorrections Exception[2120] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        }
        return response;
    }

    public List<BigDecimal> getNegativeValues(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Long logId, List<AgentLogDTO> logs) throws Exception {
        List<BigDecimal> response = new ArrayList<>();
        try {
            if (gHostTrans.getQtyAccepted().longValue() < 0L) {response.add(gHostTrans.getQtyAccepted());}
            if (gHostTrans.getQtyRejected().longValue() < 0L) {response.add(gHostTrans.getQtyRejected());}
            if (gHostTrans.getQtyScrap().longValue() < 0L) {response.add(gHostTrans.getQtyScrap());}
            if (gHostTrans.getQtyMrb().longValue() < 0L) {response.add(gHostTrans.getQtyMrb());}
            if (gHostTrans.getQtyDestroyed().longValue() < 0L) {response.add(gHostTrans.getQtyDestroyed());}
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getNegativeValues Exception[2139] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        }
        return response;
    }

    public Long insertIntoRcvTransInterfaceForCorrections(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Long negativeValue, Long orgId, Long logId,
                                                          List<AgentLogDTO> logs, SessionFactory sessionFactoryORA) throws Exception {
        Long response = null;
        Session session = null;
        Transaction tx = null;
        List<Object> parameters = new ArrayList<>();
        try {
            session = sessionFactoryORA.openSession();
            tx = session.beginTransaction();
            StringBuilder sql = new StringBuilder(2000);
            Long nextSequence = getNextSequenceFromPoRcvInterface(agentInfo, session, logId, logs);
            List<BigDecimal> tipQaReceiverValues = getTipQaReceiverValues(agentInfo, gHostTrans, orgId, sessionFactoryORA, logId, logs);
            Long transactionOwner = getTransactionOwner(agentInfo);

            /*header, line, location*/
            Long headerId = (notNull(tipQaReceiverValues.get(0))) ? (tipQaReceiverValues.get(0).longValue()) : null;
            Long lineId = (notNull(tipQaReceiverValues.get(1))) ? (tipQaReceiverValues.get(1).longValue()) : null;
            Long locationId = (notNull(tipQaReceiverValues.get(2))) ? (tipQaReceiverValues.get(2).longValue()) : null;

            sql.append(" INSERT INTO APPS.RCV_TRANSACTIONS_INTERFACE ( ");
            sql.append(" INTERFACE_TRANSACTION_ID, PARENT_TRANSACTION_ID, TRANSACTION_TYPE, INSPECTION_STATUS_CODE, ");
            sql.append(" LAST_UPDATE_DATE, LAST_UPDATED_BY, CREATION_DATE, CREATED_BY, LAST_UPDATE_LOGIN, TRANSACTION_DATE, ");
            sql.append(" PROCESSING_STATUS_CODE, PROCESSING_MODE_CODE, TRANSACTION_STATUS_CODE, INTERFACE_SOURCE_CODE, ");
            sql.append(" AUTO_TRANSACT_CODE, RECEIPT_SOURCE_CODE, TO_ORGANIZATION_ID, SOURCE_DOCUMENT_CODE, ");
            sql.append(" PO_HEADER_ID, PO_LINE_ID, PO_LINE_LOCATION_ID, DESTINATION_TYPE_CODE, VALIDATION_FLAG, QUANTITY");
            sql.append(" ) ");
            sql.append(" VALUES ( ");
            addSqlValue(sql, nextSequence, true, parameters);
            addSqlValue(sql, gHostTrans.getHostOrderNumber(), true, parameters);
            sql.append(" 'CORRECT', 'CORRECT', SYSDATE, ");
            addSqlValue(sql, transactionOwner, true, parameters);
            sql.append(" SYSDATE, ");
            addSqlValue(sql, transactionOwner, true, parameters);
            addSqlValue(sql, transactionOwner, true, parameters);
            sql.append(" SYSDATE, 'PENDING', 'BATCH', 'PENDING', ");
            sql.append(" 'RCV', 'RECEIVE', 'VENDOR', ");
            addSqlValue(sql, orgId, true, parameters);
            sql.append(" 'PO', ");
            addSqlValue(sql, headerId, true, parameters);
            addSqlValue(sql, lineId, true, parameters);
            addSqlValue(sql, locationId, true, parameters);
            sql.append(" 'RECEIVING', 'Y', ");
            addSqlValue(sql, negativeValue, false, parameters);
            sql.append(" ) ");

            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            bindParameters(sqlQuery, parameters);
            sqlQuery.executeUpdate();

            response = nextSequence;
            tx.commit();
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                    "GHostTrans record: Transaction Type: CORRECT, Quantity: " + negativeValue + " Host Order Number: "
                            + gHostTrans.getHostOrderNumber() + "Transaction Time: " + LocalDateTime.now(), logs);
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.insertIntoRcvTransInterfaceForCorrections Exception[2194] ", e);
            tx.rollback();
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "GHostTrans record: Transaction Type: CORRECT, Quantity: " + negativeValue + " Host Order Number: "
                            + gHostTrans.getHostOrderNumber() + "Error: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public GHostTrans getNextGHostTransByTransId(AgentInfoDTO agentInfo, Long transId, Long logId, List<AgentLogDTO> logs) throws Exception {
        GHostTrans response = new GHostTrans();
        Session session = null;
        List<Object> parameters = new ArrayList<>();
        try {
            session = sessionFactory.getCurrentSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT * FROM G_HOST_TRANS WHERE TRANS_ID > ");
            addSqlValue(sql, transId, false, parameters);
            sql.append(" AND BUSINESS_UNIT = ");
            addSqlValue(sql, agentInfo.getBusinessUnit(), false, parameters);
            sql.append(" ORDER BY TRANS_ID ");

            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            bindParameters(sqlQuery, parameters);
            sqlQuery.addEntity(GHostTrans.class);
            List<GHostTrans> queryResult = (List<GHostTrans>) sqlQuery.list();
            if (queryResult.size() > 0) {
                response = queryResult.get(0);
            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getNextGHostTransByTransId Exception[2225] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {

        }
        return response;
    }

    public String getAcceptRejectBasedOnQtyValues(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Long logId, List<AgentLogDTO> logs) {
        String acceptOrReject = null;
        try {
            boolean accept = false;
            if (notNull(gHostTrans.getQtyAccepted())) {
                accept |= (gHostTrans.getQtyAccepted().longValue() >= 0L);
            }
            if (notNull(gHostTrans.getQtyDestroyed())) {
                accept |= (gHostTrans.getQtyDestroyed().longValue() >= 0L);
            }
            acceptOrReject = (accept ? "ACCEPT" : "REJECT");
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getAcceptRejectBasedOnQtyValues Exception[2247] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        }
        return acceptOrReject;
    }

    public Boolean insertIntoGHostTransDeliverForCorrections(AgentInfoDTO agentInfo, GHostTrans gHostTrans, Long interfaceTransId,
                                                             Long orgId, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        Transaction tx = null;
        List<Object> parameters = new ArrayList<>();
        try {
            if (interfaceTransId == null) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Insert failed: can't insert NULL", logs);
                return false;
            }
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            StringBuilder sql = new StringBuilder(1024);

            GHostTransDeliver gHostTransDeliver = getTransDeliverByTransId(agentInfo, gHostTrans, logId, logs);
            Long transDeliverParentTransId = null;
            if (notNull(gHostTransDeliver.getInterfaceTransactionId())) {
                transDeliverParentTransId = gHostTransDeliver.getInterfaceTransactionId().longValue();
            }

            GHostTrans nextGHostTrans = getNextGHostTransByTransId(agentInfo, gHostTrans.getTransId(), logId, logs);
            String acceptOrReject = getAcceptRejectBasedOnQtyValues(agentInfo, nextGHostTrans, logId, logs);

            sql.append(" INSERT INTO G_HOST_TRANS_DELIVER ( ");
            sql.append(" G_HOST_TRANS_ID, INTERFACE_TRANSACTION_ID, ORGANIZATION_ID, GROUP_ID, TRANSACTION_TYPE, ");
            sql.append(" BUSINESS_UNIT, TRANSTAT, PARENT_TRANSACTION_ID, QA_ORDER_NUMBER, HOST_ORDER_NUMBER ) ");
            sql.append(" VALUES ( ");
            addSqlValue(sql, gHostTrans.getTransId(), true, parameters);
            addSqlValue(sql, interfaceTransId, true, parameters);
            addSqlValue(sql, orgId, true, parameters);
            sql.append(" -1, ");
            addSqlValue(sql, acceptOrReject, true, parameters);
            addSqlValue(sql, gHostTrans.getBusinessUnit(), true, parameters);
            sql.append(" 'W', ");
            addSqlValue(sql, transDeliverParentTransId, true, parameters);
            addSqlValue(sql, gHostTrans.getQaOrderNumber(), true, parameters);
            addSqlValue(sql, gHostTrans.getHostOrderNumber(), false, parameters);
            sql.append(" ) ");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            bindParameters(sqlQuery, parameters);
            sqlQuery.executeUpdate();
            tx.commit();
            response = true;
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.insertIntoGHostTransDeliverForCorrections Exception[2299] ", e);
            tx.rollback();
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public Long getPriorTransactionId(AgentInfoDTO agentInfo, Long transId, Session session, Session sessionOra,
                                      Long logId, List<AgentLogDTO> logs) throws Exception {
        Long response = null;
        List<Object> parameters = new ArrayList<>();
        try {
            Long interfaceTransId = null;
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT INTERFACE_TRANSACTION_ID FROM G_HOST_TRANS_DELIVER WHERE TRANSTAT = 'C' and G_HOST_TRANS_ID = ");
            addSqlValue(sql, transId, false, parameters);
            Session session2 = sessionFactory.getCurrentSession();
            NativeQuery sqlQuery = session2.createNativeQuery(sql.toString());
            List<Object[]> queryResult = sqlQuery.list();
            if (queryResult.size() > 0) {
                interfaceTransId = ((BigDecimal) queryResult.get(0)[0]).longValue();
            }
            sql.delete(0, sql.length());
            sql.append(" SELECT TRANSACTION_ID FROM APPS.RCV_TRANSACTIONS WHERE INTERFACE_TRANSACTION_ID = ");
            addSqlValue(sql, interfaceTransId, false, parameters);

            NativeQuery sqlQueryOra = sessionOra.createNativeQuery(sql.toString());
            bindParameters(sqlQueryOra, parameters);
            queryResult = sqlQueryOra.list();
            if (queryResult.size() > 0) {
                response = ((BigDecimal) queryResult.get(0)[0]).longValue();
            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getPriorTransactionId Exception[2335] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo,logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {

        }
        return response;
    }

    public Long performAcceptRejectForCorrection(AgentInfoDTO agentInfo, GHostTrans gHostTrans, GHostTrans nextGHostTrans, Long qtyValue, Long orgId,
                                                    Long logId, SessionFactory sessionFactoryORA, List<AgentLogDTO> logs) throws Exception {
        Long response = null;
        Session session = null;
        Transaction tx = null;
        List<Object> parameters = new ArrayList<>();
        try {
            session = sessionFactoryORA.openSession();
            tx = session.beginTransaction();
            Long nextSequence = getNextSequenceFromPoRcvInterface(agentInfo, session, logId, logs);
            String acceptReject = getAcceptRejectBasedOnQtyValues(agentInfo, gHostTrans, logId, logs);
            List<BigDecimal> tipQaReceiverValues = getTipQaReceiverValues(agentInfo, gHostTrans, logId, sessionFactoryORA, logId, logs);
            Long transactionOwner = getTransactionOwner(agentInfo);

            /*header, line, location*/
            Long headerId = ((notNull(tipQaReceiverValues.get(0))) ? (tipQaReceiverValues.get(0).longValue()) : null);
            Long lineId = ((notNull(tipQaReceiverValues.get(1))) ? (tipQaReceiverValues.get(1).longValue()) : null);
            Long locationId = ((notNull(tipQaReceiverValues.get(2))) ? (tipQaReceiverValues.get(2).longValue()) : null);

            StringBuilder sql = new StringBuilder(1024);
            sql.append(" INSERT INTO APPS.RCV_TRANSACTIONS_INTERFACE ( ");
            sql.append(" INTERFACE_TRANSACTION_ID, PARENT_TRANSACTION_ID, TRANSACTION_TYPE, INSPECTION_STATUS_CODE, LAST_UPDATE_DATE, ");
            sql.append(" LAST_UPDATED_BY, CREATION_DATE, CREATED_BY, LAST_UPDATE_LOGIN, TRANSACTION_DATE, PROCESSING_STATUS_CODE, ");
            sql.append(" PROCESSING_MODE_CODE, TRANSACTION_STATUS_CODE, INTERFACE_SOURCE_CODE, AUTO_TRANSACT_CODE, RECEIPT_SOURCE_CODE, TO_ORGANIZATION_ID, SOURCE_DOCUMENT_CODE, ");
            sql.append(" PO_HEADER_ID, PO_LINE_ID, PO_LINE_LOCATION_ID, DESTINATION_TYPE_CODE, VALIDATION_FLAG, QUANTITY ) ");

            sql.append(" VALUES ( ");
            addSqlValue(sql, nextSequence, true, parameters);
            addSqlValue(sql, nextGHostTrans.getHostOrderNumber(), true, parameters);
            addSqlValue(sql, acceptReject, true, parameters);
            addSqlValue(sql, acceptReject, true, parameters);
            sql.append(" SYSDATE, ");
            addSqlValue(sql, transactionOwner, true, parameters);
            sql.append(" SYSDATE, ");
            addSqlValue(sql, transactionOwner, true, parameters);
            addSqlValue(sql, transactionOwner, true, parameters);
            sql.append(" SYSDATE, 'PENDING', 'BATCH', 'PENDING', 'RCV', 'RECEIVE', 'VENDOR', ");
            /*header, line, location*/
            addSqlValue(sql, locationId, true, parameters);
            sql.append(" 'PO', ");
            addSqlValue(sql, headerId, true, parameters);
            addSqlValue(sql, lineId, true, parameters);
            addSqlValue(sql, locationId, true, parameters);
            sql.append(" 'RECEIVING', 'Y', ");
            addSqlValue(sql, qtyValue, false, parameters);
            sql.append(" ) ");

            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            bindParameters(sqlQuery, parameters);
            sqlQuery.executeUpdate();

            tx.commit();
            response = nextSequence;
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.performAcceptRejectForCorrection Exception[2391] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public List<Long> getGHostTransQtyPositiveValues(GHostTrans gHostTrans) {
        List<Long> response = new ArrayList<>();
        if (gHostTrans != null) {
            if (notNull(gHostTrans.getQtyAccepted()) && gHostTrans.getQtyAccepted().longValue() >= 0L) {
                response.add(gHostTrans.getQtyAccepted().longValue());
            }
            if (notNull(gHostTrans.getQtyRejected()) && gHostTrans.getQtyRejected().longValue() >= 0L) {
                response.add(gHostTrans.getQtyRejected().longValue());
            }
            if (notNull(gHostTrans.getQtyScrap()) && gHostTrans.getQtyScrap().longValue() >= 0L) {
                response.add(gHostTrans.getQtyScrap().longValue());
            }
            if (notNull(gHostTrans.getQtyMrb()) && gHostTrans.getQtyMrb().longValue() >= 0L) {
                response.add(gHostTrans.getQtyMrb().longValue());
            }
            if (notNull(gHostTrans.getQtyDestroyed()) && gHostTrans.getQtyDestroyed().longValue() >= 0L) {
                response.add(gHostTrans.getQtyDestroyed().longValue());
            }
        }
        return response;
    }

    public Boolean insertIntoGHostTransDeliver(AgentInfoDTO agentInfo, GHostTrans record, Long interfaceTransId, Long orgId, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        List<Object> parameters = new ArrayList<>();
        try {
            session = sessionFactory.getCurrentSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" INSERT INTO G_HOST_TRANS_DELIVER ( ");
            sql.append(" G_HOST_TRANS_ID, INTERFACE_TRANSACTION_ID, ORGANIZATION_ID, GROUP_ID, TRANSACTION_TYPE, BUSINESS_UNIT, ");
            sql.append(" TRANSTAT, PARENT_TRANSACTION_ID, NCNUMBER, QA_ORDER_NUMBER, HOST_ORDER_NUMBER ) ");
            sql.append(" VALUES ( ");
            addSqlValue(sql, record.getTransId(), true, parameters);
            addSqlValue(sql, interfaceTransId, true, parameters);
            addSqlValue(sql, orgId, true, parameters);
            sql.append(" -1, ");
            addSqlValue(sql, getAcceptRejectBasedOnQtyValues(agentInfo, record, logId, logs), true, parameters);
            addSqlValue(sql, record.getBusinessUnit(), true, parameters);
            sql.append(" 'W', ");
            addSqlValue(sql, record.getHostOrderNumber(), true, parameters);
            addSqlValue(sql, record.getNcnumber(), true, parameters);
            addSqlValue(sql, record.getQaOrderNumber(), true, parameters);
            addSqlValue(sql, record.getHostOrderNumber(), false, parameters);
            sql.append(" ) ");

            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            bindParameters(sqlQuery, parameters);
            sqlQuery.executeUpdate();
            response = true;
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.insertIntoGHostTransDeliver Exception[2452] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut: " + e.getMessage(), logs, stackTrace);
        } finally {

        }
        return response;
    }

    public Boolean processReceiverOutCorrections(List<GHostTrans> gHostTrans, Long orgId, Long logId, AgentInfoDTO agentInfo,
                                                 SessionFactory sessionFactoryORA, List<AgentLogDTO> logs, Date now) throws Exception {
        Boolean response = false;
        Session sessionOra = null;
        Session session = sessionFactory.openSession();
        Transaction tx = null;

        try {
            sessionOra = sessionFactoryORA.openSession();
            tx = sessionOra.beginTransaction();
            List<String> dontProcessWithHostOrdNumber = new ArrayList<>();
            for (GHostTrans record: gHostTrans) {
                /*Process only for negative quantity rows*/
                if (anyQtyHasNegativeValue(agentInfo, record, logId, logs)) {
                    if (dontProcessWithHostOrdNumber.indexOf(record.getHostOrderNumber()) != -1
                            && "P".equals(record.getTranstat())) {
                        continue;
                    }
                    Long transactinoId = getTransactionIdForCorrections(agentInfo, record, sessionOra, logId, logs);
                    GHostTransDeliver gHostTransDeliver = getTransDeliverByTransIdandBusinessUnit(agentInfo, record, logId, logs);
                    if (transactinoId == null) {
                        if ("P".equals(record.getTranstat())) {
                            dontProcessWithHostOrdNumber.add(record.getHostOrderNumber());
                        }
                        record.setTranstat("P");
                        record.setDateModified(now);
                        gHostTransDAO.saveOrUpdateGHostTrans(record, false);
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Waiting for pending dependent parent oracle interface transactions to process before proceeding; "
                                + "INTERFACE_TRANSACTION_ID = " + record.getHostOrderNumber(), logs);
                    } else {
                        List<BigDecimal> negativeValues = getNegativeValues(agentInfo, record, logId, logs);
                        Boolean success = true;
                        for (int i = 0; i < negativeValues.size(); i++) {
                            Long interfaceTransId = insertIntoRcvTransInterfaceForCorrections(agentInfo, record, negativeValues.get(i).longValue(),
                                    orgId, logId, logs, sessionFactoryORA);
                            success &= (notNull(interfaceTransId));
                            if (notNull(interfaceTransId)) {
                                GHostTrans nextGHostTrans = getNextGHostTransByTransId(agentInfo, record.getTransId(), logId, logs);
                                if(nextGHostTrans.getGHostTransPk() > 0L){
                                    nextGHostTrans.setTranstat("P");
                                    nextGHostTrans.setDateModified(now);
                                    gHostTransDAO.saveOrUpdateGHostTrans(nextGHostTrans, false);
                                }

                                gHostTransDeliver.setTranstat("E");
                                if (notNull(gHostTransDeliver.getGHostTransDeliverPk())
                                    && (gHostTransDeliver.getGHostTransDeliverPk() > 0)) {
                                    gHostTransDeliverDAO.saveOrUpdateGHostTransDeliver(gHostTransDeliver, false);
                                }

                                insertIntoGHostTransDeliverForCorrections(agentInfo, record, interfaceTransId, orgId, logId, logs);

                                Long priorCheckedTransactionId = getPriorTransactionId(agentInfo, nextGHostTrans.getTransId(), session, sessionOra,
                                        logId, logs);
                                if (notNull(priorCheckedTransactionId)) {
                                    List<Long> positiveValues = getGHostTransQtyPositiveValues(record);
                                    Boolean acceptRejectSuccess = true;
                                    for (Long qtyValue: positiveValues) {
                                        interfaceTransId = performAcceptRejectForCorrection(agentInfo, record, nextGHostTrans, qtyValue,
                                                orgId,logId, sessionFactoryORA, logs);
                                        acceptRejectSuccess &= (notNull(interfaceTransId));
                                        if (notNull(interfaceTransId)) {
                                            insertIntoGHostTransDeliver(agentInfo, record, interfaceTransId, orgId, logId, logs);
                                        }
                                    }
                                    if (acceptRejectSuccess) {
                                        record.setTranstat("C");
                                        record.setDateModified(now);
                                        gHostTransDAO.saveOrUpdateGHostTrans(record, false);

                                        gHostTransDeliver.setTranstat("C");
                                        if (notNull(gHostTransDeliver.getGHostTransDeliverPk())
                                                && (gHostTransDeliver.getGHostTransDeliverPk() > 0)) {
                                            gHostTransDeliverDAO.saveOrUpdateGHostTransDeliver(gHostTransDeliver, false);
                                        }
                                    }
                                }
                            }
                        }

                        record.setTranstat(success ? "C" : "E");
                        record.setDateModified(now);
                        gHostTransDAO.saveOrUpdateGHostTrans(record, false);
                    }
                }
            }
            tx.commit();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.processReceiverOutCorrections Exception[2546] ", e);
            tx.rollback();
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in receiverOut", logs, stackTrace);
        } finally {

            if (sessionOra != null) {
                sessionOra.close();
            }
        }
        return response;
    }

    public Boolean processAgentReceiverOut(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<GHostTrans> gHostTrans = new ArrayList<>();
        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        Session session = null;
        int transactionOption = agentInfo.getInterfaceOptions().getQAToOracleOptionsData().transactionOption;
        Date now = dateUtils.getCurrentUTCDate();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            session = sessionFactoryORA.openSession();
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ReceiverOut Agent", logs);

            List<Object[]> orgCodeToOrgIdMap = getOrgCodeToOrgIdMap(agentInfo, session, logId, logs);

            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            List<String> buList = new ArrayList<>();
            buList.add(gBusinessUnit.getBusinessUnit());
            buList.add(gBusinessUnit.getParentBu());
            gHostTrans = getGHostTransRecordsForReceiverOut(agentInfo, "RI", "R", logId, logs, agentInfo.getBusinessUnit());
            if (groupIdByReceiverNumMap == null) {
                groupIdByReceiverNumMap = new HashMap<>();
            }
            groupIdByReceiverNumMap.clear();
            List<GHostTrans> gHostTransCurrentItem = new ArrayList<>();
            if(gHostTrans != null) {
                agentRecordProcessCount = gHostTrans.size();
            }
            for (GHostTrans gHostTransItem : gHostTrans) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Host Transaction - Trans Id: " + gHostTransItem.getTransId() + ", QA Order Number: " + gHostTransItem.getQaOrderNumber();

                Long orgId = getOrgIdFromMap(orgCodeToOrgIdMap, agentInfo, gHostTransItem.getHostOrganization(), logId, logs);
                List<GHostTrans> gHostTransCurrentItemList = getAllGHostTransForReceiver(gHostTransItem, buList);
                gHostTransCurrentItem.addAll(gHostTransCurrentItemList);

                if (transactionOption == 0 && gHostTransItem.getQtyMrb() != null && (gHostTransItem.getQtyMrb().longValue() > 0 || gHostTransItem.getQtyMrb().longValue() < 0)) {
                    //No need to process GHostTransRecord with MRB qty (MRB on hold)
                    //Expectation is to have each row with unique disposition. One row can not have multiple disposition such as ACCEPT/MRB
                    gHostTransItem.setTranstat("C");
                    gHostTransItem.setDateModified(now);
                    gHostTransDAO.saveOrUpdateGHostTrans(gHostTransItem, false);
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Skipping MRB disposition transactions", logs);
                } else if ((transactionOption == 1 || (transactionOption == 0) )
                        && !anyQtyHasNegativeValue(agentInfo, gHostTransItem, logId, logs)) {
                    processDeliveryDisable(gHostTransCurrentItem, orgId, sessionFactoryORA, logId, true, agentInfo, logs, now);
                } else if ((transactionOption == 2)) {
                    processDeliveryEnable(gHostTransCurrentItem, orgId, true, sessionFactoryORA, logId, agentInfo, logs, now);
                }
                gHostTransCurrentItem.clear();
            }

            gHostTrans = getGHostTransRecordsForReceiverOut(agentInfo, "RI", "P", logId, logs, agentInfo.getBusinessUnit());
            gHostTrans.addAll(getGHostTransRecordsForReceiverOut(agentInfo, "RI", "R", logId, logs, agentInfo.getBusinessUnit()));
            Collections.sort(gHostTrans, (a, b)-> {
                int swapStatus = 0;
                try {
                    boolean firstElementhasNegetiveValue = anyQtyHasNegativeValue(agentInfo, a, logId, logs);
                    boolean secondElementhasNegetiveValue = anyQtyHasNegativeValue(agentInfo, b, logId, logs);
                    if(firstElementhasNegetiveValue == secondElementhasNegetiveValue) {
                        swapStatus =  0;
                    }
                    if(firstElementhasNegetiveValue) {
                        swapStatus =  -1;
                    }
                    if(secondElementhasNegetiveValue) {
                        swapStatus =  1;
                    }
                } catch (Exception e) {
                    e.printStackTrace();
                }
                return swapStatus;
            });

            for (GHostTrans gHostTransItemForCorrection : gHostTrans) {
                if (!anyQtyHasNegativeValue(agentInfo, gHostTransItemForCorrection, logId, logs) && "R".equals(gHostTransItemForCorrection.getTranstat())) {
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "Skipping process as Material Transaction and Oracle Transaction is not set correctly", logs);
                    gHostTransItemForCorrection.setTranstat("C");
                    gHostTransItemForCorrection.setDateModified(now);
                    gHostTransDAO.saveOrUpdateGHostTrans(gHostTransItemForCorrection, false);
                }
                Long orgId = getOrgIdFromMap(orgCodeToOrgIdMap, agentInfo, gHostTransItemForCorrection.getWarehouse(), logId, logs);
                gHostTransCurrentItem.add(gHostTransItemForCorrection);
                processReceiverOutCorrections(gHostTransCurrentItem, orgId, logId, agentInfo, sessionFactoryORA, logs, now);

            }
            response = true;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceTipQaToOracleDAO.processAgentReceiverOut", uniqueIdentifier, interfaceAgentLogDTO);
            if (isHostConnectionFailed(e)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg(), logs);
                return false;
            }
        } finally {
            if (session != null) {
                session.close();
            }
            completeAgentLogForAgent(agentRecordProcessCount, interfaceAgentLogDTO);
        }
        return response;
    }

    public Long insertIntoWipMoveTransInterface(
            AgentInfoDTO agentInfo, Session sessionOra, GHostTrans record,long logId,
            List<AgentLogDTO> logs, boolean isLastOperation) throws Exception {
        Long response = null;
        Transaction tx = null;
        List<Object> parameters = new ArrayList<>();
        try {
            String interfaceTimeZoneid = getInterfaceTimeZoneId(agentInfo);
            Date gHostTransDateCompleted = dateUtils.convertTimeZone(record.getDateCompleted(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneid);
            tx = sessionOra.beginTransaction();

            boolean notNullFlag = false;
            Long transQty = 0L;
            if (notNull(record.getQtyAccepted())) {transQty += record.getQtyAccepted().longValue(); notNullFlag = true;}
            /**
             *  not to include [+ Scrap + Rejected]      -- Scrap/Rejected should not be used in transactions moving completions to inventory
             */
            //if (notNull(record.getQtyRejected())) {transQty += record.getQtyRejected().longValue(); notNullFlag = true;}
            //if (notNull(record.getQtyScrap())) {transQty += record.getQtyScrap().longValue(); notNullFlag = true;}
            if (!notNullFlag) {
                transQty = null;
            }

            StringBuilder sql = new StringBuilder(1024);
            sql.append(" INSERT INTO APPS.WIP_MOVE_TXN_INTERFACE ( ");
            sql.append(" CREATED_BY_NAME, LAST_UPDATE_DATE, LAST_UPDATED_BY_NAME, CREATION_DATE, PROCESS_PHASE, ");
            sql.append(" PROCESS_STATUS, ORGANIZATION_CODE, WIP_ENTITY_NAME, TRANSACTION_DATE, TRANSACTION_QUANTITY, ");
            sql.append(" TRANSACTION_UOM, TRANSACTION_TYPE, FM_OPERATION_SEQ_NUM, FM_INTRAOPERATION_STEP_TYPE ) ");
            sql.append(" VALUES ( ");
            //addSqlValue(sql, nextSequence, true);
            sql.append(" 'TIPQA', SYSDATE, 'TIPQA', ");
            addSqlValue(sql, gHostTransDateCompleted, true, parameters);
            sql.append(" 1, 1, ");
            addSqlValue(sql, record.getWarehouse(), true, parameters);
            addSqlValue(sql, record.getQaOrderNumber(), true, parameters);
            addSqlValue(sql, gHostTransDateCompleted, true, parameters);
            addSqlValue(sql, transQty, true, parameters);
            addSqlValue(sql, notNull(record.getInventoryUom()) ? record.getInventoryUom() : "Ea", true, parameters);

            if (isLastOperation) {
                sql.append(" 2, ");
            } else {
                sql.append(" 1, ");
            }

            addSqlValue(sql, record.getStepOrder(), true, parameters);
            sql.append(" 1 ");
            sql.append(" ) ");

            NativeQuery sqlQuery = sessionOra.createNativeQuery(sql.toString());
            bindParameters(sqlQuery, parameters);
            sqlQuery.executeUpdate();
            tx.commit();
            response = 0L; //Success
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Operation Added To interface: Interface Transaction ID " + record.getTransId()
                    + " for Work Order " + record.getQaOrderNumber()+ " Step Order " + record.getStepOrder(), logs);
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.insertIntoWipMoveTransInterface Exception[2694] ", e);
            //Adding this before rollback because transaction can not roll back when host connection is failed.
            if (isHostConnectionFailed(e)) {
                throw e;
            }
            if(tx != null) {
                tx.rollback();
            }
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in operationOut: " + e.getMessage(), logs, stackTrace);
        }
        return response;
    }
    Map<String,Integer> getHighestStepOrder(String BUSINESS_UNIT) {
        Session session = sessionFactory.getCurrentSession();
        Map<String, Integer> highestStepOrder = new HashMap<String, Integer>();
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT WORK_ORDER ,MAX(STEP_ORDER) FROM G_WORK_ORDER_OPERATION_STEPS " + getNolockString()
                + " WHERE  BUSINESS_UNIT = :BUSINESS_UNIT GROUP BY WORK_ORDER ");
        NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
        sqlQuery.setParameter("BUSINESS_UNIT",BUSINESS_UNIT);
        List<Object[]> listOfStepOrder = sqlQuery.list();
        for(Object[] stepOrder : listOfStepOrder) {
            highestStepOrder.put((String) stepOrder[0], Integer.parseInt(stepOrder[1].toString()));
        }
        return highestStepOrder;
    }

    private boolean canSendToHost(GHostTrans record) {
        return !isNullorEmpty(record.getQaOrderNumber()) && !isNull(record.getStepOrder()) &&
                ("SFE".equals(record.getModuleCode()) || (!isNull(record.getQtyAccepted()) && record.getQtyAccepted().compareTo(BigDecimal.ZERO) > 0 && !isNull(record.getDateCompleted())));
    }

    private boolean getIsHighesStepOrder(Integer stepOrderFromMap, Integer stepOrderFromGHost) {
        return isNull(stepOrderFromMap) || isNull(stepOrderFromGHost) ? false : stepOrderFromMap.equals(stepOrderFromGHost); //NOPMD
    }

    public Boolean processAgentOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        Session sessionOra = null;
        Session session = null;
        Date now = dateUtils.getCurrentUTCDate();
        int agentRecordProcessCount = 0;
        String uniqueIdentifier = "";

        try {
            sessionOra = sessionFactoryORA.openSession();
            session = sessionFactory.openSession();
            List<GHostTrans> gHostTrans = getGHostTransRecords(agentInfo, Arrays.asList("SFE", "IP", "SN"), "R", logId, logs);
            Map<String,Integer> hishestStepOrder = getHighestStepOrder(agentInfo.getBusinessUnit());
            Boolean isHighest = false;

            for (GHostTrans record: gHostTrans) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Operation Record: Interface Transaction ID " + record.getTransId() + ", Work Order " + record.getQaOrderNumber() + " Step Order " + record.getStepOrder();

                if (canSendToHost(record)) {
                    isHighest = getIsHighesStepOrder(hishestStepOrder.get(record.getQaOrderNumber()), record.getStepOrder().intValue());
                    Long interfaceTransId = insertIntoWipMoveTransInterface(agentInfo, sessionOra, record, logId, logs, isHighest);
                    record.setTranstat(notNull(interfaceTransId) ? "C" : "E");
                    if (notNull(interfaceTransId)) {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Processed " + record.getModuleCode() + " Operation Completion Record: Interface Transaction ID " + record.getTransId()
                                        + " for Work Order " + record.getQaOrderNumber()+ " Step Order " + record.getStepOrder(), logs);
                    } else {
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                record.getModuleCode() + "Operation Completion Record Failed: Interface Transaction ID " + record.getTransId()
                                        + " for Work Order " + record.getQaOrderNumber() + " Step Order " + record.getStepOrder(), logs);
                    }
                } else if (!isNull(record.getDateCompleted())) {
                   record.setTranstat("C");
                } else {
                    continue;
                }
                agentRecordProcessCount++;
                record.setDateModified(now);
                gHostTransDAO.saveOrUpdateGHostTrans(record, false);
            }

            gHostTrans = getGHostTransRecords(agentInfo, Arrays.asList("WO"), "R", logId, logs);
            for (GHostTrans record: gHostTrans) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                GWorkOrders gWorkOrders = gWorkOrderDAO.getWorkOrder(record.getQaOrderNumber(), record.getBusinessUnit());

                if ((notNull(gWorkOrders) && notNull(gWorkOrders.getCompletionSubinventory())) == false) {
                    record.setTranstat("E");
                    record.setDateModified(now);
                    gHostTransDAO.saveOrUpdateGHostTrans(record, false);
                }
            }
            response = true;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceTipQaToOracleDAO.processAgentOperation", uniqueIdentifier, interfaceAgentLogDTO);
            if (isHostConnectionFailed(e)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg(), logs);
                return false;
            }
        } finally {
            completeAgentLogForAgent(agentRecordProcessCount, interfaceAgentLogDTO);

            if (session != null) {
                session.close();
            }
            if (sessionOra != null) {
                sessionOra.close();
            }
        }
        return response;
    }

    public List<GHostTrans> getGHostTransRecordsForReceiverOut(AgentInfoDTO agentInfo, String moduleCode, String transStat, long logId, List<AgentLogDTO> logs, String businessUnit) throws Exception {
        List<GHostTrans> gHostTrans = new ArrayList<>();
        Session session = null;
        try {
            session = sessionFactory.getCurrentSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT * FROM G_HOST_TRANS ");
            sql.append(" WHERE (MODULE_CODE = :moduleCode AND TRANSTAT = :transtat) ");
            sql.append(" AND BUSINESS_UNIT = :businessUnit");
            sql.append(" ORDER BY TRANS_ID ");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameter("moduleCode", moduleCode);
            sqlQuery.setParameter("transtat", transStat);


            sqlQuery.setParameter("businessUnit", businessUnit);
            sqlQuery.addEntity(GHostTrans.class);
            gHostTrans = (List<GHostTrans>) sqlQuery.list();
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.getGHostTransRecordsForReceiverOut Exception[2796] ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Error in receiverOut : " + e.getMessage(), logs, stackTrace);
        } finally {

        }
        return gHostTrans;
    }

    private boolean checkWarehouseValidity(GWarehouse gWareHouse){
        boolean response = true;
//        response &= !isNullorEmpty(gWareHouse.getLocationAccept());
//        response &= !isNullorEmpty(gWareHouse.getLocationAcceptBin());
        response &= !isNullorEmpty(gWareHouse.getLocationReject());
        response &= !isNullorEmpty(gWareHouse.getLocationRejectBin());
        response &= !isNullorEmpty(gWareHouse.getLocationMrb());
        response &= !isNullorEmpty(gWareHouse.getLocationMrbBin());
        response &= !isNullorEmpty(gWareHouse.getLocationDit());
        response &= !isNullorEmpty(gWareHouse.getLocationDitBin());
        response &= !isNullorEmpty(gWareHouse.getLocationScrap());
        response &= !isNullorEmpty(gWareHouse.getLocationScrapBin());
        return response;
    }

    private List<GHostTrans> getAllGHostTransForReceiver(GHostTrans gHostTrans, List<String> businessUnits){
        List<GHostTrans> gHostTransCurrentItemList = new ArrayList<>();
        if("MULTIPLE".equals(gHostTrans.getHostOrderNumber())){
            List<SrReceiver> srReceiverListFOrGHostTrans = srReceiverDAO.getSrReceiverList(gHostTrans.getQaOrderNumber(), businessUnits);
            for(SrReceiver srReceiver: srReceiverListFOrGHostTrans){
                GHostTrans gHostTransToBeInserted = new GHostTrans();
                copyProperties(gHostTrans, gHostTransToBeInserted);
                gHostTransToBeInserted.setHostOrderNumber(srReceiver.getHostOrderNumber());
                gHostTransCurrentItemList.add(gHostTransToBeInserted);
            }
        }else{
            gHostTransCurrentItemList.add(gHostTrans);
        }
        return gHostTransCurrentItemList;
    }

    public String getOriginalHostOrderNumber(Session session, String hostOrderNumber) {
        StringBuilder sql = new StringBuilder();

        Boolean findNextParent = true;
        String parentTransactionID = "";

        sql.append(" SELECT PARENT_TRANSACTION_ID FROM APPS.RCV_TRANSACTIONS ");
        sql.append(" WHERE TRANSACTION_ID = :TRANSID ");
        NativeQuery query = session.createNativeQuery(sql.toString());

        Object parentTransactionResult;

        while (findNextParent) {
            query.setParameter("TRANSID", hostOrderNumber);

            parentTransactionResult = query.uniqueResult();
            if (parentTransactionResult != null) {
                parentTransactionID = parentTransactionResult.toString();
                if ("-1".equals(parentTransactionID)) {
                    findNextParent = false;
                } else {
                    hostOrderNumber = parentTransactionID;
                }
            } else {
                findNextParent = false;
            }
        }
        return hostOrderNumber;
    }

    private RiPoDistributions getRIPODistribFromInterface( Session session, String hostOrderNumber, Long poDistributionID) {
        RiPoDistributions riPoDistrib = null;

        if(!isNull(session)) {

            StringBuilder sql = new StringBuilder(1024);
            sql.append(" select LAST_UPDATE_DATE, ORGANIZATION_ID, HOST_ORDER_NUMBER, RECEIPT_NUM, ");
            sql.append(" RECEIVER_NUM, ORDER_NUMBER, RELEASE_NUM, ORDER_LINE,");
            sql.append(" SHIPMENT_NUM, PO_DISTRIBUTION_ID, PROJECT_ID, TASK_ID,");
            sql.append(" PROJECT, DISTRIBUTION_QTY, QUANTITY_DELIVERED ");
            sql.append(" from TIPQA_RECEIVER_DIST_V ");
            sql.append(" where HOST_ORDER_NUMBER = :hostOrderNumber ");
            sql.append(" AND PO_DISTRIBUTION_ID = :poDistributionID ");
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("hostOrderNumber", hostOrderNumber);
            query.setParameter("poDistributionID", poDistributionID);
            Object queryResult = query.uniqueResult();
            if (queryResult != null) {
                Object[] result = (Object[]) queryResult;

                riPoDistrib = new RiPoDistributions();
                riPoDistrib.setPoDistributionId(poDistributionID);
                riPoDistrib.setHostOrderNumber(hostOrderNumber);

                BigDecimal hostOrganization = (BigDecimal) result[1];
                riPoDistrib.setHostOrganization(hostOrganization.toString());

                riPoDistrib.setPoNumber((String) result[5]);
                riPoDistrib.setProject((String) result[12]);
                BigDecimal quantityOrdered = (BigDecimal) result[13];
                riPoDistrib.setQuantityOrdered(quantityOrdered);
                riPoDistrib.setQtyOpen(riPoDistrib.getQuantityOrdered());

                Number numberValue = ((Number) result[7]);
                riPoDistrib.setPoLine(isNull(numberValue) ? null : numberValue.longValue());

                numberValue = ((Number) result[10]);
                riPoDistrib.setProjectId(isNull(numberValue) ? 0L : numberValue.longValue());

                numberValue = ((Number) result[11]);
                riPoDistrib.setTaskId(isNull(numberValue) ? 0L : numberValue.longValue());

            }
        }
        return riPoDistrib;
    }

    public Long getTransactionOwner (AgentInfoDTO agentInfo) {
        return agentInfo.getInterfaceOptions().qaToOracleOptions.transactionOwner != null ?
                agentInfo.getInterfaceOptions().qaToOracleOptions.transactionOwner: -1L;
    }

    public boolean isRCVLotsInterfaceExist(AgentInfoDTO agentInfo, Session session, Long logId, List<AgentLogDTO> logs) throws Exception {
        try {
            StringBuilder sql = new StringBuilder(1024);
//            sql.append(" SELECT * FROM ALL_OBJECTS WHERE object_type IN ('TABLE','VIEW') AND object_name = 'RCV_LOTS_INTERFACE'");
            sql.append(" SELECT * FROM APPS.RCV_LOTS_INTERFACE WHERE ROWNUM=1");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            List<Object[]> resultList = sqlQuery.list();
//            if(resultList.size() != 0) {
                return true;
//            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.isRCVLotsInterfaceExist Exception ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Table or view does not exist: RCV_LOTS_INTERFACE ", logs, stackTrace);
        }
        return false;
    }

    public boolean isRCVSerialsInterfaceExist(AgentInfoDTO agentInfo, Session session, Long logId, List<AgentLogDTO> logs) throws Exception {
        try {
            StringBuilder sql = new StringBuilder(1024);
//            sql.append(" SELECT * FROM ALL_OBJECTS WHERE object_type IN ('TABLE','VIEW') AND object_name = 'RCV_SERIALS_INTERFACE'");
            sql.append(" SELECT * FROM APPS.RCV_SERIALS_INTERFACE WHERE ROWNUM=1");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            List<Object[]> resultList = sqlQuery.list();
//            if(resultList.size() != 0) {
                return true;
//            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.isRCVSerialsInterfaceExist Exception ", e);

            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Table or view does not exist:  RCV_SERIALS_INTERFACE ", logs, stackTrace);
        }
        return false;
    }

    public boolean isMTLTransactionLotsInterfaceExist(AgentInfoDTO agentInfo, Session session, Long logId, List<AgentLogDTO> logs) throws Exception {
        try {
            StringBuilder sql = new StringBuilder(1024);
//            sql.append(" SELECT * FROM ALL_OBJECTS WHERE object_type IN ('TABLE','VIEW') AND object_name = 'MTL_TRANSACTION_LOTS_INTERFACE'");
            sql.append(" SELECT * FROM APPS.MTL_TRANSACTION_LOTS_INTERFACE WHERE ROWNUM=1");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            List<Object[]> resultList = sqlQuery.list();
//            if(resultList.size() != 0) {
                return true;
//            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.isRCVLotsInterfaceExist Exception ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Table or view does not exist: MTL_TRANSACTION_LOTS_INTERFACE ", logs, stackTrace);
        }
        return false;
    }

    public boolean isMTLSerialNumberInterfaceExists(AgentInfoDTO agentInfo, Session session, Long logId, List<AgentLogDTO> logs) throws Exception {
        try {
            StringBuilder sql = new StringBuilder(1024);
//            sql.append(" SELECT * FROM ALL_OBJECTS WHERE object_type IN ('TABLE','VIEW') AND object_name = 'MTL_SERIAL_NUMBERS_INTERFACE'");
            sql.append(" SELECT * FROM APPS.MTL_SERIAL_NUMBERS_INTERFACE WHERE ROWNUM=1");
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            List<Object[]> resultList = sqlQuery.list();
//            if(resultList.size() != 0) {
                return true;
//            }
        } catch (Exception e) {
            logger.error("InterfaceTipQaToOracleDAO.isMTLSerialNumberIntterfaceSxists Exception ", e);
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Table or view does not exist: MTL_SERIAL_NUMBERS_INTERFACE ", logs, stackTrace);
        }
        return false;
    }

    public void logExceptionForAgent(Exception ex, String functionName, String identitfier, InterfaceAgentLogDTO logDTO) throws Exception {
        logger.error(functionName, ex);
        String stackTrace =  AgentUtil.getStackTraceMessage(ex);
        String errorMessage = "Error in " + logDTO.getAgentInfo().getAgentType() + " Agent: " + ex.getMessage();
        agentLog.addNextAgentLog(logDTO.getAgentInfo(), logDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMessage, logDTO.getLogs(), stackTrace);
        handleAgentNotifications(errorMessage, identitfier, logDTO.getAgentNotifications());
    }

    public void completeAgentLogForAgent(Integer agentRecordProcessCount, InterfaceAgentLogDTO logDTO) throws Exception {
        agentLog.addNextAgentLog(logDTO.getAgentInfo(), logDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed " + logDTO.getAgentInfo().getAgentType(), logDTO.getLogs());
        agentLog.addNextAgentLog(logDTO.getAgentInfo(), logDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, agentRecordProcessCount
                + " Records have been processed by the " + logDTO.getAgentInfo().getAgentType() + " Agent.", logDTO.getLogs());
        agentLog.pushAgentLog(logDTO.getLogs(), true);
    }

    private void handleAgentNotifications(StgBase stgBase, String identifier, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        if (stgBase.getAgentStat() == EnumTypes.AGENT_STAT.FAILURE) {
            InterfaceAgentNotificationDTO agentNotificationDTO = new InterfaceAgentNotificationDTO();
            copyProperties(stgBase, agentNotificationDTO);
            agentNotificationDTO.setRecordIdentifier(identifier);
            agentNotifications.add(agentNotificationDTO);
        }
    }

    private void handleAgentNotifications(String errorMessage, String identifier, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        if (!isNullorEmpty(errorMessage)) {
            InterfaceAgentNotificationDTO agentNotificationDTO = new InterfaceAgentNotificationDTO();
            agentNotificationDTO.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentNotificationDTO.setErrorMsg(errorMessage);
            agentNotificationDTO.setRecordIdentifier(identifier);
            agentNotifications.add(agentNotificationDTO);
        }
    }

    private boolean isHostConnectionFailed(Exception e) {
        return ( (e instanceof JDBCConnectionException) || e.getMessage().equals("Closed Statement") || e.getMessage().equals("Connection is closed")
                 || e.getMessage().equals("Session/EntityManager is closed") );
    }


    /**
     * Bind parameters to a NativeQuery
     * @param query The NativeQuery to bind parameters to
     * @param parameters List of parameters to bind
     */
    public void bindParameters(NativeQuery<?> query, List<Object> parameters) {
        for (int i = 0; i < parameters.size(); i++) {
            Object param = parameters.get(i);
            setParameter(query, i, param);
        }
    }

    /**
     * Set a parameter on a NativeQuery based on its type
     * @param query The NativeQuery to set parameter on
     * @param position Parameter position (0-based)
     * @param param Parameter value
     */
    public void setParameter(NativeQuery<?> query, int position, Object param) {
        if (param == null) {
            query.setParameter(position, null);
        } else if (param instanceof String) {
            query.setParameter(position, (String) param);
        } else if (param instanceof Timestamp) {
            query.setParameter(position, (Timestamp) param);
        } else if (param instanceof java.util.Date) {
            query.setParameter(position, (java.util.Date) param);
        } else if (param instanceof Integer) {
            query.setParameter(position, (Integer) param);
        } else if (param instanceof Long) {
            query.setParameter(position, (Long) param);
        } else if (param instanceof Double) {
            query.setParameter(position, (Double) param);
        } else if (param instanceof Float) {
            query.setParameter(position, (Float) param);
        } else if (param instanceof Boolean) {
            query.setParameter(position, (Boolean) param);
        } else {
            query.setParameter(position, param);
        }
    }
}
