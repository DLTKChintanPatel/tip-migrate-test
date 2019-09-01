// LINT_TAG 17B6D198369DF5FE543A22B0E10758D35F1CED6C975FFAB0ECE97FA7BDE67F43
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.SessionFactory;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;


/**
 * @author mob
 */
@Repository(value = "InterfaceTipQaToOracleDAO")
@Transactional
public class InterfaceTipQaToOracleDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceTipQaToOracleDAO.class);
    final static int TRANS_OPTION_NONE = 0;
    final static int TRANS_OPTION_PASS_MRB = 1;
    final static int TRANS_OPTION_SEND_DELIVER = 2;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @PostConstruct
    public void getEBSConnection() throws Exception {
        getEBSConnection(MRP_TYPE.ORACLE);
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    public Boolean notNull(Object obj) {
        return (obj != null);
    }

    public List<GHostTrans> getGHostTransRecords(String moduleCode, String transStat, long logId, List<AgentLogDTO> logs) throws Exception {
        List<GHostTrans> gHostTrans = new ArrayList<>();
        Session session = sessionFactory.openSession();
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT * FROM G_HOST_TRANS ");
            sql.append(" WHERE (MODULE_CODE = :moduleCode AND TRANSTAT = :transtat) ");
            sql.append(" ORDER BY TRANS_ID ");
            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            sqlQuery.setParameter("moduleCode", moduleCode);
            sqlQuery.setParameter("transtat", transStat);
            List<Object[]> queryResult = sqlQuery.list();
            for (Object[] result: queryResult) {
                GHostTrans record = new GHostTrans();
                if (notNull(result[0])) {record.setModuleCode((String) result[0]);}
                if (notNull(result[1])) {record.setQaOrderNumber((String) result[1]);}
                if (notNull(result[2])) {record.setHostOrderNumber((String) result[2]);}
                if (notNull(result[3])) {record.setQtyAccepted((BigDecimal) result[3]);}
                if (notNull(result[4])) {record.setQtyRejected((BigDecimal) result[4]);}
                if (notNull(result[5])) {record.setQtyScrap((BigDecimal) result[5]);}
                if (notNull(result[6])) {record.setQtyMrb((BigDecimal) result[6]);}
                if (notNull(result[7])) {record.setDateCompleted((Date) result[7]);}
                if (notNull(result[8])) {record.setLocation((String) result[8]);}
                if (notNull(result[9])) {record.setTranstat((String) result[9]);}
                if (notNull(result[10])) {record.setTransId(((BigDecimal) result[10]).longValue());}
                if (notNull(result[11])) {record.setInspId(((BigDecimal) result[11]).longValue());}
                if (notNull(result[12])) {record.setInspBy((String) result[12]);}
                if (notNull(result[13])) {record.setBusinessUnit((String) result[13]);}
                if (notNull(result[14])) {record.setNcsn(((BigDecimal) result[14]).longValue());}
                if (notNull(result[15])) {record.setPartRevision((String) result[15]);}
                if (notNull(result[16])) {record.setHostOrganization((String) result[16]);}
                if (notNull(result[17])) {record.setErrorMsg((String) result[17]);}
                if (notNull(result[18])) {record.setLineNumber(((BigDecimal) result[20]).longValue());}
                if (notNull(result[19])) {record.setHostPoKey(((BigDecimal) result[19]).longValue());}
                if (notNull(result[20])) {record.setLineNumber(((BigDecimal) result[20]).longValue());}
                if (notNull(result[21])) {record.setUseInvtAbbrv((String) result[21]);}
                if (notNull(result[22])) {record.setPersonnelId((String) result[22]);}
                if (notNull(result[23])) {record.setLocationAccept((String) result[23]);}
                if (notNull(result[24])) {record.setLocationMrb((String) result[24]);}
                if (notNull(result[25])) {record.setLocationReject((String) result[25]);}
                if (notNull(result[26])) {record.setReasonCdReject((String) result[26]);}
                if (notNull(result[27])) {record.setReasonCdScrap((String) result[27]);}
                if (notNull(result[28])) {record.setQtyDestroyed((BigDecimal) result[28]);}
                if (notNull(result[29])) {record.setArdNumber((String) result[29]);}
                if (notNull(result[30])) {record.setHostInspId(((BigDecimal) result[30]).longValue());}
                if (notNull(result[31])) {record.setOrigLotQty((BigDecimal) result[31]);}
                if (notNull(result[32])) {record.setOperationCode((String) result[32]);}
                if (notNull(result[33])) {record.setStepOrder(((BigDecimal) result[33]).longValue());}
                if (notNull(result[34])) {record.setAutoReceivedMethod((String) result[34]);}
                if (notNull(result[35])) {record.setNcSummary((String) result[35]);}
                if (notNull(result[36])) {record.setPartNumber((String) result[36]);}
                if (notNull(result[37])) {record.setNcnumber((String) result[37]);}
                if (notNull(result[38])) {record.setHostQtyAccepted((BigDecimal) result[38]);}
                if (notNull(result[39])) {record.setQtyRejected((BigDecimal) result[39]);}
                if (notNull(result[40])) {record.setHostQtyScrap((BigDecimal) result[40]);}
                if (notNull(result[41])) {record.setHostQtyMrb((BigDecimal) result[41]);}
                if (notNull(result[42])) {record.setHostQtyDestroyed((BigDecimal) result[42]);}
                if (notNull(result[43])) {record.setCostpointQcInspectId((String) result[43]);}
                if (notNull(result[44])) {record.setStepOrderSub(((BigDecimal) result[44]).longValue());}
                if (notNull(result[45])) {record.setNcReferenceDoc((String) result[45]);}
                if (notNull(result[46])) {record.setInventoryUom((String) result[46]);}
                if (notNull(result[47])) {record.setReceiptLine(((BigDecimal) result[47]).longValue());}
                if (notNull(result[48])) {record.setGHostTransPk(((BigDecimal) result[48]).longValue());}
                if (notNull(result[49])) {record.setOperationStatus((String) result[49]);}
                if (notNull(result[50])) {record.setOpControlInspection((String) result[50]);}
                if (notNull(result[51])) {record.setOpControlManufacturing((String) result[51]);}
                if (notNull(result[52])) {record.setOpControlOsp((String) result[52]);}
                if (notNull(result[53])) {record.setPaymentDisp((String) result[53]);}
                if (notNull(result[54])) {record.setLocationScrap((String) result[54]);}
                if (notNull(result[55])) {record.setLocationDit((String) result[55]);}
                if (notNull(result[56])) {record.setMfgCageCode((String) result[56]);}
                if (notNull(result[57])) {record.setLocationAcceptBin((String) result[57]);}
                if (notNull(result[58])) {record.setLocationRejectBin((String) result[58]);}
                if (notNull(result[59])) {record.setLocationMrbBin((String) result[59]);}
                if (notNull(result[60])) {record.setLocationScrapBin((String) result[60]);}
                if (notNull(result[61])) {record.setLocationDitBin((String) result[61]);}
                if (notNull(result[62])) {record.setHoldStatus((String) result[62]);}
                if (notNull(result[63])) {record.setDateModified((Date) result[63]);}
                if (notNull(result[64])) {record.setInspOrigin((String) result[64]);}
                if (notNull(result[65])) {record.setPaymentDisp((String) result[65]);}

                gHostTrans.add(record);
            }
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Error in getGHostTransRecords: " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return gHostTrans;
    }

    public Boolean hasMultipleRowsWithConfig(List<GHostTrans> gHostTrans, String materialLotTrans, String riSerialTrans, int agentTransOption,
                                            long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            GBusinessUnit gBusinessUnit =  businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            /*TODO multiple rows with same HOST_ORDER_NUMBER*/
            if (!gBusinessUnit.getOraMaterialLotTransaction().equals(materialLotTrans) ||
                !gBusinessUnit.getOraRiSerialTrans().equals(riSerialTrans) ||
                agentInfo.getInterfaceOptions().getQAToOracleOptionsData().transactionOption == agentTransOption) {
                return false;
            }

            /*No null/negative values are accepted*/
            for (GHostTrans record: gHostTrans) {
                if (record.getQtyAccepted() == null || record.getQtyAccepted().longValue() < 0L) {return false;}
                if (record.getQtyRejected() == null || record.getQtyRejected().longValue() < 0L) {return false;}
                if (record.getQtyScrap() == null || record.getQtyScrap().longValue() < 0L) {return false;}
                if (record.getQtyMrb() == null || record.getQtyMrb().longValue() < 0L) {return false;}
                if (record.getQtyDestroyed() == null || record.getQtyDestroyed().longValue() < 0L) {return false;}
            }
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Error in ReceiverOut: " + e.getMessage(), logs);
        }
        return response;
    }

    public Boolean insertIntoGHostTransDeliver(GHostTrans gHostTrans, Long interfaceTransId, Long orgId, String status,
                                               SessionFactory sessionFactoryORA,long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = sessionFactoryORA.openSession();
        try {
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

            if (gHostTrans.getHostOrderNumber() != null) {sql.append(" '" + gHostTrans.getHostOrderNumber() + "', ");}
            else {sql.append(" NULL, ");}

            if (gHostTrans.getNcnumber() != null) {sql.append(" '" + gHostTrans.getNcnumber() + "', ");}
            else {sql.append(" NULL, ");}

            if (gHostTrans.getQaOrderNumber() != null) {sql.append(" '" + gHostTrans.getQaOrderNumber() + "', ");}
            else {sql.append(" NULL, ");}

            if (gHostTrans.getHostOrderNumber() != null) {sql.append(" '" + gHostTrans.getHostOrderNumber() + "', ");}
            else {sql.append(" NULL, ");}

            sql.append(" )");

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            sqlQuery.executeUpdate();

            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception on insert into G_HOST_TRANS_DELIVER: " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return response;
    }

    public Boolean insertIntoPoRcvTransInterface(List<GHostTrans> gHostTrans, SessionFactory sessionFactoryORA,
                                                 long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactoryORA.openSession();
            tx = session.beginTransaction();
            StringBuilder sql = new StringBuilder(9000);
            sql.append(" SELECT PO.RCV_INTERFACE_GROUPS_S.NEXTVAL AS NEXT_SEQUENCE FROM DUAL ");
            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            Long nextSequence = ((BigDecimal) sqlQuery.uniqueResult()).longValue();
            String[] acceptReject = {"ACCEPT", "REJECT", "REJECT", "REJECT", "ACCEPT"};
            String comments = "";
            for (GHostTrans record: gHostTrans) {
                record.setTranstat("E");

                for (String status: acceptReject) {
                    sql.delete(0, sql.length());
                    sql.append("  INSERT INTO PO.RCV_TRANSACTIONS_INTERFACE ( ");
                    sql.append(" INTERFACE_TRANSACTION_ID, PARENT_TRANSACTION_ID, TRANSACTION_TYPE,INSPECTION_STATUS_CODE, ");
                    sql.append(" LAST_UPDATE_DATE,LAST_UPDATED_BY,CREATION_DATE,CREATED_BY, ");
                    sql.append(" LAST_UPDATE_LOGIN,TRANSACTION_DATE,PROCESSING_STATUS_CODE,PROCESSING_MODE_CODE, ");
                    sql.append(" TRANSACTION_STATUS_CODE,INTERFACE_SOURCE_CODE,AUTO_TRANSACT_CODE,RECEIPT_SOURCE_CODE, ");
                    sql.append(" TO_ORGANIZATION_ID,SOURCE_DOCUMENT_CODE,PO_HEADER_ID,PO_LINE_ID, ");
                    sql.append(" PO_LINE_LOCATION_ID,DESTINATION_TYPE_CODE,VALIDATION_FLAG,QUANTITY, ");
                    sql.append(" COMMENTS )");

                    /*25 fields*/
                    sql.append(" VALUES( ");
                    sql.append(" " + nextSequence + ", ");
                    sql.append(" " + record.getHostOrderNumber() + ", ");
                    sql.append(" '" + status + "', ");/*TODO CHECK IF ITS OKAY*/
                    sql.append(" '" + status + "', ");/*TODO CHECK IF ITS OKAY*/
                    sql.append(" SYSDATE, ");
                    sql.append(" -1, ");
                    sql.append(" SYSDATE, ");
                    sql.append(" -1, ");
                    sql.append(" -1, ");
                    sql.append(" SYSDATE, ");
                    sql.append(" 'PENDING', ");
                    sql.append(" 'BATCH', ");
                    sql.append(" 'PENDING', ");
                    sql.append(" 'RCV', ");
                    sql.append(" 'RECEIVE', ");
                    sql.append(" 'VENDOR', ");
                    sql.append(" NULL, ");
                    sql.append(" 'PO', ");
                    sql.append(" " + 0 + ", ");/*TODO PO_HEADER_ID*/
                    sql.append(" " + 0 + ", ");/*TODO PO_LINE_ID*/
                    sql.append(" " + 0 + ", ");/*TODO PO_LOCATION_ID*/
                    sql.append(" 'RECEIVING', ");
                    sql.append(" 'Y', ");
                    sql.append(" " + 2 + ", ");

                    comments = (record.getQtyMrb().longValue() > 0L) ? "'PENDING TIPQA MRB DISPOSITION with NCNUMBNER = "
                            + record.getNcnumber() + "'" : null;
                    sql.append((record.getQtyMrb().longValue() > 0L) ? comments : "NULL ");
                    sql.append(")");
                    sqlQuery = session.createSQLQuery(sql.toString());
                    /*returned from insertion query*/
                    sqlQuery.executeUpdate();
//                    insertIntoGHostTransDeliver(record, interfaceTransId, orgId, status, sessionFactoryORA, logId, agentInfo, logs);
                }

                /*UPDATE G_HOST_TRANS TRANSTAT = 'C'*/
                record.setTranstat("C");/*TODO UPDATE IN DATABASE*/
            }

            tx.commit();
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "ReceiverOut Agent, Successfull insertion on PO.RCV_TRANSACTIONS_INTERFACE", logs);
            response = true;
        } catch (Exception e) {

            if (tx != null) {
                tx.rollback();
            }

            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in insertion: " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return response;
    }

    public Boolean processAgentReceiverOut(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = new ArrayList<>();
        List<GHostTrans> gHostTrans = getGHostTransRecords("RI", "R", logId, logs);
        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        Session session = sessionFactoryORA.openSession();
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ReceiverOut Agent", logs);
            if (gHostTrans.isEmpty()) {
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Exiting ReceiverOut: No GHostTrans Records", logs);
                return false;
            }
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT ORGANIZATION_CODE, ORGANIZATION_ID ");
            sql.append(" FROM APPS.ORG_ORGANIZATION_DEFINITIONS ");
            sql.append(" WHERE ORGANIZATION_CODE IN ('M1','M2','P1','P2','V1','P4') ");
            /*SQLQuery sqlQuery = session.createSQLQuery(sql.toString());*/
            /*List<Object[]> orgIdToOrgCodesMap = sqlQuery.list();*/
            Boolean hasMultipleRows = hasMultipleRowsWithConfig(gHostTrans, "F", "F", TRANS_OPTION_SEND_DELIVER, logId, agentInfo, logs);
            /*TODO remove the NOT(!) operator, that was for testing*/
            if ((!hasMultipleRows) && insertIntoPoRcvTransInterface(gHostTrans, sessionFactoryORA, logId, agentInfo, logs)) {

            }
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Error in ReceiverOut: " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return response;
    }
}
