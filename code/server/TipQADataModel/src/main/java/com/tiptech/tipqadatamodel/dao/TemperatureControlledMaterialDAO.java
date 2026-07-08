// LINT_TAG E3BBCD790FCF3DC9D2563C8F1B097510F826C9007E8B752C40ABB11F46FCF14A
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import com.tiptech.tipqadatamodel.domain.TcmExcludedLocationCode;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.dto.AvailableMaterialRecordDTO;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;
import com.tiptech.tipqadatamodel.dto.InvAndInStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.InvStateAllocStatInfoDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryRecordDTO;
import com.tiptech.tipqadatamodel.dto.TcmBondingMaterialLabelDTO;
import com.tiptech.tipqadatamodel.dto.TcmFilteredWorkOrderBomDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Repository(value = "TemperatureControlledMaterialDAO")
@Transactional
public class TemperatureControlledMaterialDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(TemperatureControlledMaterialDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private TcmInventoryDAO tcmInventoryDAO;

    public List<ImSetup> getImSetupRevisionList(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<ImSetup> response = queryList(ImSetup.class, conditions);
        if(response != null) {
            response.sort((ImSetup u1, ImSetup u2) -> (u2.getRevision() - u1.getRevision()) < 0 ? -1 : 1);
        }
        return response;
    }

    public ImSetup getImSetupByRevision(long revision, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));
        return querySingle(ImSetup.class, conditions);
    }
    
    public long getMaxImSetupRevision(String businessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT MAX(REVISION) AS MAXSN FROM TCM_SETUP WHERE BUSINESS_UNIT = :bu ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXSN", StandardBasicTypes.LONG);
        query.setParameter("bu", businessUnit);
        Long max = (Long)query.uniqueResult();
        return max == null ? 0L : max;
    }
    
    public List<IMInventoryTransactionRecordDTO> getInventoryRecordForTransactionOut(String inventoryItemNumber, String partNumber, List<String> buList, List<String> withParentBuList) {
        List<IMInventoryTransactionRecordDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT TCM_INVENTORY.INVENTORY_ITEM_NUMBER, ");
        sql.append("        TCM_INVENTORY.INVENTORY_STATUS, ");
        sql.append("        TCM_INVENTORY.PART_NUMBER, ");
        sql.append("        G_ITEM_MASTER.PART_DESC, ");
        sql.append("        TCM_INVENTORY.LOT_CODE, ");
        sql.append("        TCM_INVENTORY.CONTAINER, ");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append("        TCM_INVENTORY.REMAINING_ROOM_MINUTES, ");
        sql.append("        TCM_INVENTORY.PRE_RELEASE_NUMBER, ");
        sql.append("        TCM_INVENTORY.BUSINESS_UNIT, ");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_WARNING_DAYS, ");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE, ");
        sql.append("        TCM_INVENTORY.COOLER_LIFE_WARNING_MINUTES, ");
        sql.append("        TCM_INVENTORY.TOOL_NUM, ");
        sql.append("        TCM_INVENTORY.PO_NUMBER, ");
        sql.append("        TCM_INVENTORY.DATE_OF_INVENTORY, ");
        sql.append("        TCM_INVENTORY.RECEIVED_BY, ");
        sql.append("        TCM_INVENTORY.RECEIVER_NUMBER, ");
        sql.append("        TCM_INVENTORY.REQUALIFICATION_PERFORMED, ");
        sql.append("        TCM_INVENTORY.INSPECTED_BY, ");
        sql.append("        TCM_INVENTORY.COMMENT_MTSN, ");
        sql.append("        TCM_INVENTORY.ATTACHMENT_GRP, ");
        sql.append("        TCM_INVENTORY.REVISION, ");
        sql.append("        TCM_INVENTORY.REVISED_BY, ");
        sql.append("        TCM_INVENTORY.DATE_REVISED, ");
        sql.append("        TCM_INVENTORY.RECEIVER_DISPOSITION, ");
        sql.append("        TCM_INVENTORY.CERTIFICATE_NUMBER, ");
        sql.append("        TCM_INVENTORY.R_STATUS, ");
        sql.append("        TCM_INVENTORY.TCM_INVENTORY_PK, ");
        sql.append("        TCM_INVENTORY.PO_LINE, ");
        sql.append("        TCM_INVENTORY.PO_RELEASE_NUM, ");
        sql.append("        TCM_INVENTORY.DATE_RECEIVER_COMPLETED, ");
        sql.append("        TCM_INVENTORY.TRANSACTION_SN, ");
        sql.append("        TCM_INVENTORY.CONTAINER_OPENED, ");
        sql.append("        TCM_INVENTORY.DATE_CONTAINER_OPENED, ");
        sql.append("        TCM_INVENTORY.PART_BUYER, ");
        sql.append("        TCM_INVENTORY.PART_PLANNER, ");
        sql.append("        TCM_INVENTORY.ROOM_LIFE_MINUTES, ");
        sql.append("        TCM_INVENTORY.REQUALIFICATION_LIMIT, ");
        sql.append("        TCM_INVENTORY.MSL_LEVEL, ");
        sql.append("        TCM_INVENTORY.MSDS_NUMBER, ");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_DAYS_WIP, ");
        sql.append("        TCM_INVENTORY.ROOM_LIFE_WARNING_MINUTES, ");
        sql.append("        TCM_INVENTORY.COOLER_LIFE_MINUTES, ");
        sql.append("        TCM_INVENTORY.LIFE_LIMIT_EXP_DATE, ");
        sql.append("        TCM_INVENTORY.INITIAL_CONTAINER_QTY, ");
        sql.append("        TCM_INVENTORY.REMAINING_CONTAINER_QTY, ");
        sql.append("        TCM_INVENTORY.REMAINING_HANDLING_LIFE_MINUTES ");
        sql.append(" FROM   TCM_INVENTORY ");
        sql.append("        LEFT JOIN RI_PO_LINE_ITEM ");
        sql.append("               ON ( RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER ");
        sql.append("                    AND RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE ");
        sql.append("                    AND RI_PO_LINE_ITEM.RELEASE_NUM = TCM_INVENTORY.PO_RELEASE_NUM ");
        sql.append("                    AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN (:withParentBuList) ) ");
        sql.append("        LEFT JOIN G_ITEM_MASTER ");
        sql.append("               ON ( G_ITEM_MASTER.PART_NUMBER = TCM_INVENTORY.PART_NUMBER  ");
        sql.append("                    AND G_ITEM_MASTER.BUSINESS_UNIT IN (:withParentBuList) ) ");
        sql.append("        LEFT JOIN G_ITEM_MASTER_EXT ");
        sql.append("               ON ( G_ITEM_MASTER_EXT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
        sql.append("                    AND G_ITEM_MASTER_EXT.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT ) ");
        sql.append(" WHERE  TCM_INVENTORY.INVENTORY_ITEM_NUMBER = :inventoryItemNumber ");
        sql.append(" AND  TCM_INVENTORY.PART_NUMBER = :partNumber ");
        sql.append("        AND TCM_INVENTORY.BUSINESS_UNIT IN (:buList) ");
        sql.append("        AND TCM_INVENTORY.R_STATUS = 'A' ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("inventoryItemNumber", inventoryItemNumber);
        query.setParameter("partNumber", partNumber);
        query.setParameterList("buList", buList);
        query.setParameterList("withParentBuList", withParentBuList);
        List<Object[]> records = query.list();
        for(Object[] record: records) {
            response.add(new IMInventoryTransactionRecordDTO(record, false));
        }
        return response;
    }
    
    public List<String> getAllChildWorkOrderList(String workOrder, List<String> buList, boolean cycleDetectionEnabled) {
        List<String> result = new ArrayList<>();
        // Bug 2700918: when cycle detection is enabled, track already-seen work orders so each
        // is traversed only once. A cyclic parent-child relationship (e.g. WO1 -> WO2, WO2 -> WO1)
        // would otherwise keep re-adding the same work orders to the frontier and loop forever
        // (infinite loading); it also prevents duplicate accumulation in diamond relationships.
        Set<String> visited = new HashSet<>();
        List<String> parentList = new ArrayList<>();
        result.add(workOrder);
        visited.add(workOrder);
        parentList.add(workOrder);
        while(!parentList.isEmpty()) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
            conditions.add(new QueryCondition(ConditionType.IN, "parentName", parentList));
            List<TCMWORelation> response = queryList(TCMWORelation.class, conditions);
            parentList.clear();
            if(response != null) {
                response.forEach(row -> {
                    String childName = row.getChildName();
                    // Flag OFF -> legacy behavior (add every child unconditionally).
                    if (cycleDetectionEnabled && !visited.add(childName)) {
                        return; // already visited - skip to break the cycle
                    }
                    result.add(childName);
                    parentList.add(childName);
                });
            }
        }
        return result;
    }
    
    public List<TcmFilteredWorkOrderBomDTO> getTcmFilteredWorkOrderBomList(List<String> businessUnitList, String workOrder, String commonPlanningGroup, boolean validateMatlAllocProject) {
        StringBuilder sql = new StringBuilder();

        sql.append("SELECT          SN_BOM_LOWER.TRACE_BY_LOT_CODE, ");
        sql.append("                SN_BOM_LOWER.TRACE_BY_SERIAL_NUMBER, ");
        sql.append("                SN_BOM_LOWER.TRACE_BY_SHELF_LIFE, ");
        sql.append("                SN_BOM_LOWER.STEP_ORDER, ");
        sql.append("                SN_BOM_LOWER.WORK_ORDER, ");
        sql.append("                G_ITEM_MASTER.PART_NUMBER, ");
        sql.append("                G_ITEM_MASTER.PART_DESC, ");
        sql.append("                G_WORK_ORDERS.PROJECT, ");
        if (validateMatlAllocProject) {
            sql.append("            G_PROJECT_TASK.TASK_NAME, ");
        } else {
            sql.append("            NULL, ");
        }
        sql.append("                SN_BOM_LOWER.LL_QUANTITY, ");
        sql.append("                SN_BOM_LOWER.LL_PN_REV, ");
        sql.append("                SN_BOM_LOWER.LL_COMPONENT_FIND_NUMBER, ");
        sql.append("                G_WORK_ORDERS.PLANNING_GROUP, ");
        sql.append("                SN_BOM_LOWER.LLSN, ");
        sql.append("                G_WORK_ORDERS.TASK_ID, ");
        sql.append("                G_WORK_ORDERS.PROJECT_ID, ");
        sql.append("                G_WORK_ORDERS.WAREHOUSE, ");
        sql.append("                SN_BOM_LOWER.SN_BOM_LOWER_PK, ");
        sql.append("                (SELECT SUM(TRANSACTION_QUANTITY) FROM G_LOT_TRANSACTIONS");
        sql.append("                        WHERE (G_WORK_ORDERS.WAREHOUSE is null or G_WORK_ORDERS.WAREHOUSE = '' or WAREHOUSE = G_WORK_ORDERS.WAREHOUSE)");
        sql.append("                            AND (PLANNING_GROUP = G_WORK_ORDERS.PLANNING_GROUP");
        if (!StringHelper.isNullorEmpty(commonPlanningGroup)) {
            sql.append("                            OR PLANNING_GROUP = :commonPlanningGroup");
        }
        sql.append("                             OR ((PLANNING_GROUP is null or PLANNING_GROUP = '' )");
        if (validateMatlAllocProject) {
            sql.append("                            AND (TASK_ID is null or TASK_ID = G_WORK_ORDERS.TASK_ID)");
            sql.append("                            AND (PROJECT_ID is null or PROJECT_ID = G_WORK_ORDERS.PROJECT_ID)");
        }
        sql.append("))");
        sql.append("                            AND BUSINESS_UNIT = SN_BOM_LOWER.BUSINESS_UNIT) LOT_AVAILABLE_QUANTITY, ") ;
        sql.append("                (SELECT SUM(TRANSACTION_QUANTITY) FROM G_SN_TRANSACTIONS");
        sql.append("                        WHERE (G_WORK_ORDERS.WAREHOUSE is null or G_WORK_ORDERS.WAREHOUSE = '' or WAREHOUSE = G_WORK_ORDERS.WAREHOUSE)");
        sql.append("                            AND (PLANNING_GROUP = G_WORK_ORDERS.PLANNING_GROUP");
        if(!StringHelper.isNullorEmpty(commonPlanningGroup)) {
            sql.append("                            OR PLANNING_GROUP = :commonPlanningGroup");
        }
        sql.append("                             OR ((PLANNING_GROUP is null or PLANNING_GROUP = '' )");
        if (validateMatlAllocProject) {
            sql.append("                            AND (TASK_ID is null or TASK_ID = G_WORK_ORDERS.TASK_ID)");
            sql.append("                            AND (PROJECT_ID is null or PROJECT_ID = G_WORK_ORDERS.PROJECT_ID)");
        }
        sql.append("))");
        sql.append("                            AND BUSINESS_UNIT = SN_BOM_LOWER.BUSINESS_UNIT) SN_AVAILABLE_QUANTITY ") ;
        sql.append("FROM            SN_BOM_LOWER ");
        sql.append("                LEFT JOIN G_ITEM_MASTER ");
        sql.append("	   		ON (SN_BOM_LOWER.LL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
        sql.append("	   			 AND G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append("                LEFT JOIN G_ITEM_MASTER_EXT ");
        sql.append("	   		ON (SN_BOM_LOWER.LL_PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER ");
        sql.append("	   			 AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append("                LEFT JOIN G_WORK_ORDERS ");
        sql.append("	   		ON (SN_BOM_LOWER.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER ");
        sql.append("	   			 AND G_WORK_ORDERS.BUSINESS_UNIT IN (:businessUnitList)) ");
        if (validateMatlAllocProject) {
            sql.append("                LEFT JOIN G_PROJECT_TASK ");
            sql.append("	   		ON (G_WORK_ORDERS.TASK_ID = G_PROJECT_TASK.TASK_ID ");
            sql.append("	   			 AND G_PROJECT_TASK.BUSINESS_UNIT IN (:businessUnitList)) ");
        }
        sql.append("WHERE          G_ITEM_MASTER_EXT.TEMPERATURE_CONTROLLED_ITEM = 'T' ");
        sql.append("               AND SN_BOM_LOWER.BUSINESS_UNIT IN (:businessUnitList)");
        if (!StringHelper.isNullorEmpty(workOrder)) {
            sql.append("               AND SN_BOM_LOWER.WORK_ORDER LIKE :workOrder");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        if (!StringHelper.isNullorEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }
        if(!StringHelper.isNullorEmpty(commonPlanningGroup)) {
            query.setParameter("commonPlanningGroup", commonPlanningGroup);
        }
        List<Object[]> records = query.list();
        
        List<TcmFilteredWorkOrderBomDTO> response = new ArrayList<>();
        for(Object[] record: records) {
            response.add(new TcmFilteredWorkOrderBomDTO(record));
        }
        return response;
    }
    
    public List<AvailableMaterialRecordDTO> getAvailableMaterialList(String wareHouse, String planningGroup, Long taskId, Long projectId, List<String> businessUnitList, boolean isSnTransaction) {
        StringBuilder sql = new StringBuilder();

        sql.append("SELECT          G_SN_TRANSACTIONS.G_SN_TRANSACTIONS_PK, ");
        sql.append("                G_SN_TRANSACTIONS.WAREHOUSE, ");
        sql.append("                G_SN_TRANSACTIONS.PART_NUMBER, ");
        sql.append("                G_SN_TRANSACTIONS.PART_DESC, ");
        sql.append("                G_SN_TRANSACTIONS.SUBINVENTORY, ");
        sql.append("                G_SN_TRANSACTIONS.ROW, ");
        sql.append("                G_SN_TRANSACTIONS.RACK, ");
        sql.append("                G_SN_TRANSACTIONS.BIN, ");
        sql.append("                G_SN_TRANSACTIONS.LOT_NUMBER, ");
        sql.append("                G_SN_TRANSACTIONS.PLANNING_GROUP, ");
        sql.append("                G_SN_TRANSACTIONS.TRANSACTION_QUANTITY, ");
        sql.append("                G_PROJECT_TASK.TASK_NAME, ");
        sql.append("                G_WORK_ORDERS.PROJECT, ");
        sql.append("                G_PROJECT_TASK.G_PROJECT_TASK_PK, ");
        sql.append("                G_WORK_ORDERS.G_WORK_ORDERS_PK, ");
        if (isSnTransaction) {
            sql.append("                G_SN_TRANSACTIONS.SERIALNUM ");
        } else {
            sql.append("                G_LOT_TRANSACTIONS.EXPIRATION_DATE ");
        }
        sql.append("FROM            G_SN_TRANSACTIONS ");
        sql.append("                LEFT JOIN G_PROJECT_TASK ");
        sql.append("	   		ON (G_PROJECT_TASK.TASK_ID = G_SN_TRANSACTIONS.TASK_ID ");
        sql.append("	   			 AND G_PROJECT_TASK.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append("                LEFT JOIN G_WORK_ORDERS ");
        sql.append("	   		ON (G_WORK_ORDERS.PROJECT_ID = G_SN_TRANSACTIONS.PROJECT_ID ");
        sql.append("	   			 AND G_WORK_ORDERS.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append("WHERE          G_SN_TRANSACTIONS.BUSINESS_UNIT IN (:businessUnitList) ");
        if (!StringHelper.isNullorEmpty(planningGroup)) {
            sql.append("           AND G_SN_TRANSACTIONS.PLANNING_GROUP = :planningGroup ");
        }
        if (taskId != null) {
            sql.append("           AND G_SN_TRANSACTIONS.TASK_ID = :taskId ");
        }
        if (projectId != null) {
            sql.append("           AND G_SN_TRANSACTIONS.PROJECT_ID = :projectId ");
        }
        if (!StringHelper.isNullorEmpty(wareHouse)) {
            sql.append("           AND G_SN_TRANSACTIONS.WAREHOUSE = :wareHouse ");
        }
        
        String sqlQuery = sql.toString();
        if (!isSnTransaction) {
            sqlQuery = sqlQuery.replace("G_SN_TRANSACTIONS", "G_LOT_TRANSACTIONS");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sqlQuery);
        query.setParameterList("businessUnitList", businessUnitList);
        if (!StringHelper.isNullorEmpty(planningGroup)) {
            query.setParameter("planningGroup", planningGroup);
        }
        if (taskId != null) {
            query.setParameter("taskId", taskId);
        }
        if (projectId != null) {
            query.setParameter("projectId", projectId);
        }
        if (!StringHelper.isNullorEmpty(wareHouse)) {
            query.setParameter("wareHouse", wareHouse);
        }
        List<Object[]> records = query.list();
        
        List<AvailableMaterialRecordDTO> response = new ArrayList<>();
        for(Object[] record: records) {
            response.add(new AvailableMaterialRecordDTO(record, isSnTransaction));
        }
        return response;
    }
    
    public List<IMInventoryTransactionRecordDTO> getInventoryRecordForTransactionOutWorkOrder(String workOrder, List<String> buList, List<String> withParentBuList, TcmPwadmin pwadmin, String statusType, boolean cycleDetectionEnabled) {
        List<String> workOrderList = getAllChildWorkOrderList(workOrder, withParentBuList, cycleDetectionEnabled);
        List<IMInventoryTransactionRecordDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT TCM_INVENTORY.INVENTORY_ITEM_NUMBER,  ");
        sql.append("                 TCM_TRANSACTION.INVENTORY_STATUS,  ");
        sql.append("                 TCM_INVENTORY.PART_NUMBER,  ");
        sql.append("                 G_ITEM_MASTER.PART_DESC,  ");
        sql.append("                 TCM_INVENTORY.LOT_CODE,  ");
        sql.append("                 TCM_INVENTORY.CONTAINER,  ");
        sql.append("                 IM_MATERIAL_ALLOCATION.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append("                 TCM_TRANSACTION.REMAINING_ROOM_MINUTES,  ");
        sql.append("                 TCM_INVENTORY.PRE_RELEASE_NUMBER,  ");
        sql.append("                 TCM_INVENTORY.BUSINESS_UNIT,  ");
        sql.append("                 TCM_INVENTORY.SHELF_LIFE_WARNING_DAYS,  ");
        sql.append("                 IM_MATERIAL_ALLOCATION.SHELF_LIFE_WIP_EXPIRATION_DATE, ");
        sql.append("                 TCM_INVENTORY.COOLER_LIFE_WARNING_MINUTES, ");
        sql.append("                 TCM_INVENTORY.TOOL_NUM, ");
        sql.append("                 TCM_INVENTORY.PO_NUMBER, ");
        sql.append("                 TCM_INVENTORY.DATE_OF_INVENTORY, ");
        sql.append("                 TCM_INVENTORY.RECEIVED_BY, ");
        sql.append("                 TCM_INVENTORY.RECEIVER_NUMBER, ");
        sql.append("                 TCM_INVENTORY.REQUALIFICATION_PERFORMED, ");
        sql.append("                 TCM_INVENTORY.INSPECTED_BY, ");
        sql.append("                 TCM_INVENTORY.COMMENT_MTSN, ");
        sql.append("                 TCM_INVENTORY.ATTACHMENT_GRP, ");
        sql.append("                 TCM_INVENTORY.REVISION, ");
        sql.append("                 TCM_INVENTORY.REVISED_BY, ");
        sql.append("                 TCM_INVENTORY.DATE_REVISED, ");
        sql.append("                 TCM_INVENTORY.RECEIVER_DISPOSITION, ");
        sql.append("                 TCM_INVENTORY.CERTIFICATE_NUMBER, ");
        sql.append("                 TCM_INVENTORY.R_STATUS, ");
        sql.append("                 TCM_INVENTORY.TCM_INVENTORY_PK, ");
        sql.append("                 TCM_INVENTORY.PO_LINE, ");
        sql.append("                 TCM_INVENTORY.PO_RELEASE_NUM, ");
        sql.append("                 TCM_INVENTORY.DATE_RECEIVER_COMPLETED, ");
        sql.append("                 TCM_TRANSACTION.TRANSACTION_SN, ");
        sql.append("                 TCM_INVENTORY.CONTAINER_OPENED, ");
        sql.append("                 TCM_INVENTORY.DATE_CONTAINER_OPENED, ");
        sql.append("                 TCM_INVENTORY.PART_BUYER, ");
        sql.append("                 TCM_INVENTORY.PART_PLANNER, ");
        sql.append("                 TCM_INVENTORY.ROOM_LIFE_MINUTES, ");
        sql.append("                 TCM_INVENTORY.REQUALIFICATION_LIMIT, ");
        sql.append("                 TCM_INVENTORY.MSL_LEVEL, ");
        sql.append("                 TCM_INVENTORY.MSDS_NUMBER, ");
        sql.append("                 TCM_INVENTORY.SHELF_LIFE_DAYS_WIP, ");
        sql.append("                 TCM_INVENTORY.ROOM_LIFE_WARNING_MINUTES, ");
        sql.append("                 TCM_INVENTORY.COOLER_LIFE_MINUTES, ");
        sql.append("                 TCM_INVENTORY.LIFE_LIMIT_EXP_DATE, ");
        sql.append("                 TCM_INVENTORY.INITIAL_CONTAINER_QTY, ");
        sql.append("                 TCM_TRANSACTION.REMAINING_CONTAINER_QTY, ");
        sql.append("                 TCM_TRANSACTION.REMAINING_HANDLING_LIFE_MINUTES, ");
        sql.append("                 IM_MATERIAL_ALLOCATION.WORK_ORDER,  ");
        sql.append("                 IM_MATERIAL_ALLOCATION.ALLOCATION_STATUS,  ");
        sql.append("                 TCM_WO_RELATION.P_NAME,  ");
        sql.append("                 IM_MATERIAL_ALLOCATION.REMAINING_COOLER_MINUTES  ");
        sql.append(" FROM   IM_MATERIAL_ALLOCATION  ");
        sql.append("        LEFT JOIN SN_LOWER_LEVEL ");
        sql.append("               ON IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK ");
        sql.append("        JOIN TCM_INVENTORY  ");
        sql.append("          ON IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER  ");
        sql.append("             AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT  ");
        sql.append("             AND SN_LOWER_LEVEL.LL_PART_NUMBER = TCM_INVENTORY.PART_NUMBER  ");
        sql.append("        LEFT JOIN TCM_TRANSACTION  ");
        sql.append("          ON IM_MATERIAL_ALLOCATION.TRANSACTION_SN = TCM_TRANSACTION.TRANSACTION_SN  ");
        sql.append("             AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = TCM_TRANSACTION.BUSINESS_UNIT  ");
        sql.append("        LEFT JOIN TCM_INV_STAT  ");
        sql.append("          ON TCM_INV_STAT.INVENTORY_STATUS = TCM_TRANSACTION.INVENTORY_STATUS  ");
        sql.append("             AND TCM_INV_STAT.BUSINESS_UNIT IN (:withParentBuList)   ");
        sql.append("        LEFT JOIN RI_PO_LINE_ITEM  ");
        sql.append("               ON ( RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER  ");
        sql.append("                    AND RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE  ");
        sql.append("                    AND RI_PO_LINE_ITEM.RELEASE_NUM = TCM_INVENTORY.PO_RELEASE_NUM  ");
        sql.append("                    AND RI_PO_LINE_ITEM.BUSINESS_UNIT  IN (:withParentBuList)  )  ");
        sql.append("        LEFT JOIN G_ITEM_MASTER  ");
        sql.append("               ON ( G_ITEM_MASTER.PART_NUMBER = TCM_INVENTORY.PART_NUMBER  ");
        sql.append("                    AND G_ITEM_MASTER.BUSINESS_UNIT  IN (:withParentBuList)  )  ");
        sql.append("        LEFT JOIN G_ITEM_MASTER_EXT  ");
        sql.append("               ON ( G_ITEM_MASTER_EXT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER  ");
        sql.append("                    AND G_ITEM_MASTER_EXT.BUSINESS_UNIT  IN (:withParentBuList) )  ");
        sql.append("        LEFT JOIN TCM_WO_RELATION  ");
        sql.append("               ON ( TCM_WO_RELATION.C_NAME = IM_MATERIAL_ALLOCATION.WORK_ORDER  ");
        sql.append("                    AND TCM_WO_RELATION.BUSINESS_UNIT  IN (:withParentBuList) )  ");
        sql.append(" WHERE  IM_MATERIAL_ALLOCATION.WORK_ORDER  IN (:workOrderList)   ");
        sql.append("        AND ( IM_MATERIAL_ALLOCATION.TRANSACTION_TYPE = 'P'  ");
        sql.append("            OR SN_LOWER_LEVEL.ISSUED_QUANTITY > 0 ) ");
        sql.append("        AND TCM_INVENTORY.BUSINESS_UNIT IN (:buList)  ");
        sql.append("        AND TCM_INVENTORY.R_STATUS = 'A'  ");
        sql.append(" AND (SN_LOWER_LEVEL.LL_ULSN IS NULL OR SN_LOWER_LEVEL.UL_REV = (SELECT MAX(SN_UPPER_LEVEL.UL_REV) " +
                "FROM SN_UPPER_LEVEL WHERE SN_LOWER_LEVEL.LL_ULSN = SN_UPPER_LEVEL.ULSN AND SN_LOWER_LEVEL.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT)) ");
//        sql.append("        AND TCM_INV_STAT.PREVENT_CHECK_OUT = 'F'  ");
//        if("F".equals(pwadmin.getAllowPreReleaseCheckOut())) {
//            sql.append("        AND TCM_INV_STAT.PRE_RELEASE = 'F'  ");
//        } else {
//            sql.append("        AND ( TCM_INV_STAT.PRE_RELEASE = 'F'  ");
//            sql.append("               OR ( TCM_INVENTORY.PRE_RELEASE_NUMBER IS NOT NULL )  ");
//            sql.append("               OR ( TCM_INVENTORY.PRE_RELEASE_NUMBER <> '' ) )  ");
//        }
//        sql.append("        AND TCM_INV_STAT.IN_ACTIVE = 'F'  ");
//        sql.append("        AND TCM_INV_STAT.R_STATUS = 'A'  ");
//        sql.append("        AND TCM_INV_STAT.STATUS = :statusType  ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("workOrderList", workOrderList);
        query.setParameterList("buList", buList);
        query.setParameterList("withParentBuList", withParentBuList);
        if(statusType == null) {
            statusType = "OUT";
        }
//        query.setParameter("statusType", statusType);
        List<Object[]> records = query.list();
        records.forEach((record) -> {
            response.add(new IMInventoryTransactionRecordDTO(record, true));
        });
        return response;
    }
    
    public TCMInventoryStatus getInventoryStatus(String inventoryStatus, List<String> buList) {
        return getInventoryStatus(null, inventoryStatus, buList);
    }
    public TCMInventoryStatus getInventoryStatus(Session session, String inventoryStatus, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "title", inventoryStatus));
        List<TCMInventoryStatus> inventoryStatusList =  session == null ?
                queryList(TCMInventoryStatus.class, conditions) :
                queryList(TCMInventoryStatus.class, conditions, session);
        if (inventoryStatusList.isEmpty()) {
            return null;
        }
        return inventoryStatusList.stream()
                .filter(x -> x.getBusinessUnit().equals(buList.get(0)))
                .findFirst().orElse(inventoryStatusList.get(0));
    }
    
    public TcmTransaction getTcmOutTransactionRecordByInvetoryNumber(String inventoryItemNumber, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "statusType", "OUT"));
        return querySingle(TcmTransaction.class, conditions); // there will be only one active transaction out record for an inventory item number
    }
    
    public List<TcmTransaction> getTcmOutTransactionListByInventoryNumber(String inventoryItemNumber, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "statusType", "OUT"));
        return queryList(TcmTransaction.class, conditions);
    }

    public TcmTransaction getHighestSnTcmTransactionRecord(String inventoryItemNumber, String workOrder, String partNumber, List<String> buList, String statusType, Long transactionSn) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        if(!StringHelper.isNullorEmpty(workOrder)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "workOrder", null));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        if(!StringHelper.isNullorEmpty(statusType)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "statusType", statusType));
        }
        if(transactionSn != null && transactionSn != 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "transactionSn", transactionSn));
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "transactionSn"));
        List<TcmTransaction> responseList = queryList(TcmTransaction.class, conditions, orderConditions);
        return responseList != null && !responseList.isEmpty() ? responseList.get(0) : null;
    }
    
    public TcmTransaction getTcmTransactionRecordByTransactionSn(Long transactionSn, List<String> buList) {
        return getTcmTransactionRecordByTransactionSn(null, transactionSn, buList);
    }

    public TcmTransaction getTcmTransactionRecordByTransactionSn(Session session, Long transactionSn, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "transactionSn", transactionSn));
        List<TcmTransaction> transactionList =  session == null ?
                queryList(TcmTransaction.class, conditions) :
                queryList(TcmTransaction.class, conditions, session);
        if (transactionList.isEmpty()) {
            return null;
        }
        return transactionList.stream()
                .filter(x -> x.getBusinessUnit().equals(buList.get(0)))
                .findFirst().orElse(transactionList.get(0));
    }

    public void saveOrUpdateTcmTransactionRecord(TcmTransaction transactionRecord, boolean isRecordNew) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            if (isRecordNew) {
                session.save(transactionRecord);
            } else {
                session.update(transactionRecord);
            }
            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }
    
    public List<TCMInventoryRecordDTO> getInventoryItemNumberRecords(String inventoryItemNumber, List<String> buList, List<String> withParentBuList) {
        List<TCMInventoryRecordDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT TCM_INVENTORY.INVENTORY_ITEM_NUMBER, ");
        sql.append("        TCM_INVENTORY.INVENTORY_STATUS, ");
        sql.append("        TCM_INVENTORY.PART_NUMBER, ");
        sql.append("        G_ITEM_MASTER.PART_DESC, ");
        sql.append("        TCM_INVENTORY.LOT_CODE, ");
        sql.append("        TCM_INVENTORY.CONTAINER, ");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append("        TCM_INVENTORY.REMAINING_ROOM_MINUTES, ");
        sql.append("        TCM_INVENTORY.PRE_RELEASE_NUMBER, ");
        sql.append("        TCM_INVENTORY.BUSINESS_UNIT, ");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_WARNING_DAYS, ");
        sql.append("        TCM_INVENTORY.REVISED_BY, ");
        sql.append("        TCM_INVENTORY.DATE_REVISED, ");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE ");
        sql.append(" FROM   TCM_INVENTORY ");
        sql.append("        LEFT JOIN RI_PO_LINE_ITEM ");
        sql.append("               ON ( RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER ");
        sql.append("                    AND RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE ");
        sql.append("                    AND RI_PO_LINE_ITEM.RELEASE_NUM = TCM_INVENTORY.PO_RELEASE_NUM ");
        sql.append("                    AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN (:withParentBuList) ) ");
        sql.append("        LEFT JOIN G_ITEM_MASTER ");
        sql.append("               ON ( G_ITEM_MASTER.PART_NUMBER = TCM_INVENTORY.PART_NUMBER ");
        sql.append("                    AND G_ITEM_MASTER.BUSINESS_UNIT IN (:withParentBuList) ) ");
        sql.append("        LEFT JOIN G_ITEM_MASTER_EXT ");
        sql.append("               ON ( G_ITEM_MASTER_EXT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
        sql.append("                    AND G_ITEM_MASTER_EXT.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT ) ");
        sql.append(" WHERE  TCM_INVENTORY.INVENTORY_ITEM_NUMBER = :inventoryItemNumber ");
        sql.append("        AND TCM_INVENTORY.BUSINESS_UNIT IN (:buList) ");
        sql.append("        AND TCM_INVENTORY.R_STATUS = 'A' ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("inventoryItemNumber", inventoryItemNumber);
        query.setParameterList("buList", buList);
        query.setParameterList("withParentBuList", withParentBuList);
        List<Object[]> records = query.list();
        for(Object[] record: records) {
            response.add(new TCMInventoryRecordDTO(record));
        }
        return response;
    }

    public InvAndInStatusResponseDTO getInvAndInInventoryStatuses(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<String> statusTypeList = new ArrayList<>();
        statusTypeList.add("IN");
        statusTypeList.add("INV");
        conditions.add(new QueryCondition(ConditionType.IN, "status", statusTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<TCMInventoryStatus> list = queryList(TCMInventoryStatus.class, conditions);
        List<String> statusList = new ArrayList<>();
        String defaultStatus = null;
        for (TCMInventoryStatus statusObj : list) {
            statusList.add(statusObj.getTitle());
            if("T".equals(statusObj.getDefaultForNew())){
                defaultStatus = statusObj.getTitle();
            }
        }
        InvAndInStatusResponseDTO dto = new InvAndInStatusResponseDTO();
        dto.setStatuses(statusList);
        dto.setDefaultStatus(defaultStatus);
        return dto;
    }
    
    public TcmBondingMaterialLabelDTO getBondingMaterialInformation(String transactionSn, List<String> buList, List<String> withParentBuList, String defaultSiteCode) throws SQLException {

        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT  ");
        sql.append(" 	TCM_INVENTORY.INVENTORY_ITEM_NUMBER, ");
        sql.append(" 	TCM_INVENTORY.PART_NUMBER, ");
        sql.append(" 	G_ITEM_MASTER.PART_DESC, ");
        sql.append(" 	G_ITEM_MASTER_EXT.MINIMUM_WARMUP_MINUTES, ");
        sql.append(" 	RI_PO_LINE_ITEM.SUPPLIER, ");
        sql.append(" 	RI_PO_LINE_ITEM.SITE_CODE, ");
        sql.append(" 	TCM_TRANSACTION.LOT_CODE, ");
        sql.append(" 	TCM_TRANSACTION.CONTAINER, ");
        sql.append(" 	TCM_INVENTORY.RECEIVER_DISPOSITION, ");
        sql.append(" 	TCM_INVENTORY.DATE_RECEIVER_COMPLETED, ");
        sql.append(" 	TCM_INVENTORY.INSPECTED_BY, ");
        sql.append(" 	TCM_INVENTORY.DATE_OF_INVENTORY, ");
        sql.append(" 	TCM_TRANSACTION.IN_DATE, ");
        sql.append(" 	TCM_TRANSACTION.OUT_DATE, ");
        sql.append(" 	TCM_TRANSACTION.CERTIFICATE_NUMBER, ");
        sql.append(" 	TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append(" 	TCM_TRANSACTION.ROOM_TEMP_EXPIRATION, ");
        sql.append(" 	TCM_INVENTORY.PRE_RELEASE_NUMBER, ");
        sql.append("    TCM_TRANSACTION.REMAINING_ROOM_MINUTES, ");
        sql.append(" 	TCM_TRANSACTION.WORK_ORDER, ");
        sql.append("    TCM_INVENTORY.PO_NUMBER, ");
        sql.append("    TCM_INVENTORY.PO_LINE, ");
        sql.append("    TCM_INVENTORY.RECEIVER_NUMBER, ");
        sql.append("    TCM_INVENTORY.MANUFACTURE_DATE, ");
        sql.append("    RI_RECORD.DATE_REC, ");
        sql.append("    G_ITEM_MASTER_EXT.ROOM_LIFE_MINUTES, ");
        sql.append("    G_ITEM_MASTER_EXT.MAT_HANDLING_LIFE_MINUTES, ");
        sql.append("    TCM_TRANSACTION.LOCATION_CODE, ");
        sql.append("    TCM_TRANSACTION.TRANSACTION_SN, ");
        sql.append("    TCM_INVENTORY.COMMENT_MTSN, ");
        sql.append("    TCM_INVENTORY.REQUALIFICATION_LIMIT, ");
        sql.append("    TCM_INVENTORY.REQUALIFICATION_PERFORMED, ");
        sql.append("    TCM_TRANSACTION.INVENTORY_STATUS, ");
        sql.append("    TCM_TRANSACTION.ALLOCATION_STATUS, ");
        sql.append("    TCM_INV_STAT.DESCRIPTION as InvStatDesc, ");
        sql.append("    TCM_ALLOC_STAT.DESCRIPTION as AllocStatDesc, ");
        sql.append(" 	TCM_TRANSACTION.REMAINING_CONTAINER_QTY, ");
        sql.append(" 	TCM_TRANSACTION.HANDLING_LIFE_MINUTES, ");
        sql.append(" 	TCM_TRANSACTION.HANDLING_LIFE_EXPIRATION_DATE, ");
        sql.append(" 	TCM_TRANSACTION.REMAINING_HANDLING_LIFE_MINUTES,  ");
        sql.append(" 	TCM_INVENTORY.STORAGE_LIFE_EXPIRATION_DATE, ");
        sql.append(" 	TCM_INVENTORY.SHELF_LIFE_CALC_DATE_TYPE ");
        sql.append(" FROM TCM_TRANSACTION  ");
        sql.append(" JOIN TCM_INVENTORY ON  ");
        sql.append(" 	TCM_TRANSACTION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER ");
        sql.append(" 	AND TCM_TRANSACTION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT ");
        sql.append(" LEFT JOIN RI_PO_LINE_ITEM ON ( ");
        sql.append(" 	RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER ");
        sql.append(" 	AND RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE ");
        sql.append(" 	AND RI_PO_LINE_ITEM.RELEASE_NUM = TCM_INVENTORY.PO_RELEASE_NUM ");
        sql.append(" 	AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :withParentBuList ) ");
        sql.append(" ) ");
        sql.append(" LEFT JOIN G_ITEM_MASTER ON ( G_ITEM_MASTER.PART_NUMBER = TCM_INVENTORY.PART_NUMBER ");
        sql.append(" 	AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :withParentBuList ) ");
        sql.append(" ) ");
        sql.append(" LEFT JOIN G_ITEM_MASTER_EXT ON ( ");
        sql.append(" 	TCM_INVENTORY.PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER ");
        sql.append(" 	AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN ( :withParentBuList ) ");
        sql.append(" ) ");
        sql.append(" LEFT JOIN RI_RECORD ON ( ");
        sql.append(" 	TCM_INVENTORY.RECEIVER_NUMBER = RI_RECORD.RECEIVER_NUM ");
        sql.append(" 	AND RI_RECORD.BUSINESS_UNIT IN ( :withParentBuList ) ");
        sql.append(" ) ");


        sql.append(" LEFT JOIN TCM_INV_STAT ON ( ");
        sql.append(" 	TCM_TRANSACTION.INVENTORY_STATUS = TCM_INV_STAT.INVENTORY_STATUS ");
        sql.append(" 	AND TCM_INV_STAT.BUSINESS_UNIT IN ( :withParentBuList ) ");
        sql.append(" ) ");

        sql.append(" LEFT JOIN TCM_ALLOC_STAT ON ( ");
        sql.append(" 	TCM_TRANSACTION.ALLOCATION_STATUS = TCM_ALLOC_STAT.ALLOCATION_STATUS ");
        sql.append(" 	AND TCM_ALLOC_STAT.BUSINESS_UNIT IN ( :withParentBuList ) ");
        sql.append(" ) ");



        sql.append(" WHERE TCM_TRANSACTION.TRANSACTION_SN = :transactionSn ");
        sql.append(" AND TCM_TRANSACTION.PART_NUMBER = TCM_INVENTORY.PART_NUMBER ");
        sql.append(" AND TCM_INVENTORY.BUSINESS_UNIT IN ( :buList ) ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("transactionSn", transactionSn);
        query.setParameterList("buList", buList);
        query.setParameterList("withParentBuList", withParentBuList);
        List<Object[]> records = query.list();
        TcmBondingMaterialLabelDTO response = null;
        if(records != null && !records.isEmpty()) {
            response = new TcmBondingMaterialLabelDTO(records.get(0));
            response.setCurrentDate(dateUtils.getCurrentUTCDate());
            response.setExpirationTime(response.getRoomTemperatureExpirationDate());
            String concatenatedSupplierSiteCode = response.getSupplier();
            if(!StringHelper.isNullorEmpty(response.getSiteCode()) && !(defaultSiteCode.equals(response.getSiteCode()))) {
                concatenatedSupplierSiteCode = concatenatedSupplierSiteCode.concat(" - ".concat(response.getSiteCode()));
            }
            response.setConcatenatedSupplierSiteCode(concatenatedSupplierSiteCode);
        }
        return response;
    }
   public String  getPartNum(Long po_line, String po_number, Long po_release_num, String businessUnit) {
         StringBuilder sql = new StringBuilder();
        sql.append(" SELECT PART_NUMBER FROM ");
        sql.append("    RI_PO_LINE_ITEM WHERE ");
        sql.append(" 	PO_NUMBER= :po_number AND ");
        sql.append(" 	PO_LINE= :po_line AND ");
        sql.append(" 	RELEASE_NUM= :po_release_num ");
        sql.append("    AND BUSINESS_UNIT = :businessUnit");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("po_number", po_number);
        query.setParameter("po_line", po_line);
        query.setParameter("po_release_num", po_release_num);
        query.setParameter("businessUnit", businessUnit);
        List<String> records = query.list();
        
        return (records.size() > 0) ? records.get(0) : null;
   }

   public List<String> getExcludedLocationCodeList(String businessUnit, long revision) {
       List<QueryCondition> conditions = new ArrayList<>();
       conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "tcmExcludedLocationCodeId"));
       conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision, "tcmExcludedLocationCodeId"));
       List<TcmExcludedLocationCode> resultList = queryList(TcmExcludedLocationCode.class, conditions);
       List<String> locateCodeList = null;
       if(resultList != null) {
           locateCodeList = resultList.stream().map(item -> item.getLocateCode()).collect(Collectors.toList());
       }
       return locateCodeList;
   }

    //Returns host inventory rows from both G_LOT_TRANSACTIONS and G_SN_TRANSACTIONS as a single list.
   public List<GLotTransactions> getGLotTransactionsList(QueryOptionsDTO qOptions, String businessUnit) {
           List<GLotTransactions> queryList  = new ArrayList<>();
           Session session = sessionFactory.getCurrentSession();

           StringBuilder sql = new StringBuilder(2048);

           sql.append("SELECT G_LOT_TRANSACTIONS.PK, \n");
           sql.append("G_LOT_TRANSACTIONS.HOST_ORGANIZATION, \n");
           sql.append("G_LOT_TRANSACTIONS.BUSINESS_UNIT, \n");
           sql.append("G_LOT_TRANSACTIONS.WAREHOUSE, \n");
           sql.append("G_LOT_TRANSACTIONS.PART_NUMBER, \n");
           sql.append("G_LOT_TRANSACTIONS.PART_DESC, \n");
           sql.append("G_LOT_TRANSACTIONS.UNIT_OF_MEASURE, \n");
           sql.append("G_LOT_TRANSACTIONS.PART_REVISION, \n");
           sql.append("G_LOT_TRANSACTIONS.LOCATOR_ID, \n");
           sql.append("G_LOT_TRANSACTIONS.LOCATION_DESCRIPTION, \n");
           sql.append("G_LOT_TRANSACTIONS.\"ROW\", \n");
           sql.append("G_LOT_TRANSACTIONS.RACK, \n");
           sql.append("G_LOT_TRANSACTIONS.PROJECT_ID, \n");
           sql.append("G_LOT_TRANSACTIONS.LOCATOR, \n");
           sql.append("G_LOT_TRANSACTIONS.LOT_NUMBER, \n");
           sql.append("G_LOT_TRANSACTIONS.SERIALNUM, \n");
           sql.append("G_LOT_TRANSACTIONS.EXPIRATION_DATE, \n");
           sql.append("G_LOT_TRANSACTIONS.PLANNING_GROUP, \n");
           sql.append("G_LOT_TRANSACTIONS.TRANSACTION_QUANTITY, \n");
           sql.append("G_LOT_TRANSACTIONS.HOST_LAST_IMPORT_DATE, \n");
           sql.append("G_LOT_TRANSACTIONS.INV_ABREV, \n");
           sql.append("G_LOT_TRANSACTIONS.RAW_INV, \n");
           sql.append("G_LOT_TRANSACTIONS.SUB_INV, \n");
           sql.append("G_LOT_TRANSACTIONS.COM_STOCK_INV, \n");
           sql.append("G_LOT_TRANSACTIONS.COMMON_STOCK_FL, \n");
           sql.append("G_LOT_TRANSACTIONS.SOURCE_TYPE \n");
           sql.append("FROM ( \n");
           sql.append("    SELECT G_LOT_TRANSACTIONS_PK AS PK, HOST_ORGANIZATION, BUSINESS_UNIT, WAREHOUSE, \n");
           sql.append("           PART_NUMBER, PART_DESC, UNIT_OF_MEASURE, PART_REVISION, LOCATOR_ID, \n");
           sql.append("           LOCATION_DESCRIPTION, \"ROW\", RACK, PROJECT_ID, LOCATOR, \n");
           sql.append("           LOT_NUMBER, CAST(NULL AS VARCHAR(40)) AS SERIALNUM, \n");
           sql.append("           EXPIRATION_DATE, PLANNING_GROUP, TRANSACTION_QUANTITY, HOST_LAST_IMPORT_DATE, \n");
           sql.append("           INV_ABREV, RAW_INV, SUB_INV, COM_STOCK_INV, COMMON_STOCK_FL, \n");
           sql.append("           'LOT' AS SOURCE_TYPE \n");
           sql.append("    FROM G_LOT_TRANSACTIONS \n");
           sql.append("    UNION ALL \n");
           sql.append("    SELECT G_SN_TRANSACTIONS_PK AS PK, HOST_ORGANIZATION, BUSINESS_UNIT, WAREHOUSE, \n");
           sql.append("           PART_NUMBER, PART_DESC, UNIT_OF_MEASURE, PART_REVISION, LOCATOR_ID, \n");
           sql.append("           LOCATION_DESCRIPTION, \"ROW\", RACK, PROJECT_ID, LOCATOR, \n");
           sql.append("           LOT_NUMBER, SERIALNUM, \n");
           sql.append("           CAST(NULL AS DATE) AS EXPIRATION_DATE, PLANNING_GROUP, TRANSACTION_QUANTITY, \n");
           sql.append("           HOST_LAST_IMPORT_DATE, INV_ABREV, RAW_INV, SUB_INV, COM_STOCK_INV, COMMON_STOCK_FL, \n");
           sql.append("           'SN' AS SOURCE_TYPE \n");
           sql.append("    FROM G_SN_TRANSACTIONS \n");
           sql.append(") G_LOT_TRANSACTIONS \n");
           sql.append("WHERE G_LOT_TRANSACTIONS.BUSINESS_UNIT = :busUnit  \n");

           for ( String crit : qOptions.getCriteria() ) {
               sql.append(crit);
               sql.append("\n");
           }

          NativeQuery query = session.createNativeQuery(sql.toString());
          query.setParameter("busUnit", businessUnit);

          Map<String, List> vars = qOptions.getLists();

          for ( String key : vars.keySet() ) {
           query.setParameterList(key, vars.get(key));
          }

          Map<String, Date> dates = qOptions.getDates();
          for ( String key : dates.keySet() ) {
           query.setParameter(key, dates.get(key));
          }

          List<Object[]> gLotTransList = query.list();

          for(Object item[] : gLotTransList) {
            GLotTransactions gLotTransaction = new GLotTransactions();
            gLotTransaction.setgLotTransactionsPk(((BigDecimal) item[0]).longValue());
            gLotTransaction.setHostOrganization((String) item[1]);
            gLotTransaction.setBusinessUnit((String) item[2]);
            gLotTransaction.setWarehouse((String) item[3]);
            gLotTransaction.setPartNumber((String) item[4]);
            gLotTransaction.setPartDesc((String) item[5]);
            gLotTransaction.setUnitOfMeasure((String) item[6]);
            gLotTransaction.setPartRevision((String) item[7]);
            gLotTransaction.setLocatorId((String) item[8]);
            gLotTransaction.setLocationDescription((String) item[9]);
            gLotTransaction.setRow((String) item[10]);
            gLotTransaction.setRack((String) item[11]);
            gLotTransaction.setProjectId((item[12] != null ? ((BigDecimal) item[12]).longValue() : null));
            gLotTransaction.setLocator((String) item[13]);
            gLotTransaction.setLotNumber((String) item[14]);
            gLotTransaction.setSerialnum((String) item[15]);
            gLotTransaction.setExpirationDate((Date) item[16]);
            gLotTransaction.setPlanningGroup((String) item[17]);
            gLotTransaction.setTransactionQuantity((BigDecimal) item[18]);
            gLotTransaction.setHostLastImportDate((Date) item[19]);
            gLotTransaction.setInvAbbr((String) item[20]);
            gLotTransaction.setRawInv((String) item[21]);
            gLotTransaction.setSubInv((String) item[22]);
            gLotTransaction.setComStockInv((String) item[23]);
            gLotTransaction.setCommonStockFl((String) item[24]);
            gLotTransaction.setSourceType((String) item[25]);

            queryList.add(gLotTransaction);
       }

       return queryList;
   }

    public Boolean saveOrUpdateInvMastAuditAndTransaction(List<? extends Object> objects, TcmInventory inventoryRecord, Session session) {
        boolean isNew = inventoryRecord.getTcmInventoryPk() == 0;
        tcmInventoryDAO.saveOrUpdateInventory(session, inventoryRecord, isNew);
        for (Object object: objects) {
            session.saveOrUpdate(object);
        }
        return true;
    }

    public Boolean saveOrUpdateInvMastAuditAndTransaction(List<? extends Object> objects, TcmInventory tcmInventoryRecord) {
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);

            boolean isNew = tcmInventoryRecord.getTcmInventoryPk() == 0;
            tcmInventoryDAO.saveOrUpdateInventory(session, tcmInventoryRecord, isNew);
            for (Object object: objects) {
                session.saveOrUpdate(object);
            }
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public InvStateAllocStatInfoDTO getStatusDescOfInvStatAndAllocStat(String inventoryItemNumber, String partNumber, String businessUnit){

        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT  ");
        sql.append("    TCM_INVENTORY.INVENTORY_STATUS, ");
        sql.append("    TCM_TRANSACTION.ALLOCATION_STATUS, ");
        sql.append("    TCM_INV_STAT.DESCRIPTION as InvStatDesc, ");
        sql.append("    TCM_ALLOC_STAT.DESCRIPTION as AllocStatDesc ");
        sql.append(" FROM TCM_INVENTORY  ");

        sql.append(" LEFT JOIN TCM_TRANSACTION ON ( ");
        sql.append(" 	TCM_TRANSACTION.TRANSACTION_SN = TCM_INVENTORY.TRANSACTION_SN");
        sql.append(" 	AND TCM_TRANSACTION.BUSINESS_UNIT =  :businessUnit ");
        sql.append(" ) ");

        sql.append(" LEFT JOIN TCM_INV_STAT ON ( ");
        sql.append(" 	TCM_INVENTORY.INVENTORY_STATUS = TCM_INV_STAT.INVENTORY_STATUS ");
        sql.append(" 	AND TCM_INV_STAT.BUSINESS_UNIT = :businessUnit ");
        sql.append(" ) ");

        sql.append(" LEFT JOIN TCM_ALLOC_STAT ON ( ");
        sql.append(" 	TCM_TRANSACTION.ALLOCATION_STATUS = TCM_ALLOC_STAT.ALLOCATION_STATUS ");
        sql.append(" 	AND TCM_ALLOC_STAT.BUSINESS_UNIT = :businessUnit ");
        sql.append(" ) ");

        sql.append(" WHERE TCM_INVENTORY.INVENTORY_ITEM_NUMBER = :inventoryItemNumber ");
        sql.append(" AND TCM_INVENTORY.PART_NUMBER = :partNumber ");
        sql.append(" AND TCM_INVENTORY.BUSINESS_UNIT = :businessUnit  ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("inventoryItemNumber", inventoryItemNumber);
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> records = query.list();
        //Object record = records.get(0);
        InvStateAllocStatInfoDTO response = new InvStateAllocStatInfoDTO();
        for(Object item[] : records) {
            response.setInventoryStatus((String)item[0]);
            response.setAllocationStatus(((String)item[1]));
            response.setInvStatDescription((String)item[2]);
            response.setAllocStatDescription((String) item[3]);
        }
        return response;

    }

    public List<ImSetup> getLatestImSetupList(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT A.* " );
        sb.append( " FROM TCM_SETUP A" );
        sb.append( " WHERE A.REVISION = " );
        sb.append( " (SELECT MAX(B.REVISION) " );
        sb.append( "  FROM TCM_SETUP B" );
        sb.append( "  WHERE (A.BUSINESS_UNIT = B.BUSINESS_UNIT)) " );
        sb.append( " and A.BUSINESS_UNIT in ( :buList )" );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( ImSetup.class );
        query.setParameterList( "buList", businessUnitList );

        List<ImSetup> imSetupList = query.list();
        return imSetupList;
    }
}
