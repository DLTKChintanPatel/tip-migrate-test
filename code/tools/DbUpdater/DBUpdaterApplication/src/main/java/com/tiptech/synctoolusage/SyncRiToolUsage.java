package com.tiptech.synctoolusage;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.util.GetSessionFactoryForConfiguration;
import com.tiptech.util.ZNextIdGenerator;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import java.math.BigDecimal;
import java.sql.Connection;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Date;
import java.util.Map;

import static java.util.Objects.isNull;

public class SyncRiToolUsage {
    private SessionFactory sessionFactory;
    private Session session;

    /*
    * Due to a defect in RI, many RI Tool Usage records were not populated in GT Master Usage.
    * This method syncs those old data.
    * */
    public void syncOldData(ConnectionSettings connectionSettings) throws Exception {
        sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
        try {
            session = sessionFactory.openSession();
            session.doWork(connection -> connection.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED)); // Set lower isolation level
            List<GtMasterUsage> gtMasterUsageList = this.fetchOutOfSyncData();
            this.saveGtMasterUsage(gtMasterUsageList);
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private List<GtMasterUsage> fetchOutOfSyncData() throws Exception {
        String sql = """
                SELECT
                	RI.RECEIVER_NUM, RI.PART_NUMBER, RI.WORK_ORDER, RI.STEP_ORDER, RI.WDS_PROJECT, RI.FACTORY_CODE, RI.LOCATION, RI.PROGRAM_CODE,
                	RRTU.USAGE_SN, RRTU.BUSINESS_UNIT, RRTU.TOOL_NUM, RRTU.LOGINID, RRTU.CRIT_CODE, RRTU.DATE_USED, AIB.DEPT_NUM, GP.CONTRACT
                FROM RI_RESULT_TOOL_USAGE RRTU
                LEFT JOIN RI_RECORD RI ON RI.BUSINESS_UNIT = RRTU.BUSINESS_UNIT AND RI.RISN = RRTU.RISN
                LEFT JOIN GT_MASTER GT ON RRTU.BUSINESS_UNIT = GT.BUSINESS_UNIT AND RRTU.TOOL_NUM = GT.TOOL_NUM
                LEFT JOIN GT_MASTER_USAGE GMU ON GMU.BUSINESS_UNIT = RRTU.BUSINESS_UNIT AND RRTU.RISN = GMU.MODULE_SN AND GMU.MODULE = 'RI'
                LEFT JOIN G_PROJECT GP ON GP.BUSINESS_UNIT = RI.BUSINESS_UNIT AND GP.PROJECT = RI.WDS_PROJECT
                LEFT JOIN AC_IDS_BUM AIB ON AIB.BUSINESS_UNIT = RI.BUSINESS_UNIT AND AIB.LOGINID = RI.WHO_MODIFIED
                WHERE RI.INSP_STATUS = 'C' AND GMU.MODULE_SN IS NULL
                ORDER BY RI.DATE_COMPLETED ASC
                """;
        NativeQuery query = session.createNativeQuery(sql);
        List<GtMasterUsage> response = new ArrayList<>();
        List<Object[]> queryResponseList = query.list();
        for (Object[] queryResponse : queryResponseList) {
            response.add(this.createGtMasterUsageRecord(queryResponse));
        }
        return response;
    }

    private GtMasterUsage createGtMasterUsageRecord(Object[] queryResult) {
        GtMasterUsage gtMasterUsage = new GtMasterUsage();

        gtMasterUsage.setModule("RI");
        gtMasterUsage.setReceiverNum((String)queryResult[0]);
        gtMasterUsage.setPartNumber((String)queryResult[1]);
        gtMasterUsage.setWorkOrder((String)queryResult[2]);
        if (!isNull(queryResult[3])) {
            gtMasterUsage.setStepOrder(((BigDecimal)queryResult[3]).longValue());
        }
        gtMasterUsage.setStepOrderSub(gtMasterUsage.getStepOrder());
        gtMasterUsage.setProject((String)queryResult[4]);
        gtMasterUsage.setFactoryCode((String)queryResult[5]);
        gtMasterUsage.setLocateCode((String)queryResult[6]);
        gtMasterUsage.setProgramCode((String)queryResult[7]);
        gtMasterUsage.setModuleSn(((BigDecimal)queryResult[8]).longValue());
        gtMasterUsage.setBusinessUnit((String)queryResult[9]);
        gtMasterUsage.setToolNum((String)queryResult[10]);
        gtMasterUsage.setLoginid((String)queryResult[11]);
        gtMasterUsage.setCritCode((String)queryResult[12]);
        if (!isNull(queryResult[13])) {
            gtMasterUsage.setDateUsed((Date)queryResult[13]);
        }
        gtMasterUsage.setDeptNumber((String)queryResult[14]);
        gtMasterUsage.setContract((String)queryResult[15]);

        return gtMasterUsage;
    }

    private void saveGtMasterUsage(List<GtMasterUsage> gtMasterUsageList) throws Exception {
        final int BATCH_SIZE = 500;
        ZNextIdGenerator zNextIdGenerator = new ZNextIdGenerator();
        Map<String, ZNextId> zNextIdBuMap = new HashMap<>();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(5000);
        try {
            for (int i = 0; i < gtMasterUsageList.size(); i += BATCH_SIZE) {
                int endIndex = Math.min(i + BATCH_SIZE, gtMasterUsageList.size());
                List<GtMasterUsage> currentBatch = gtMasterUsageList.subList(i, endIndex);
                long usageSn;
                for (GtMasterUsage gtMasterUsage : currentBatch) {
                    if(zNextIdBuMap.containsKey(gtMasterUsage.getBusinessUnit())) {
                        usageSn = zNextIdBuMap.get(gtMasterUsage.getBusinessUnit()).getNextId() + 1;
                        zNextIdBuMap.get(gtMasterUsage.getBusinessUnit()).setNextId(usageSn);
                    } else {
                        ZNextId zNextId = zNextIdGenerator.getNext(sessionFactory.openStatelessSession(), "GT_MASTER_USAGE", gtMasterUsage.getBusinessUnit(), "GT_USAGE_SN");
                        usageSn = zNextId.getNextId();
                        zNextIdBuMap.put(gtMasterUsage.getBusinessUnit(), zNextId);
                    }
                    gtMasterUsage.setGtUsageSn(usageSn);
                    this.insertGtMasterUsageWithRawSql(gtMasterUsage);
                }
                session.flush();
                session.clear();
            }
            this.saveZNextId(zNextIdBuMap);
            tx.commit();
        } catch (Exception exception) {
            if (tx != null) {
                tx.rollback();
            }
            throw exception;
        }
    }

    private void insertGtMasterUsageWithRawSql(GtMasterUsage gtMasterUsage) {
        String insertSql = """
                INSERT INTO GT_MASTER_USAGE (
                    GT_USAGE_SN, MODULE_SN, MODULE, TOOL_NUM, RECEIVER_NUM, PART_NUMBER,
                    DATE_USED, LOGINID, CRIT_CODE, BUSINESS_UNIT, WORK_ORDER, OPERATION,
                    STEP_ORDER, PROJECT, FACTORY_CODE, LOCATE_CODE, WORK_CENTER,
                    DEPT_NUMBER, CONTRACT, PROGRAM_CODE, STEP_ORDER_SUB
                ) VALUES (
                    :gtUsageSn, :moduleSn, :module, :toolNum, :receiverNum, :partNumber,
                    :dateUsed, :loginid, :critCode, :businessUnit, :workOrder, :operation,
                    :stepOrder, :project, :factoryCode, :locateCode, :workCenter,
                    :deptNumber, :contract, :programCode, :stepOrderSub
                )
                """;

        NativeQuery insertQuery = session.createNativeQuery(insertSql);
        insertQuery.setParameter("gtUsageSn", gtMasterUsage.getGtUsageSn());
        insertQuery.setParameter("moduleSn", gtMasterUsage.getModuleSn());
        insertQuery.setParameter("module", gtMasterUsage.getModule());
        insertQuery.setParameter("toolNum", gtMasterUsage.getToolNum());
        insertQuery.setParameter("receiverNum", gtMasterUsage.getReceiverNum());
        insertQuery.setParameter("partNumber", gtMasterUsage.getPartNumber());
        insertQuery.setParameter("dateUsed", gtMasterUsage.getDateUsed());
        insertQuery.setParameter("loginid", gtMasterUsage.getLoginid());
        insertQuery.setParameter("critCode", gtMasterUsage.getCritCode());
        insertQuery.setParameter("businessUnit", gtMasterUsage.getBusinessUnit());
        insertQuery.setParameter("workOrder", gtMasterUsage.getWorkOrder());
        insertQuery.setParameter("operation", gtMasterUsage.getOperation());
        insertQuery.setParameter("stepOrder", gtMasterUsage.getStepOrder());
        insertQuery.setParameter("project", gtMasterUsage.getProject());
        insertQuery.setParameter("factoryCode", gtMasterUsage.getFactoryCode());
        insertQuery.setParameter("locateCode", gtMasterUsage.getLocateCode());
        insertQuery.setParameter("workCenter", gtMasterUsage.getWorkCenter());
        insertQuery.setParameter("deptNumber", gtMasterUsage.getDeptNumber());
        insertQuery.setParameter("contract", gtMasterUsage.getContract());
        insertQuery.setParameter("programCode", gtMasterUsage.getProgramCode());
        insertQuery.setParameter("stepOrderSub", gtMasterUsage.getStepOrderSub());
        
        insertQuery.executeUpdate();
    }

    private void saveZNextId(Map<String, ZNextId> zNextIdBuMap) throws Exception {
        if (zNextIdBuMap.isEmpty()) {
            return;
        }
        for (Map.Entry<String, ZNextId> entry : zNextIdBuMap.entrySet()) {
            ZNextId zNextId = entry.getValue();
            session.merge(zNextId);
        }
        session.flush();
    }
}
