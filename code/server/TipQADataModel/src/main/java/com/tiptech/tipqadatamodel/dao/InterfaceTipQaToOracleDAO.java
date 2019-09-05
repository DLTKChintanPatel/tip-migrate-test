// LINT_TAG 888192CCDCDF587ADE4F45D3FB62843343D735ABCAB06584CA2102863ED65ECF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.RiPoDistributions;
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

    public GHostTrans convertToGHostTrans(Object[] result) throws Exception {
        GHostTrans record = new GHostTrans();
        try {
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
        } catch (Exception e) {
            e.printStackTrace();
        }
        return record;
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
                sql.append(" '" + value + "'");
            } else {
                sql.append(" " + value + " ");
            }
        } else {
            sql.append(" NULL ");
        }
        if (comma) {
            sql.append(", ");
        }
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
                GHostTrans record = convertToGHostTrans(result);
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

    public Boolean hasMultipleRowsWithConfig(List<GHostTrans> gHostTrans, String materialLotTrans, String riSerialTrans,
                                            long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            GBusinessUnit gBusinessUnit =  businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            String hostOrderNumber = gHostTrans.get(0).getHostOrderNumber();
            if (!gBusinessUnit.getOraMaterialLotTransaction().equals(materialLotTrans) ||
                !gBusinessUnit.getOraRiSerialTrans().equals(riSerialTrans)) {
                return false;
            }

            /*No null/negative values are accepted*/
            for (GHostTrans record: gHostTrans) {
                if (record.getHostOrderNumber().equals(hostOrderNumber) == false) {return false;}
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
                                               long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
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

            addSqlValue(sql, gHostTrans.getHostOrderNumber(), true);
            addSqlValue(sql, gHostTrans.getNcnumber(), true);
            addSqlValue(sql, gHostTrans.getQaOrderNumber(), true);
            addSqlValue(sql, gHostTrans.getHostOrderNumber(), false);
            sql.append(" )");

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            sqlQuery.executeUpdate();

            response = true;
            tx.commit();
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception on insert into G_HOST_TRANS_DELIVER: " + e.getMessage(), logs);
        } finally {
            session.close();
            if (tx != null) {
                tx.rollback();
            }
        }
        return response;
    }

    public Long getNextSequenceFromPoRcvInterface(SessionFactory sessionFactoryORA) throws Exception {
        Long nextSequence = 0L;
        Session session = sessionFactoryORA.openSession();
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT PO.RCV_INTERFACE_GROUPS_S.NEXTVAL AS NEXT_SEQUENCE FROM DUAL ");
            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            nextSequence = ((BigDecimal) sqlQuery.uniqueResult()).longValue();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
        return nextSequence;
    }

    public List<BigDecimal> getQtyValues(GHostTrans record) throws Exception {
        List<BigDecimal> response = new ArrayList<>();
        try {
            response.add(record.getQtyAccepted());
            response.add(record.getQtyRejected());
            response.add(record.getQtyScrap());
            response.add(record.getQtyMrb());
            response.add(record.getQtyDestroyed());
        } catch (Exception e) {
            e.printStackTrace();
        }
        return response;
    }

    public List<BigDecimal> getTipQaReceiverValues(GHostTrans record, Long orgId, SessionFactory sessionFactoryORA) throws Exception {
        List<BigDecimal> response = new ArrayList<>();
        Session session = sessionFactory.openSession();
        Session sessionOra = sessionFactoryORA.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT DISTINCT RI.PO_NUMBER, RI.LINE_NUMBER, SR.SHIPMENT_NUM ");
            sql.append(" FROM SR_RECEIVER SR ");
            sql.append(" LEFT JOIN RI_RECORD RI ON RI.RECEIVER_NUM = SR.RECEIVER_NUM AND SR.BUSINESS_UNIT = RI.BUSINESS_UNIT ");
            sql.append(" WHERE SR.BUSINESS_UNIT = :businessUnit ");
            sql.append(" AND  SR.RECEIVER_NUM = :receiverNum ");
            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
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
            poNumber= null;
            lineNumber = null;
            shipmentNum = null;

            StringBuilder sqlOra = new StringBuilder(1024);
            sqlOra.append(" SELECT PO_HEADER_ID, PO_LINE_ID, LINE_LOCATION_ID  FROM TIPWEB.TIPQA_PO_LINE_ITEM_V ");
            sqlOra.append(" WHERE SHIP_TO_ORGANIZATION_ID = :orgId ");
            addSqlAnd(sqlOra, "PO_NUMBER", poNumber);
            addSqlAnd(sqlOra, "PO_LINE", lineNumber);
            addSqlAnd(sqlOra, "SHIPMENT_NUM", shipmentNum);

            SQLQuery sqlQueryOra = sessionOra.createSQLQuery(sqlOra.toString());
            sqlQueryOra.setParameter("orgId", orgId);

            List<Object[]> queryResultOra = sqlQueryOra.list();

            if (queryResultOra.size() > 0) {
                Object[] result = queryResultOra.get(0);
                response.add((BigDecimal) result[0]);
                response.add((BigDecimal) result[1]);
                response.add((BigDecimal) result[2]);
            }

            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
            sessionOra.close();
            if (tx != null) {
                tx.rollback();
            }
        }
        return response;
    }

    public Long getOrgIdFromMap(List<Object[]> map, AgentInfoDTO agentInfo) throws Exception {
        Long response = 0L;
        String orgCode = "";
        orgCode = (agentInfo.getInterfaceOptions().qaToOracleOptions.organizationID);
        try {
            if (notNull(orgCode)) {
                if (orgCode.charAt(orgCode.length() - 1) == ';') {
                    orgCode = orgCode.substring(0, orgCode.length() - 1);
                }
                for (Object[] result: map) {
                    if ((result[0]).equals(orgCode)) {
                        response = ((BigDecimal)result[1]).longValue();
                        break;
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return response;
    }

    public List<Object[]> getOrgCodeToOrgIdMap(SessionFactory sessionFactoryORA) throws Exception {
        List<Object[]> response = new ArrayList<>();
        Session session = sessionFactoryORA.openSession();
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT ORGANIZATION_CODE, ORGANIZATION_ID ");
            sql.append(" FROM APPS.ORG_ORGANIZATION_DEFINITIONS ");
            sql.append(" WHERE ORGANIZATION_CODE IN ('M1','M2','P1','P2','V1','P4') ");
            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            response = sqlQuery.list();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
        return response;
    }

    public List<Object[]> getGWareHouseRecord(GHostTrans gHostTrans) throws Exception {
        List<Object[]> response = new ArrayList<>();
        Session session = sessionFactory.openSession();
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT W.LOCATION_ACCEPT, W.LOCATION_REJECT, W.LOCATION_SCRAP, W.LOCATION_MRB, W.LOCATION_DIT,");
            sql.append(" W.LOCATION_ACCEPT_BIN, W.LOCATION_REJECT_BIN, W.LOCATION_SCRAP_BIN, W.LOCATION_MRB_BIN, W.LOCATION_DIT_BIN ");
            sql.append(" FROM  G_WAREHOUSE W , G_HOST_TRANS G ");
            sql.append(" WHERE W.BUSINESS_UNIT = :businessUnit ");
            addSqlAnd(sql, "W.WAREHOUSE", gHostTrans.getHostOrganization());
            addSqlAnd(sql, "G.HOST_ORDER_NUMBER", gHostTrans.getHostOrderNumber());

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            sqlQuery.setParameter("businessUnit", gHostTrans.getBusinessUnit());

            response = sqlQuery.list();

        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
        return response;
    }

    public GWarehouse convertToGWareHouse(List<Object[]> queryResult) {
        GWarehouse gWarehouse = new GWarehouse();
        try {
            if (queryResult.size() > 0) {
                Object[] result = queryResult.get(0);

                gWarehouse.setLocationAccept((String) result[0]);
                gWarehouse.setLocationReject((String) result[1]);
                gWarehouse.setLocationScrap((String) result[2]);
                gWarehouse.setLocationMrb((String) result[3]);
                gWarehouse.setLocationDit((String) result[4]);

                gWarehouse.setLocationAcceptBin((String) result[5]);
                gWarehouse.setLocationRejectBin((String) result[6]);
                gWarehouse.setLocationScrapBin((String) result[7]);
                gWarehouse.setLocationMrbBin((String) result[8]);
                gWarehouse.setLocationDitBin((String) result[9]);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return gWarehouse;
    }

    public List<Object[]> getRiPoDistributions(GHostTrans gHostTrans) throws Exception {
        List<Object[]> queryResult = new ArrayList<>();
        Session session = sessionFactory.openSession();
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT D.PROJECT_ID, D.TASK_ID, D.PO_DISTRIBUTION_ID ");
            sql.append(" FROM  RI_PO_DISTRIBUTIONS D ");
            sql.append(" WHERE D.BUSINESS_UNIT = :businessUnit ");
            addSqlAnd(sql, "D.RECEIVER_NUM", gHostTrans.getQaOrderNumber());

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            sqlQuery.setParameter("businessUnit", gHostTrans.getBusinessUnit());
            queryResult = sqlQuery.list();

        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
        return queryResult;
    }

    public RiPoDistributions convertToRiPoDistributions(List<Object[]> queryResult) throws Exception {
        RiPoDistributions riPoDistributions = new RiPoDistributions();
        try {
            if (queryResult.size() > 0) {
                Object[] result = queryResult.get(0);
                riPoDistributions.setProjectId(((BigDecimal) result[0]).longValue());
                riPoDistributions.setTaskId(((BigDecimal) result[1]).longValue());
                riPoDistributions.setPoDistributionId(((BigDecimal) result[2]).longValue());
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return riPoDistributions;
    }

    public Long getLocatorId(GHostTrans reocrd, String location, String locationBin, RiPoDistributions riPoDistributions,
                             Long orgId, String status, SessionFactory sessionFactoryORA) throws Exception {
        Long response = 0L;
        Session session = sessionFactoryORA.openSession();
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT INVENTORY_LOCATION_ID ");
            sql.append(" FROM INV.MTL_ITEM_LOCATIONS ");
            sql.append(" WHERE ORGANIZATION_ID = " + orgId + " ");
            sql.append(" AND SUBINVENTORY_CODE = " + status + " ");
            addSqlAnd(sql, "SUBINVENTORY_CODE", location);
            addSqlAnd(sql, "SEGMENT1", locationBin);
            addSqlAnd(sql, "SEGMENT2", locationBin);
            addSqlAnd(sql, "SEGMENT3", locationBin);
            addSqlAnd(sql, "PROJECT_ID", riPoDistributions.getProjectId());
            addSqlAnd(sql, "TASK_ID", riPoDistributions.getTaskId());

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            List<Object[]> queryResult = sqlQuery.list();
            if (queryResult.size() > 0) {
                Object[] result = queryResult.get(0);
                response = ((BigDecimal) result[0]).longValue();
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
        return response;
    }

    public Long insertIntoRcvTransInterfaceForDeliveryEnable(int iter, GHostTrans record, List<BigDecimal> qtyValues, String status, BigDecimal poHeaderId, BigDecimal poLineId,
                                                                BigDecimal poLocationId, Long orgId, Long interfaceTransId, SessionFactory sessionFactoryORA) throws Exception {
        Long response = null;
        List<Object[]> queryResult;
        GWarehouse gWarehouse;
        RiPoDistributions riPoDistributions;
        Session session = sessionFactoryORA.openSession();
        Transaction tx = null;
        try {
            queryResult = getGWareHouseRecord(record);
            if (queryResult.size() == 0) {
                /*TODO UNCOMMENT THE FOLLOWING LINE*/
                /*return response;*/
            }
            gWarehouse = convertToGWareHouse(queryResult);

            String[] gWareHouseLocation = {gWarehouse.getLocationAccept(), gWarehouse.getLocationReject(),
                    gWarehouse.getLocationMrb(), gWarehouse.getLocationScrap(), gWarehouse.getLocationDit()};

            String[] gWareHouseLocationBin = {gWarehouse.getLocationAcceptBin(), gWarehouse.getLocationRejectBin(),
                    gWarehouse.getLocationMrbBin(), gWarehouse.getLocationScrapBin(), gWarehouse.getLocationDitBin()};

            queryResult = getRiPoDistributions(record);
            riPoDistributions = convertToRiPoDistributions(queryResult);

            Long locatorId = getLocatorId(record, gWareHouseLocation[iter], gWareHouseLocationBin[iter],
                    riPoDistributions, orgId, status, sessionFactoryORA);
            Long nextSequence = getNextSequenceFromPoRcvInterface(sessionFactoryORA);
            tx = session.beginTransaction();
            StringBuilder sql = new StringBuilder(3000);
            sql.append(" INSERT INTO PO.RCV_TRANSACTIONS_INTERFACE ( ");
            sql.append(" INTERFACE_TRANSACTION_ID, PARENT_INTERFACE_TXN_ID, TRANSACTION_TYPE, INSPECTION_STATUS_CODE,");
            sql.append(" LAST_UPDATE_DATE, LAST_UPDATED_BY, CREATION_DATE, CREATED_BY, LAST_UPDATE_LOGIN, TRANSACTION_DATE, ");
            sql.append(" PROCESSING_STATUS_CODE, PROCESSING_MODE_CODE, TRANSACTION_STATUS_CODE, INTERFACE_SOURCE_CODE, ");
            sql.append(" AUTO_TRANSACT_CODE, RECEIPT_SOURCE_CODE, TO_ORGANIZATION_ID, SOURCE_DOCUMENT_CODE, PO_HEADER_ID, ");
            sql.append(" PO_LINE_ID, PO_LINE_LOCATION_ID, DESTINATION_TYPE_CODE, VALIDATION_FLAG, QUANTITY, LOCATOR_ID, ");
            sql.append(" SUBINVENTORY, PROJECT_ID, TASK_ID, PO_DISTRIBUTION_ID ) ");

            sql.append(" VALUES( " + nextSequence + ", " + interfaceTransId + ", " + " 'DELIVER', 'DELIVER', ");
            sql.append(" SYSDATE, -1, SYSDATE, -1, -1, SYSDATE, 'PENDING', 'BATCH', 'PENDING', 'RCV', 'DELIVER', ");
            sql.append(" 'VENDOR', NULL, 'PO', ");
            addSqlValue(sql, poHeaderId, true);
            addSqlValue(sql, poLineId, true);
            addSqlValue(sql, poLocationId, true);
            sql.append(" 'INVENTORY', 'Y', ");
            addSqlValue(sql, qtyValues.get(iter), true);
            addSqlValue(sql, locatorId, true);
            addSqlValue(sql, gWareHouseLocation[iter], true);
            addSqlValue(sql, riPoDistributions.getProjectId(), true);
            addSqlValue(sql, riPoDistributions.getTaskId(), true);
            addSqlValue(sql, riPoDistributions.getPoDistributionId(), false);
            sql.append(" )");

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            sqlQuery.executeUpdate();

            tx.commit();
            response = nextSequence;
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
            if (tx != null) {
                tx.rollback();
            }
        }
        return response;
    }

    public Boolean insertIntoRcvTransInterface(GHostTrans record, Long orgId, SessionFactory sessionFactoryORA, String[] acceptReject,
                    Boolean deliveryDisable, Boolean lotCodeProcess, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        List<BigDecimal> qtyValues;
        List<BigDecimal> tipQaReceiverValues;
        Long nextSequence;
        Transaction tx = null;
        Session session = sessionFactoryORA.openSession();
        StringBuilder sql = new StringBuilder(5000);
        SQLQuery sqlQuery;
        String comments;
        try {
            tx = session.beginTransaction();

            record.setTranstat("E");
            gHostTransDAO.saveOrUpdateGHostTrans(record, false);

            qtyValues = getQtyValues(record);
            tipQaReceiverValues = getTipQaReceiverValues(record, orgId, sessionFactoryORA);
            BigDecimal poHeaderId = null;
            BigDecimal poLineId = null;
            BigDecimal poLocationId = null;
            if (tipQaReceiverValues.size() > 0) {
                poHeaderId = tipQaReceiverValues.get(0);
                poLineId = tipQaReceiverValues.get(1);
                poLocationId = tipQaReceiverValues.get(2);
            }
            Boolean enableOkay = true;
            try {

                for (int iter = 0; iter < acceptReject.length; iter++) {
                    nextSequence = getNextSequenceFromPoRcvInterface(sessionFactoryORA);
                    String status = acceptReject[iter];
                    BigDecimal quantity = qtyValues.get(iter);

                    sql.delete(0, sql.length());

                    sql.append("  INSERT INTO PO.RCV_TRANSACTIONS_INTERFACE ( ");
                    sql.append(" INTERFACE_TRANSACTION_ID, PARENT_TRANSACTION_ID, TRANSACTION_TYPE,INSPECTION_STATUS_CODE, ");
                    sql.append(" LAST_UPDATE_DATE,LAST_UPDATED_BY,CREATION_DATE,CREATED_BY, ");
                    sql.append(" LAST_UPDATE_LOGIN,TRANSACTION_DATE,PROCESSING_STATUS_CODE,PROCESSING_MODE_CODE, ");
                    sql.append(" TRANSACTION_STATUS_CODE,INTERFACE_SOURCE_CODE,AUTO_TRANSACT_CODE,RECEIPT_SOURCE_CODE, ");
                    sql.append(" TO_ORGANIZATION_ID,SOURCE_DOCUMENT_CODE,PO_HEADER_ID,PO_LINE_ID, ");
                    sql.append(" PO_LINE_LOCATION_ID,DESTINATION_TYPE_CODE,VALIDATION_FLAG,QUANTITY ");

                    if (deliveryDisable == true) {
                        sql.append(" ,COMMENTS");
                    }
                    sql.append(")");

                    /*25 fields*/
                    sql.append(" VALUES( ");
                    sql.append(" " + nextSequence + ", ");
                    sql.append(" " + record.getHostOrderNumber() + ", ");
                    sql.append(" '" + status + "', ");
                    sql.append(" '" + status + "', ");
                    sql.append(" SYSDATE, -1, SYSDATE, -1, -1, SYSDATE, 'PENDING', 'BATCH', 'PENDING', 'RCV', 'RECEIVE', 'VENDOR', NULL, 'PO', ");
                    addSqlValue(sql, poHeaderId, true);
                    addSqlValue(sql, poLineId, true);
                    addSqlValue(sql, poLocationId, true);
                    sql.append(" 'RECEIVING', 'Y', ");
                    sql.append(" " + quantity + " ");

                    comments = (record.getQtyMrb().longValue() > 0L) ? "'PENDING TIPQA MRB DISPOSITION with NCNUMBNER = " + record.getNcnumber() + "'" : null;

                    if (deliveryDisable == true) {
                        sql.append(" ,");
                        sql.append((record.getQtyMrb().longValue() > 0L) ? comments : "NULL ");
                    }
                    sql.append(")");

                    sqlQuery = session.createSQLQuery(sql.toString());
                    sqlQuery.executeUpdate();

                    Long interfaceTransId = nextSequence;
                    if (deliveryDisable == true) {
                        insertIntoGHostTransDeliver(record, interfaceTransId, orgId, status, logId, logs);
                    } else {
                        Long interfaceTransIdForLotCode =  insertIntoRcvTransInterfaceForDeliveryEnable(iter, record, qtyValues, acceptReject[iter], poHeaderId,
                                poLineId, poLocationId, orgId, interfaceTransId, sessionFactoryORA);
                        enableOkay &= (notNull(interfaceTransIdForLotCode));
                        if (lotCodeProcess) {
                            processLotSnTraceableDeliveryEnabled(record, orgId, interfaceTransIdForLotCode, sessionFactoryORA, logId, logs);
                        }
                    }
                }
            } catch (Exception e) {
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "Exception in insertion: " + e.getMessage(), logs);
            }

            if (deliveryDisable == true || enableOkay == true) {
                record.setTranstat("C");
                gHostTransDAO.saveOrUpdateGHostTrans(record, false);
            }
            tx.commit();

            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in insertion: " + e.getMessage(), logs);
        } finally {
            session.close();
            if (tx != null) {
                tx.rollback();
            }
        }
        return response;
    }

    public Boolean processDeliveryDisable(List<GHostTrans> gHostTrans, Long orgId, SessionFactory sessionFactoryORA,
                                                 long logId, Boolean deliveryDisable, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = null;
        try {
            session = sessionFactoryORA.openSession();
            String[] acceptReject = {"ACCEPT", "REJECT", "REJECT", "REJECT", "ACCEPT"};
            for (GHostTrans record: gHostTrans) {
                insertIntoRcvTransInterface(record, orgId, sessionFactoryORA, acceptReject, true, false, logId, logs);
            }

            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "ReceiverOut Agent, Successfull insertion on PO.RCV_TRANSACTIONS_INTERFACE", logs);
            response = true;
        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Exception in insertion: " + e.getMessage(), logs);
        } finally {
            session.close();
        }
        return response;
    }

    public Boolean processDeliveryEnable(List<GHostTrans> gHostTrans, Long orgId, Boolean lotCodeProcess, SessionFactory sessionFactoryORA,
                                         Long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        try {
            String[] acceptReject = {"ACCEPT", "REJECT", "REJECT", "REJECT", "ACCEPT"};
            for (GHostTrans record: gHostTrans) {
                insertIntoRcvTransInterface(record, orgId, sessionFactoryORA, acceptReject, false, lotCodeProcess, logId, logs);
            }
            response = true;
        } catch (Exception e) {

        } finally {

        }
        return response;
    }

    /*TODO Implement the following function*/
    public Boolean serialNumPopulated() throws Exception {
        return true;
    }

    /*TODO Implement the following function*/
    public Boolean shelfLifeExpirePopulated() throws Exception {
        return true;
    }

    /*TODO Implement the following function*/
    public Boolean lotCodePopulated() throws Exception {
        return true;
    }

    public Object getFieldFromTipQaItemMasterVByGHostTrans(String fieldName, GHostTrans gHostTrans, Long orgId, SessionFactory sessionFactoryORA) throws Exception {
        Object response = null;
        Session session = sessionFactoryORA.openSession();
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT ");
            sql.append(" " + fieldName + " ");
            sql.append(" FROM TIPWEB.TIPQA_ITEM_MASTER_V ");
            sql.append(" WHERE ORGANIZATION_ID = ");
            addSqlValue(sql,orgId, false);
            addSqlAnd(sql, "PART_NUMBER", gHostTrans.getPartNumber());
            sql.append(" AND LAST_UPDATE_DATE = ");
            sql.append(" (SELECT MAX (LAST_UPDATE_DATE) ");
            sql.append(" FROM TIPWEB.TIPQA_ITEM_MASTER_V ");
            sql.append(" WHERE ORGANIZATION_ID = ");
            addSqlValue(sql, orgId, false);
            addSqlAnd(sql, "PART_NUMBER", gHostTrans.getPartNumber());
            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            List<Object[]> queryResult = sqlQuery.list();
            if (queryResult.size() > 0) {
                response = queryResult.get(0)[0];
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
        return response;
    }

    public GHostTransDisp getGHostTransDispByGHostTrans(GHostTrans gHostTrans) throws Exception {
        GHostTransDisp gHostTransDisp = new GHostTransDisp();
        Session session = sessionFactory.openSession();
        try {
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT * FROM G_HOST_TRANS_DISP ");
            sql.append(" WHERE BUSINESS_UNIT = ");
            addSqlValue(sql, gHostTrans.getBusinessUnit(), false);
            addSqlAnd(sql, "TRANS_ID", gHostTrans.getTransId());

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            gHostTransDisp = (GHostTransDisp) sqlQuery.uniqueResult();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
        return gHostTransDisp;
    }

    public Long performSerialNumberDeliverTransaction(GHostTrans gHostTrans, Long orgId,
                                                         Long intefaceTransactionId, SessionFactory sessionFactoryORA) throws Exception {
        Transaction tx = null;
        Session session = sessionFactoryORA.openSession();
        Long nextSequence = null;
        try {
            tx = session.beginTransaction();
            GHostTransDisp gHostTransDisp = getGHostTransDispByGHostTrans(gHostTrans);

            gHostTransDisp.setTranstat("E");
            gHostTransDispDAO.saveOrUpdateGHostTrans(gHostTransDisp, false);

            nextSequence =  getNextSequenceFromPoRcvInterface(sessionFactoryORA);
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" INSERT INTO INV.MTL_SERIAL_NUMBERS_INTERFACE ( ");
            sql.append(" TRANSACTION_INTERFACE_ID, LAST_UPDATE_DATE, LAST_UPDATED_BY, CREATION_DATE, ");
            sql.append(" CREATED_BY, LAST_UPDATE_LOGIN, PRODUCT_CODE, PRODUCT_TRANSACTION_ID, ");
            sql.append(" FM_SERIAL_NUMBER, TO_SERIAL_NUMBER )");
            sql.append(" VALUES( ");
            addSqlValue(sql, nextSequence, true);
            sql.append(" SYSDATE, -1, SYSDATE, -1, -1, 'RCV', ");
            addSqlValue(sql, intefaceTransactionId, true);
            addSqlValue(sql, gHostTransDisp.getSerialNum(), true);
            addSqlValue(sql, gHostTransDisp.getSerialNum(), false);
            sql.append(" )");

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            sqlQuery.executeUpdate();
            tx.commit();

            gHostTransDisp.setTranstat("C");
            gHostTransDispDAO.saveOrUpdateGHostTrans(gHostTransDisp, false);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
            if (tx != null) {
                tx.rollback();
            }
        }
        return nextSequence;
    }

    public Boolean performLotCodeDeliverTransaction(Boolean insertLotNumber, Boolean insertLotExpirationDate, GHostTrans gHostTrans,
                                                 Long orgId, Long transactionInterfaceId, Long interfaceTransactionId, SessionFactory sessionFactoryORA) throws Exception {
        Boolean response = false;
        Session session = sessionFactoryORA.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            GHostTransDisp gHostTransDisp = getGHostTransDispByGHostTrans(gHostTrans);
            Long nextSequence = getNextSequenceFromPoRcvInterface(sessionFactoryORA);

            StringBuilder sql = new StringBuilder(1024);
            sql.append(" INSERT INTO INV.MTL_TRANSACTION_LOTS_INTERFACE ( ");
            sql.append(" TRANSACTION_INTERFACE_ID, SERIAL_TRANSACTION_TEMP_ID, LAST_UPDATE_DATE, LAST_UPDATED_BY, ");
            sql.append(" CREATION_DATE, CREATED_BY, LAST_UPDATE_LOGIN, TRANSACTION_QUANTITY, PRIMARY_QUANTITY, ");
            sql.append(" PRODUCT_CODE, PRODUCT_TRANSACTION_ID, PROCESS_FLAG, SUPPLIER_LOT_NUMBER ");

            if (insertLotExpirationDate) {sql.append(" , LOT_EXPIRATION_DATE");}
            if (insertLotNumber) {sql.append(" , LOT_NUMBER ");}
            sql.append(" )");

            sql.append(" VALUES ( ");

            addSqlValue(sql, nextSequence, true);
            if (notNull(gHostTransDisp.getLotCode()) && notNull(gHostTransDisp.getSerialNum())) {
                addSqlValue(sql, transactionInterfaceId, true);
            } else {
                addSqlValue(sql, null, true);
            }
            sql.append(" SYSDATE, -1, SYSDATE, -1, -1, ");
            addSqlValue(sql, gHostTransDisp.getQuantity(), true);
            addSqlValue(sql, gHostTransDisp.getQuantity(), true);
            sql.append(" 'RCV', ");
            addSqlValue(sql, interfaceTransactionId, true);
            sql.append(" 'Y', ");
            addSqlValue(sql, gHostTransDisp.getLotCode(), true);
            if (insertLotExpirationDate) {
                sql.append(" , ");
                addSqlValue(sql, gHostTransDisp.getShelfLifeExpire(), false);
            }
            if (insertLotNumber) {
                sql.append(" , ");
                addSqlValue(sql, gHostTransDisp.getLotCode(), false);
            }

            sql.append(" )");

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            sqlQuery.executeUpdate();

            response = true;
            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
            if (tx != null) {
                tx.rollback();
            }
        }
        return response;
    }

    public Boolean processLotSnTraceableDeliveryEnabled(GHostTrans gHostTrans, Long orgId, Long interfaceTransactionId, SessionFactory sessionFactoryORA,
                                                        Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = sessionFactoryORA.openSession();
        try {
            Long transactionInterfaceId = null;
            if (serialNumPopulated()) {
                Object resultField = getFieldFromTipQaItemMasterVByGHostTrans("SERIAL_NUMBER_CONTROL_CODE", gHostTrans,
                        orgId, sessionFactoryORA);
                Long serialNumberControlCode = ((BigDecimal) resultField).longValue();
                if (notNull(serialNumberControlCode) && serialNumberControlCode != 1L) {
                    transactionInterfaceId = performSerialNumberDeliverTransaction(gHostTrans, orgId, interfaceTransactionId,
                            sessionFactoryORA);
                } else {
                    /*TODO SHOW ERROR MESSAGE*/
                }
            }

            Boolean insertLotNumber = true;
            Boolean insertLotExpirationDate = true;

            if (shelfLifeExpirePopulated()) {
                Object resultField = getFieldFromTipQaItemMasterVByGHostTrans("TRACE_BY_SHELF_LIFE", gHostTrans, orgId, sessionFactoryORA);
                String traceByShelfLife = (String) resultField;
                if (notNull(traceByShelfLife) && ("F").equals(traceByShelfLife)) {
                    insertLotExpirationDate = false;
                    /*TODO SHOW ERROR MESSAGE*/
                }
            }

            if (lotCodePopulated()) {
                Object resultField = getFieldFromTipQaItemMasterVByGHostTrans("TRACE_BY_LOT_CODE", gHostTrans, orgId, sessionFactoryORA);
                String traceByLotCode = (String) resultField;
                if (notNull(traceByLotCode) && ("F").equals(traceByLotCode)) {
                    insertLotNumber = false;
                    /*TODO SHOW ERROR MESSAGE*/
                }
            }

            performLotCodeDeliverTransaction(insertLotNumber, insertLotExpirationDate, gHostTrans, orgId,
                                transactionInterfaceId, interfaceTransactionId, sessionFactoryORA);

        } catch (Exception e) {
            e.printStackTrace();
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
        int transactionOption = agentInfo.getInterfaceOptions().getQAToOracleOptionsData().transactionOption;
        try {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ReceiverOut Agent", logs);
            if (gHostTrans.isEmpty()) {
                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Exiting ReceiverOut: No GHostTrans Records", logs);
            }
            else {
                List<Object[]> orgCodeToOrgIdMap = getOrgCodeToOrgIdMap(sessionFactoryORA);
                Boolean hasMultipleRows ;
                Long orgId = getOrgIdFromMap(orgCodeToOrgIdMap, agentInfo);

                /*DELIVERY DISABLED*/
                if ((transactionOption == 0 || transactionOption == 1) ) {
                    hasMultipleRows = hasMultipleRowsWithConfig(gHostTrans, "F", "F", logId, agentInfo, logs);
                    if(hasMultipleRows) {
                        processDeliveryDisable(gHostTrans, orgId, sessionFactoryORA, logId, true, agentInfo, logs);
                    }
                }

                /*DELIVERY ENABLED*/
                if (transactionOption == 2) {
                    hasMultipleRows = hasMultipleRowsWithConfig(gHostTrans, "F", "F", logId, agentInfo, logs);
                    if (hasMultipleRows) {
                        processDeliveryEnable(gHostTrans, orgId, false, sessionFactoryORA, logId, agentInfo, logs);
                    }
                }

                /*LOT/SN-TRACEABLE*/
                if (transactionOption == 2) {
                    hasMultipleRows = hasMultipleRowsWithConfig(gHostTrans, "T", "T", logId, agentInfo, logs);
                    processDeliveryEnable(gHostTrans, orgId, true, sessionFactoryORA, logId, agentInfo, logs);
                }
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
