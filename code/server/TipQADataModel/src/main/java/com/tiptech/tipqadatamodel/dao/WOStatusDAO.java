// LINT_TAG C0973759B94051ECDCB3AF84D0591F795C6D126FA3132FD0ECCE20158997E470
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.WOIPRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WONCRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WOTCRecordsDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.WOTIRecordsDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "WOStatusDAO")
@Transactional
public class WOStatusDAO extends BaseDAO {

    @Autowired
    private TraceableConfigurationListDAO traceableConfigurationListDAO;

    final static Logger logger = LogManager.getLogger(WOStatusDAO.class);

    private String getRepairOrderSubQueryText() {
        return " (SELECT work_order FROM g_work_orders WHERE repair_number = :repairNumber AND r_status = 'A' AND business_unit = :businessUnit) ";
    }

    public List<WOIPRecordsDTO> getWOIPRecords(String businessUnit, String masterBusinessUnit, String orderNum, String operation, String stepOrder, String subStepOrder, List<String> serials, String partNum, boolean repairOrderView, String repairOrderNumber) {

        List<WOIPRecordsDTO> response = new ArrayList();

        if (businessUnit != null && ((!repairOrderView && orderNum != null) || (repairOrderView && repairOrderNumber != null))) {
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT ");
            if (repairOrderView || serials != null) {   //Display any serial numbers when viewing repair order.
                sql.append("T.SERIAL_NUM,");
            } else {
                sql.append("'' as SERIAL_NUM,");
            }
            sql.append(" IP.IPSN, IP.INSP_STATUS, IP.OPERATION_CODE, IP.STEP_ORDER, IP.STEP_ORDER_SUB, IP.DATE_INSP, IP.STARTED_BY, IP.DATE_COMPLETED, IP.INSP_BY, IP.PART_NUMBER, IP.IP_RECORD_PK, ( \n");
            sql.append("    SELECT PART_DESC \n");
            sql.append("    FROM G_ITEM_MASTER \n");
            sql.append("    WHERE IP.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
            sql.append("    AND BUSINESS_UNIT IN (:businessUnit,:masterBusinessUnit)) \n");
            sql.append("    AS PART_DESC, N.NCNUMBER, N.NC_STATUS, IP.TYPE_CODE, ( \n");
            sql.append("    SELECT LAUNCH_EXTERNAL_TYPE \n");
            sql.append("    FROM G_OPERATION \n");
            sql.append("    WHERE OPERATION_CODE = IP.OPERATION_CODE \n");
            sql.append("    AND PLAN_NUMBER = 0 \n");
            sql.append("    AND PLAN_REVISION = 0 \n");
            sql.append("    AND BUSINESS_UNIT IN (:businessUnit,:masterBusinessUnit)) AS OPERATION_METHOD, \n");
            sql.append("    IP.WORK_ORDER \n");
            sql.append("FROM IP_RECORD IP \n");
            if (repairOrderView || serials != null) {
                sql.append("INNER JOIN IP_TRANSACT T ON (IP.IPSN = T.IPSN AND IP.BUSINESS_UNIT = T.BUSINESS_UNIT) \n");
            }
            sql.append("LEFT OUTER JOIN NONCONFORM N ON ( \n");
            sql.append("(N.MOD_LINK_FROM = 'IP' AND N.MOD_LINK_SN = IP.IPSN AND N.BUSINESS_UNIT = IP.BUSINESS_UNIT) ");
            if (repairOrderView || serials != null) {
                sql.append("OR (N.NCSN = T.CHILD_NCSN AND N.BUSINESS_UNIT = IP.BUSINESS_UNIT)) \n");
            } else {
                sql.append(")");
            }
            if (!repairOrderView) {
                sql.append("WHERE IP.WORK_ORDER = :orderNum \n");
            } else {
                sql.append("WHERE IP.WORK_ORDER IN ");
                sql.append(getRepairOrderSubQueryText());
            }
            sql.append("AND IP.R_STATUS = 'A' \n");
            if (operation != null) {
                sql.append("AND IP.OPERATION_CODE = :operation \n");
            }
            if (stepOrder != null) {
                sql.append("AND IP.STEP_ORDER = :stepOrder \n");
            }
            if (subStepOrder != null) {
                sql.append("AND IP.STEP_ORDER_SUB = :subStepOrder \n");
            }
            if (!repairOrderView && partNum != null) {  //Do not query on part number when viewing repair orders
                sql.append("AND IP.PART_NUMBER = :partNum \n");
            }
            if (!repairOrderView && serials != null) {  //Do not query on serial numbers when viewing repair orders
                sql.append("AND T.SERIAL_NUM IN (:serials) \n");
            }
            sql.append("ORDER BY IP.IPSN \n");
            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("masterBusinessUnit", ((masterBusinessUnit != null) ? masterBusinessUnit : StringHelper.EMPTY_STRING));
            if (!repairOrderView) {
                query.setParameter("orderNum", orderNum);
            } else {
                query.setParameter("repairNumber", repairOrderNumber);
            }
            if (!repairOrderView && serials != null) {   //Do not query on serial numbers when viewing repair orders
                query.setParameterList("serials", serials);
            }
            if (operation != null) {
                query.setParameter("operation", operation);
            }
            if (stepOrder != null) {
                query.setParameter("stepOrder", stepOrder);
            }
            if (subStepOrder != null) {
                query.setParameter("subStepOrder", subStepOrder);
            }
            if (!repairOrderView && partNum != null) {  //Do not query on part number when viewing repair orders
                query.setParameter("partNum", partNum);
            }
            //Get query response and convert it to required return object:
            List<Object[]> queryResponse = query.list();
            WOIPRecordsDTO woIPRecordsDTO = null;

            for (Object[] record : queryResponse) {
                woIPRecordsDTO = new WOIPRecordsDTO();
                woIPRecordsDTO.updateObject(record);
                response.add(woIPRecordsDTO);
            }
        }
        return response;
    }

    public List<WONCRecordsDTO> getWONCRecords(String businessUnit, String masterBusinessUnit, String orderNum, String operation, String stepOrder, String subStepOrder, List<String> serials, String partNum, Boolean repairOrderView, String repairOrderNumber) {
        List<WONCRecordsDTO> response = new ArrayList();
        if (businessUnit == null || ((!repairOrderView && orderNum == null) || (repairOrderView && repairOrderNumber == null))) {
            return response;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);

        if (repairOrderView || serials != null) {
            sql.append("SELECT S.SN, N.OPERATION_CODE, N.STEP_ORDER, N.NCNUMBER, N.NC_STATUS, N.NC_DATE_CREAT, N.NC_INSPECTOR, N.NC_DATE_CLS, N.WHO_MODIFIED, NT.ACTIVATE_DISPOSITION_MANAGER, N.NCSN, N.WORK_ORDER \n");
            sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER S, NC_TYPE_HIST NT \n");
            sql.append("WHERE N.NCSN = S.NCSN AND N.BUSINESS_UNIT = S.BUSINESS_UNIT ");
            if (!repairOrderView && serials != null) {
                sql.append("AND S.SN IN (:serials) \n");
            }
            sql.append("AND ( \n");
        } else {
            sql.append("SELECT '' as SN, N.OPERATION_CODE, N.STEP_ORDER, N.NCNUMBER, N.NC_STATUS, N.NC_DATE_CREAT, N.NC_INSPECTOR, N.NC_DATE_CLS, N.WHO_MODIFIED, NT.ACTIVATE_DISPOSITION_MANAGER, N.NCSN, N.WORK_ORDER \n");
            sql.append("FROM NONCONFORM N, NC_TYPE_HIST NT\n");
            sql.append("WHERE ( ");
        }
        if (!repairOrderView) {
            sql.append("    (N.WORK_ORDER = :orderNum) \n");
        } else {
            sql.append("    (N.WORK_ORDER IN ");
            sql.append(getRepairOrderSubQueryText());
            sql.append(") ");
        }
        sql.append("    OR ( \n");
        sql.append("        N.NCSN IN ( \n");
        sql.append("            SELECT NCSN \n");
        sql.append("            FROM NC_MULTIPLE_WORK_ORDERS NMWO \n");
        if (!repairOrderView) {
            sql.append("            WHERE NMWO.WORK_ORDER = :orderNum \n");
        } else {
            sql.append("            WHERE NMWO.WORK_ORDER IN ");
            sql.append(getRepairOrderSubQueryText());
        }
        sql.append("            AND NMWO.BUSINESS_UNIT = :businessUnit))) \n");
        sql.append("AND N.NC_TYPE = NT.TYPE_CODE AND N.NC_TYPE_REV = NT.TYPE_REV AND NT.BUSINESS_UNIT = :businessUnit \n");
        if (operation != null && stepOrder != null && subStepOrder != null) {
            sql.append("AND ((NC_STATUS = 'NEW' AND OPERATION_CODE = :operation AND STEP_ORDER = :stepOrder AND STEP_ORDER_SUB = :subStepOrder) ");
            sql.append("OR ");
            sql.append("(NC_STATUS IN ('WD', 'WA') AND HOLD_OPERATION_CODE = :operation AND HOLD_STEP_ORDER = :stepOrder AND HOLD_STEP_ORDER_SUB = :subStepOrder) ");
            sql.append("OR ");
            sql.append("(NC_STATUS IN ('WCL', 'CLS') AND ");
            sql.append("  ((REWORK_OPERATION_CODE = :operation AND REWORK_STEP_ORDER = :stepOrder AND REWORK_STEP_ORDER_SUB = :subStepOrder) ");
            sql.append("  OR ");
            sql.append("  (((REWORK_OPERATION_CODE IS NULL OR REWORK_OPERATION_CODE = '') AND (REWORK_STEP_ORDER IS NULL) AND (REWORK_STEP_ORDER_SUB IS NULL)) ");
            sql.append("    AND HOLD_OPERATION_CODE = :operation AND HOLD_STEP_ORDER = :stepOrder AND HOLD_STEP_ORDER_SUB = :subStepOrder))))");
        }
        //JPC 2/25/16 ID#31994 Code was missing the NC_PN where clause. 
        if (!repairOrderView && partNum != null) {
            sql.append("AND N.NC_PN = :partNum \n");
        }
        sql.append("AND N.BUSINESS_UNIT = :businessUnit AND N.NC_STATUS <> 'VD'  \n");
        sql.append("ORDER BY N.NCSN \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        logger.log(Level.DEBUG, "The query information is : " + sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        if (!repairOrderView) {
            query.setParameter("orderNum", orderNum);
        } else {
            query.setParameter("repairNumber", repairOrderNumber);
        }
        if (operation != null && stepOrder != null && subStepOrder != null) {
            query.setParameter("operation", operation);
            query.setParameter("stepOrder", stepOrder);
            query.setParameter("subStepOrder", subStepOrder);
        }
        if (!repairOrderView && partNum != null) {
            query.setParameter("partNum", partNum);
        }
        if (!repairOrderView && serials != null) {
            query.setParameterList("serials", serials);
        }
        //Get query response and convert it to required return object:
        List<Object[]> queryResponse = query.list();
        WONCRecordsDTO woNCRecordsDTO = null;
        for (Object[] record : queryResponse) {
            woNCRecordsDTO = new WONCRecordsDTO();
            woNCRecordsDTO.updateObject(record);
            response.add(woNCRecordsDTO);
        }
        return response;
    }

    public List<WOTCRecordsDTO> getWOTCRecords(String businessUnit, String masterBusinessUnit, String orderNum, String operation, String stepOrder, String subStepOrder, List<String> serials, String partNum, Boolean repairOrderView, String repairOrderNumber, boolean isSerialized) {
        List<WOTCRecordsDTO> response = new ArrayList();
//        Boolean isSerailized = (serials == null || serials.isEmpty()) ? false : true;
        if (businessUnit == null || ((!repairOrderView && orderNum == null) || (repairOrderView && repairOrderNumber == null))) {
            return response;//Malformed input.
        }

        if ((serials == null || serials.isEmpty()) && !isSerialized) {
            String workOrderAsLotCode = traceableConfigurationListDAO.checkWOasLotCode(businessUnit);
            if ("F".equals(workOrderAsLotCode)) {
                return response;
            }
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT UL_SERIAL_NUMBER, UL_PART_NUMBER, IS_CONFIG_COMPLETE, DEVICE_APPROVED, UL_OPERATION, DATE_MODIFIED, WHO_MODIFIED, UL_LOT_CODE, WORK_ORDER, ULSN \n");
//        if (isSerailized) {
//            sql.append("SELECT UL_SERIAL_NUMBER, UL_PART_NUMBER, IS_CONFIG_COMPLETE, DEVICE_APPROVED, UL_OPERATION, DATE_MODIFIED, WHO_MODIFIED \n");
//        } else {
//            sql.append("SELECT UL_SERIAL_NUMBER, UL_PART_NUMBER, IS_CONFIG_COMPLETE, DEVICE_APPROVED, UL_OPERATION, DATE_MODIFIED, WHO_MODIFIED, UL_LOT_CODE  \n");
//        }
        sql.append("FROM SN_UPPER_LEVEL \n");
        sql.append("WHERE (BUSINESS_UNIT = :businessUnit) \n");
        if (isSerialized) {
            if (!repairOrderView) {
                sql.append("AND (WORK_ORDER = :orderNum) \n");
            } else {
                sql.append("AND WORK_ORDER IN ");
                sql.append(getRepairOrderSubQueryText());
                sql.append(" \n");
            }
        } else {
            if (!repairOrderView) {
                sql.append("AND (UL_LOT_CODE = :orderNum) \n");
            } else {
                sql.append("AND UL_LOT_CODE IN ");
                sql.append(getRepairOrderSubQueryText());
                sql.append(" \n");
            }
        }
        if (!repairOrderView && partNum != null) {
            sql.append("AND (UL_PART_NUMBER = :partNum) \n");
        }
        if (!repairOrderView && isSerialized) {
            sql.append("AND (UL_SERIAL_NUMBER in (:serials)) \n");
        }
        sql.append("AND (SN_UPPER_LEVEL.R_STATUS = 'A') \n");

        if (isSerialized) {
            sql.append("ORDER BY UL_PART_NUMBER, UL_SERIAL_NUMBER \n");
        } else {
            sql.append("ORDER BY UL_PART_NUMBER, UL_LOT_CODE \n");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        if (!repairOrderView) {
            query.setParameter("orderNum", orderNum);
        } else {
            query.setParameter("repairNumber", repairOrderNumber);
        }
        if (!repairOrderView && isSerialized) {
            query.setParameterList("serials", serials);
        }
        if (!repairOrderView && partNum != null) {
            query.setParameter("partNum", partNum);
        }
        //Get query response and convert it to required return object:
        List<Object[]> queryResponse = query.list();
        WOTCRecordsDTO woTCRecordsDTO = null;
        for (Object[] record : queryResponse) {
            woTCRecordsDTO = new WOTCRecordsDTO();
            woTCRecordsDTO.updateObject(record, isSerialized);
            response.add(woTCRecordsDTO);
        }
        return response;
    }

    public List<WOTIRecordsDTO> getWOTIRecords(String businessUnit, String masterBusinessUnit, String orderNum, String operation, String stepOrder, String subStepOrder, List<String> serials, String partNum, Boolean repairOrderView, String repairOrderNumber) {
        List<WOTIRecordsDTO> response = new ArrayList();
        if (businessUnit == null || ((!repairOrderView && orderNum == null) || (repairOrderView && repairOrderNumber == null))) {
            return response;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT S.SERIALNUM, S.SNSN, S.DATE_CODE_QUANTITY, S.DEFECT_QTY, S.DEFECTNUM, \n");
        sql.append("S.RETEST_INSP, S.OPERATION, S.STEP_ORDER, S.STEP_ORDER_SUB, S.OPDATETIME, S.OPERATOR, \n");
        sql.append("G.LAUNCH_EXTERNAL_TYPE AS OPERATION_METHOD, S.WORK_ORDER \n");
        sql.append("FROM SN_TRANS_HIST S, G_OPERATION G \n");
        sql.append("WHERE (S.BUSINESS_UNIT = :businessUnit) \n");
        if (!repairOrderView) {
            sql.append("AND (S.WORK_ORDER = :orderNum) \n");
        } else {
            sql.append("AND S.WORK_ORDER IN ");
            sql.append(getRepairOrderSubQueryText());
            sql.append(" \n");
        }
        sql.append("AND (G.OPERATION_CODE = S.OPERATION) \n");
        sql.append("AND (G.PLAN_NUMBER = 0) \n");
        sql.append("AND (G.PLAN_REVISION = 0) \n");
        sql.append("AND G.BUSINESS_UNIT IN (:businessUnit,:masterBusinessUnit) \n");
        sql.append("AND G.LAUNCH_EXTERNAL_TYPE = 'S' \n"); //Only view Operation Method "S" records in WO Status Test / Inspection grid view.
        if (operation != null) {
            sql.append("AND (S.OPERATION = :operation) \n");
        }
        if (stepOrder != null) {
            sql.append("AND (S.STEP_ORDER = :stepOrder) \n");
        }
        if (subStepOrder != null) {
            sql.append("AND (S.STEP_ORDER_SUB = :subStepOrder) \n");
        }
        if (!repairOrderView && partNum != null) {
            sql.append("AND (S.PART_NUMBER = :partNum) \n");
        }
        if (!repairOrderView && serials != null) {
            sql.append("AND (S.SERIALNUM in (:serials)) \n");
        }
        sql.append("AND (S.R_STATUS = 'A') \n");
        sql.append("ORDER BY S.SERIALNUM, S.SNSN \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        if (operation != null) {
            query.setParameter("operation", operation);
        }
        if (stepOrder != null) {
            query.setParameter("stepOrder", stepOrder);
        }
        if (subStepOrder != null) {
            query.setParameter("subStepOrder", subStepOrder);
        }
        if (!repairOrderView && partNum != null) {
            query.setParameter("partNum", partNum);
        }
        if (!repairOrderView && serials != null) {
            query.setParameterList("serials", serials);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", ((masterBusinessUnit != null) ? masterBusinessUnit : StringHelper.EMPTY_STRING));
        if (!repairOrderView) {
            query.setParameter("orderNum", orderNum);
        } else {
            query.setParameter("repairNumber", repairOrderNumber);
        }
        //Get query response and convert it to required return object:
        List<Object[]> queryResponse = query.list();
        WOTIRecordsDTO woTIRecordsDTO = null;
        for (Object[] record : queryResponse) {
            woTIRecordsDTO = new WOTIRecordsDTO();
            woTIRecordsDTO.updateObject(record);
            response.add(woTIRecordsDTO);
        }
        return response;
    }
    
    public boolean updateWorkOrderStatusRecord(GWorkOrders gWorkOrders){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.update(gWorkOrders);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public GWorkOrders getWorkOrderStatusRecord(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getWorkOrderStatusRecord(workOrder, businessUnit, session);
    }
    
    public GWorkOrders getWorkOrderStatusRecord(String workOrder, String businessUnit, Session session){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GWorkOrders gWorkOrderRecord = (GWorkOrders) queryList(GWorkOrders.class, conditions, session);
        return gWorkOrderRecord;
    }

    public GWorkOrders getWorkOrderStatusRecord(String workOrder, List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        GWorkOrders gWorkOrderRecord = (GWorkOrders) queryList(GWorkOrders.class, conditions);
        return gWorkOrderRecord;
    }
}
