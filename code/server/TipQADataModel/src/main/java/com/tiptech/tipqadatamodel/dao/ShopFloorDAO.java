// LINT_TAG 98BCAD5485BF08F941C4F1C14EE47878067A8F38F74B4919494B6FDBC55E8221
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ActionItem;
import com.tiptech.tipqadatamodel.domain.DataSegmentSupOverride;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.enums.SfeTraceableItemRecodColumns;
import com.tiptech.tipqadatamodel.enums.SfeWorkOrderRecordColumns;
import com.tiptech.tipqadatamodel.enums.SfeWorkOrderRouteColumns;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GSkillLevelOverride;
import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import com.tiptech.tipqadatamodel.domain.ImMaterialAllocation;
import com.tiptech.tipqadatamodel.domain.OpTimeLapseBatchRel;
import com.tiptech.tipqadatamodel.domain.SFEToolUsage;
import com.tiptech.tipqadatamodel.domain.SfeBatchRecords;
import com.tiptech.tipqadatamodel.domain.SfeBatchRecordsHist;
import com.tiptech.tipqadatamodel.domain.SfeBatchToSerialNums;
import com.tiptech.tipqadatamodel.domain.SfeWitnessTrans;
import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;
import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroupsHist;
import com.tiptech.tipqadatamodel.domain.SnAssetCustomData;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.domain.SnCustomDataSummary;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructionsExt;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransCurrAudit;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.domain.SnTransSpecInstRel;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.domain.ZNextId;

import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import com.tiptech.tipqadatamodel.util.RowReader;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.function.BinaryOperator;
import java.util.function.Consumer;
import java.util.function.UnaryOperator;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Paul
 */
@Repository( value = "ShopFloorDAO" )
@Transactional
public class ShopFloorDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger( ShopFloorDAO.class );

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private WorkOrderDAO workOrderDao;

    @Autowired
    private WorkOrderOperationStepsDAO workOrderOperationStepsDao;

    @Autowired
    private GSerialAssignDAO gSerialAssignDao;

    @Autowired
    private InspectionDAO inspectionDao;

    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @Autowired
    PaginationUtilDAO paginationUtilDAO;

    public List<SFEWorkOrderDTO> getPaginatedSfeWorkOrders(QueryRequestDTO req, QueryOptionsDTO qOptions,
                                                           List<String> businessUnitList, String loginId, String customer) {
        // Build the data CTE first — it mutates qOptions criteria (G_WORK_ORDER_OPERATION_STEPS
        // rewriting and WO_OFFSET/WO_PRIORITY casts). The lean count CTE consumes the
        // already-rewritten criteria.
        CteQueryResponseDTO baseCte = buildPaginatedSfeWorkOrderCte(
                req, qOptions, customer, loginId, businessUnitList.get(0));

        // The lean count CTE drops the OpenNcCounts join, so it can't honor the offline NC
        // filter (which appends "AND onc.OPEN_COUNT > 0" inside the CTE body, beyond the
        // substring scan's reach). Fall back to using baseCte for the count in that case.
        boolean offlineNcFilterActive = qOptions != null
                && qOptions.getOfflineNonDbFilter() != null
                && qOptions.getOfflineNonDbFilter().get("OFFLINE_NC_COUNT_FILTER") != null;
        CteQueryResponseDTO countCte = offlineNcFilterActive
                ? null
                : buildPaginatedSfeWorkOrderCountCte(req, qOptions, customer, loginId, businessUnitList.get(0));

        PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .loadOptions(req.getLoadOptions())
                .exportingData(req.getExportingData())
                .baseCte(baseCte)
                .splitCountQuery(true)
                .countBaseCte(countCte)
                .countBaseCteUnsafeFor(java.util.Arrays.asList(
                        "SN_TRANS_CURR.", "SN_TRANS_HIST.", "sc.WO_SERIAL_COUNT", "onc.OPEN_COUNT"))
                // Deferred join (late row lookup): page the work-order PKs off the lean count CTE,
                // then join SerialCounts/SNTransCurr/SNTransHist/OpenNcCounts for only that page.
                // Only fires for the PK-ordered case (non-inspection default sort); otherwise the
                // regular split data query is used (see PaginationUtilDAO.isDeferredJoinEligible).
                .deferredJoin(true)
                .deferredJoinPkColumn("G_WORK_ORDERS.G_WORK_ORDERS_PK")
                .deferredJoinKeyColumn("G_WORK_ORDERS_PK")
                .defaultOrderByColumn(req.getIsInspectionQuery() ? "DATE_ADDED" : "G_WORK_ORDERS_PK")
                .orderAscendingByDefault(req.getIsInspectionQuery())
                .columnMapping(SfeWorkOrderRecordColumns.toMap())
                .filterClauseModifier(getSfeWoFilterClauseModifier())
                .exportRestrictionConfig("G_WORK_ORDERS", "PART_NUMBER", false)
                .queryParametersSetter(getSfePaginationQueryParametersSetter(
                        businessUnitList, customer, loginId, req))
                .build();

        List<Object[]> qlist = paginationUtilDAO.executePaginationQuery(params);

        return mapWorkOrderRowsToDtos(qlist, req.getIsInspectionQuery());
    }

    /**
     * Builds the base CTE for work order pagination query (unified method for both regular and dashboard queries).
     * This creates the work order list CTE without export restrictions.
     *
     * @param req Request data
     * @param qOptions Query options
     * @param customer Customer filter
     * @param loginId User login ID
     * @param businessUnit User business unit
     * @return CteQueryResponseDTO containing the CTE name and query string
     */
    public CteQueryResponseDTO buildPaginatedSfeWorkOrderCte(
            QueryRequestDTO req,
            QueryOptionsDTO qOptions,
            String customer,
            String loginId,
            String businessUnit) {
        return buildPaginatedSfeWorkOrderCte(req, qOptions, customer, loginId, businessUnit, false);
    }

    /**
     * Lean variant of {@link #buildPaginatedSfeWorkOrderCte} for the count half of a split
     * pagination query. Omits the aggregation CTEs/joins that only contribute SELECT-list values
     * (SerialCounts, SNTransCurr, SNTransHist) so the optimizer doesn't need to evaluate them
     * for a COUNT(*). OpenNcCounts is retained because the offline NC filter and the
     * {@code openNcCount} column mapping can reference {@code onc.OPEN_COUNT} in the WHERE.
     *
     * <p>The caller is responsible for falling back to {@link #buildPaginatedSfeWorkOrderCte} —
     * via {@code PaginationQueryParams.countBaseCteUnsafeFor} — when the assembled filter or
     * saved-query joins reference {@code SN_TRANS_CURR.}, {@code SN_TRANS_HIST.}, or
     * {@code sc.WO_SERIAL_COUNT}, since those would be unresolved against this CTE.
     */
    public CteQueryResponseDTO buildPaginatedSfeWorkOrderCountCte(
            QueryRequestDTO req,
            QueryOptionsDTO qOptions,
            String customer,
            String loginId,
            String businessUnit) {
        return buildPaginatedSfeWorkOrderCte(req, qOptions, customer, loginId, businessUnit, true);
    }

    private CteQueryResponseDTO buildPaginatedSfeWorkOrderCte(
            QueryRequestDTO req,
            QueryOptionsDTO qOptions,
            String customer,
            String loginId,
            String businessUnit,
            boolean forCountQuery) {
        String baseCteName = forCountQuery ? "baseSfeWoListCountCte" : "baseSfeWoListCte";
        StringBuilder sb = new StringBuilder(4092);
        // Aggregation CTEs (OpenNcCounts, SerialCounts, SNTransCurr, SNTransHist) only feed
        // SELECT-list columns or the offline NC filter; they're dropped from the count CTE.
        // The caller falls back to baseCte when those columns are filtered on.
        // Bug 2676970: the four work-order aggregations (SerialCounts, OpenNcCounts, SNTransCurr,
        // SNTransHist) are no longer pre-built as whole-table GROUP BY / ROW_NUMBER CTEs here. They are
        // attached to the base query as correlated OUTER APPLY inline views (see
        // appendSfeWorkOrderAggregationApply) so the aggregation work scales to the driving work-order
        // rows (a page, or the matching set) instead of the entire table. The lean count CTE
        // (forCountQuery) never carried these aggregations.

        // Detect if the saved query includes a GROUP_NUMBER filter requiring SFE_WORK_ORDER_GROUPS.
        // Pre-aggregate to WO level to avoid row duplication in baseSfeWoListCte.
        boolean hasGroupNumberFilter = qOptions != null && qOptions.getJoins() != null &&
            qOptions.getJoins().stream().anyMatch(j -> j.contains("SFE_WORK_ORDER_GROUPS"));
        if (hasGroupNumberFilter) {
            String woGroupInfo = buildWoGroupInfoCte();
            // buildWoGroupInfoCte() prepends a comma; strip it when WoGroupInfo is the first CTE
            // in the chain (happens in lean count-CTE mode with no preceding aggregation CTEs).
            if (sb.length() == 0 && woGroupInfo.startsWith(",")) {
                sb.append(woGroupInfo, 1, woGroupInfo.length());
            } else {
                sb.append(woGroupInfo);
            }
        }

        if (sb.length() > 0) {
            sb.append(",");
        }
        sb.append(baseCteName).append(" AS (\n");

        // Add the SELECT statement
        sb.append("SELECT \n");
        if (forCountQuery) {
            // Count query only needs row cardinality. PART_NUMBER is required by the
            // export-restriction wrapper (LEFT JOIN ItemMasterInfo IMI ON baseRecord.PART_NUMBER
            // = IMI.PART_NUMBER); without it the count query fails with "Invalid column name
            // 'PART_NUMBER'" on SQL Server. dynamicKey is kept as the row-cardinality column.
            sb.append("G_WORK_ORDERS.PART_NUMBER, \n");
            sb.append("G_WORK_ORDERS.G_WORK_ORDERS_PK AS dynamicKey \n");
        } else {
            sb.append(getCommonWorkOrderSelection(req.getIsInspectionQuery()));
            sb.append(", \n");
            sb.append("G_WORK_ORDERS.WORK_ORDER, \n");
            sb.append("G_WORK_ORDERS.ORDER_QTY, \n");
            sb.append("G_WORK_ORDERS.AUDIT_TRAIL_REVISION, \n");
            sb.append("G_WORK_ORDERS.HOST_ORGANIZATION, \n");
            sb.append("G_WORK_ORDERS.BUSINESS_UNIT, \n");
            sb.append("G_WORK_ORDERS.PLAN_NUMBER, \n");
            sb.append("G_WORK_ORDERS.PLAN_REVISION, \n");
            sb.append("G_WORK_ORDERS.PLAN_APPROVAL_STATUS, \n");
            sb.append("G_WORK_ORDERS.CHANGE_EVENT_NUM, \n");
            sb.append("onc.OPEN_COUNT as OPEN_NC_COUNT,\n");
            sb.append("SN_TRANS_CURR.NEXT_WORK_CENTER, \n");
            sb.append("G_WORK_ORDERS.G_WORK_ORDERS_PK AS dynamicKey \n");
        }

        sb.append("FROM G_WORK_ORDERS \n");

        // includeAggregationJoins=false: the old SerialCounts / SN_TRANS_* LEFT JOINs are replaced by
        // the correlated OUTER APPLY block below (data path only). The count CTE never carried them.
        addSfeWorkOrderQueryJoins(sb, qOptions, req, hasGroupNumberFilter, false);
        if (!forCountQuery) {
            appendSfeWorkOrderAggregationApply(sb); // Bug 2676970: per-page correlated aggregation
        }

        // Rewrite any saved-query criteria that reference G_WORK_ORDER_OPERATION_STEPS columns
        // directly. Those joins are excluded above (row duplication risk), so the criteria must
        // use a correlated EXISTS instead. The numeric-text rewrite (WO_OFFSET/WO_PRIORITY) is
        // not idempotent, so skip both rewrites for the count-CTE pass — the data-CTE pass
        // mutates qOptions in place and runs first.
        if (!forCountQuery && qOptions != null && qOptions.getCriteria() != null) {
            List<String> rewrittenCriteria = new ArrayList<>();
            for (String crit : qOptions.getCriteria()) {
                if (crit.contains("G_WORK_ORDER_OPERATION_STEPS.")) {
                    rewrittenCriteria.add(rewriteGwoosToExists(crit));
                } else if (crit.contains("G_WORK_ORDERS.WO_OFFSET")
                        || crit.contains("G_WORK_ORDERS.WO_PRIORITY")
                        || crit.contains("G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY")) {
                    rewrittenCriteria.add(rewriteNumericColumnTextOp(crit));
                } else {
                    rewrittenCriteria.add(crit);
                }
            }
            qOptions.setCriteria(rewrittenCriteria);
        }

        addSfeWorkOrderQueryConditions(sb, qOptions, customer, loginId, businessUnit, req);

        return new CteQueryResponseDTO(sb.toString(), baseCteName);
    }

    StringBuilder getCommonWorkOrderSelection(boolean isInspectionQuery) {
        StringBuilder sb = new StringBuilder(4096);
        sb.append("G_WORK_ORDERS.G_WORK_ORDERS_PK, \n");
        sb.append("G_WORK_ORDERS.PART_NUMBER, \n");
        sb.append("G_WORK_ORDERS.PART_REVISION, \n");
        sb.append("G_WORK_ORDERS.WORK_ORDER_STATUS, \n");
        sb.append("SFE_PRIORITY.PRIORITY, \n");
        sb.append("G_WORK_ORDERS.SN_PATTERN, \n");
        sb.append("G_WORK_ORDERS.ADDDATE, \n");
        sb.append("G_WORK_ORDERS.JOBDATE, \n");
        sb.append("G_WORK_ORDERS.PROJECT, \n");
        sb.append("G_WORK_ORDERS.CONTRACT, \n");
        sb.append("G_WORK_ORDERS.SCH_COMPLETE_DATE, \n");
        sb.append("G_WORK_ORDERS.PLANNER, \n");
        sb.append("G_WORK_ORDERS.SUBJOB_NUM, \n");
        sb.append("G_WORK_ORDERS.CUSTOMER_ID, \n");
        sb.append("G_WORK_ORDERS.WO_OFFSET, \n");
        sb.append("G_WORK_ORDERS.PART_STD_COST, \n");
        sb.append("G_WORK_ORDERS.ACTUAL_COST, \n");
        sb.append("G_WORK_ORDERS.TOTAL_INCURRED_COST, \n");
        sb.append("G_WORK_ORDERS.WORK_ORDER_TYPE, \n");
        sb.append("G_WORK_ORDERS.ACCT_CLASS_CODE, \n");
        sb.append("G_WORK_ORDERS.CONFIG_EFF_DATE, \n");
        sb.append("G_WORK_ORDERS.BOM_CONFIG_ID, \n");
        sb.append("G_WORK_ORDERS.PRODUCT_GROUP, \n");
        sb.append("G_WORK_ORDERS.PRODUCT_SUBGROUP, \n");
        sb.append("G_WORK_ORDERS.FRACAS_IDENTIFIER, \n");
        sb.append("G_WORK_ORDERS.WORK_SUPERVISOR, \n");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED, \n");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED, \n");
        sb.append("G_WORK_ORDERS.TEMPLATE_ROUTE_NUMBER_USED, \n");
        sb.append("G_WORK_ORDERS.WORK_ORDER_TEMPLATE_USED, \n");
        sb.append("G_WORK_ORDERS.WO_ROUTING_TEMPLATE_REV, \n");
        sb.append("G_WORK_ORDERS.WHO_MODIFIED_ROUTING, \n");
        sb.append("G_WORK_ORDERS.DATE_MODIFIED_ROUTING, \n");
        sb.append("G_WORK_ORDERS.ROUTING_FROM_HOST, \n");
        sb.append("G_WORK_ORDERS.ROUTING_REVISION, \n");
        sb.append("G_WORK_ORDERS.REPAIR_NUMBER, \n");
        sb.append("G_WORK_ORDERS.ROUTE_TYPE, \n");
        sb.append("G_WORK_ORDERS.ROUTE_RELEASED, \n");
        sb.append("G_ITEM_MASTER.PART_IS_ON_HOLD, \n");
        sb.append("G_ITEM_MASTER.PART_DESC, \n");
        sb.append("G_WORK_ORDERS.WORK_ORDER_NOTE_MTSN, \n");
        sb.append( "G_WORK_ORDERS.R_STATUS AS WO_R_STATUS, \n" );
        sb.append("G_ITEM_MASTER.TRACE_BY_SERIAL_NUMBER, \n");
        sb.append("sc.WO_SERIAL_COUNT, \n");
        sb.append("G_WORK_ORDERS.WAREHOUSE, \n");
        sb.append("G_ITEM_MASTER.FACTORY_CODE, \n");
        sb.append("G_WORK_ORDERS.ATTACHMENT_GRP, \n");
        sb.append("G_ITEM_MASTER.PART_FAMILY, \n");
        sb.append("G_ITEM_MASTER.COMM_REF_NUM, \n");
        sb.append("G_ITEM_MASTER.PART_CRITICALITY_CODE, \n");
        sb.append("G_ITEM_MASTER.MSL_LEVEL, \n");
        sb.append("G_ITEM_MASTER.UNIT_OF_MEASURE, \n");
        sb.append("G_ITEM_MASTER_EXT.MANUFACTURING_PLAN_REQUIRED, \n");
        sb.append("G_WORK_ORDERS.PROJECT_ID, \n");
        sb.append("G_WORK_ORDERS.TASK_ID, \n");
        sb.append("G_WORK_ORDERS.PLANNING_GROUP, \n");
        sb.append("G_PROJECT_TASK.TASK_NAME, \n");
        sb.append("G_WORK_ORDERS.ALTERNATE, \n");
        sb.append("G_WORK_ORDERS.LOT_CODE, \n");
        sb.append("G_PROJECT.PRIORITY_RATING, \n");
        sb.append("SFE_WORK_ORDER_PRIORITY.PRIORITY_SEQUENCE ,\n");
        sb.append("G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY, \n");
        sb.append("G_WORK_ORDERS.HOLD_STEP_ORDER, \n");
        sb.append("G_WORK_ORDERS.HOLD_STEP_ORDER_SUB, \n");
        sb.append("G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_MTSN, \n");
        sb.append("G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_ATTACH_GRP, \n");
        sb.append("G_MANUFACTURING_PLAN.SHOP_FLOOR_HEADER_ENABLE, \n");
        sb.append("G_WORK_ORDERS.ROUTE_NUMBER, \n");
        sb.append("G_PROJECT.PROJECT_DESC, \n ");
        sb.append("SN_TRANS_HIST.NEXT_OPERATION, \n");
        sb.append("SN_TRANS_CURR.LAST_OPERATION, \n");
        sb.append("SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER, \n");
        sb.append("SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB, \n");
        sb.append("G_WORK_ORDERS.CHANGE_COMMENTS_MTSN, \n");
        sb.append("G_WORK_ORDERS.ATTACH_GRP_CHANGE_COMMENTS, \n");
        sb.append("SN_TRANS_CURR.STEP_ORDER AS LAST_STEP_ORDER, \n");
        sb.append("SN_TRANS_CURR.STEP_ORDER_SUB AS LAST_STEP_ORDER_SUB");
        if (isInspectionQuery) {
            sb.append( " ,\n gwocb.DATE_ADDED" );
        }
        return sb;
    }

    private void addSfeWorkOrderQueryJoins(
            StringBuilder sb,
            QueryOptionsDTO qOptions,
            QueryRequestDTO req,
            boolean hasGroupNumberFilter) {
        addSfeWorkOrderQueryJoins(sb, qOptions, req, hasGroupNumberFilter, true);
    }

    private void addSfeWorkOrderQueryJoins(
            StringBuilder sb,
            QueryOptionsDTO qOptions,
            QueryRequestDTO req,
            boolean hasGroupNumberFilter,
            boolean includeAggregationJoins) {
        sb.append("LEFT JOIN SFE_PRIORITY ON SFE_PRIORITY.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND SFE_PRIORITY.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
        sb.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = G_WORK_ORDERS.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n");
        sb.append("LEFT JOIN G_ITEM_MASTER_EXT ON G_ITEM_MASTER_EXT.PART_NUMBER = G_WORK_ORDERS.PART_NUMBER AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN (:buList) \n");
        sb.append("LEFT JOIN G_PROJECT_TASK ON G_PROJECT_TASK.PROJECT_ID = G_WORK_ORDERS.PROJECT_ID AND G_PROJECT_TASK.TASK_ID = G_WORK_ORDERS.TASK_ID AND G_PROJECT_TASK.BUSINESS_UNIT IN (:buList) \n");
        sb.append(" LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = G_WORK_ORDERS.PROJECT AND G_PROJECT.BUSINESS_UNIT IN (:buList) \n");
        sb.append(" LEFT JOIN SFE_WORK_ORDER_PRIORITY ON SFE_WORK_ORDER_PRIORITY.PRIORITY = SFE_PRIORITY.PRIORITY AND SFE_WORK_ORDER_PRIORITY.BUSINESS_UNIT IN (:buList) \n");
        sb.append("LEFT JOIN G_MANUFACTURING_PLAN ON G_MANUFACTURING_PLAN.PLAN_NUMBER = G_WORK_ORDERS.PLAN_NUMBER AND G_MANUFACTURING_PLAN.PLAN_REVISION = G_WORK_ORDERS.PLAN_REVISION AND G_MANUFACTURING_PLAN.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
        if (includeAggregationJoins) {
            sb.append(" LEFT JOIN SerialCounts sc ON sc.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND sc.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
            sb.append(addSerialTransactionQuery(true)); // Add serial transaction joins
        }

        if (req.getIsFromDashboard()) {
            // Add dashboard-specific joins
            if (req.getIsActionItemQuery()) {
                addSfeWorkOrderDashboardJoinsForActionItem(sb);
            } else if (req.getIsWitnessQuery()) {
                addSfeWorkOrderDashboardJoinsForWitness(sb);
            } else {
                addSfeWorkOrderDashboardJoinsForInspection(sb);
            }
        } else if (qOptions != null) {
            // Regular SFE list query: add qOptions joins.
            // Exclude joins for G_WORK_ORDER_OPERATION_STEPS (would cause row duplication at WO level)
            // UNLESS it uses the gwoplwc alias (last work center filter, which is safe).
            // Also exclude SFE_WORK_ORDER_GROUPS Q_JOIN entries — they reference alias WOS_A which
            // does not exist in this CTE context; GROUP_NUMBER is handled via WoGroupInfo below.
            for (String crit : qOptions.getJoins()) {
                if ((!crit.contains("G_WORK_ORDER_OPERATION_STEPS") || crit.contains("gwoplwc"))
                        && !crit.contains("SFE_WORK_ORDER_GROUPS")) {
                    sb.append(crit);
                    sb.append("\n");
                }
            }

            // If GROUP_NUMBER is being filtered, join the pre-aggregated WoGroupInfo CTE using the
            // same alias (SFE_WORK_ORDER_GROUPS) that the criteria string will reference.
            if (hasGroupNumberFilter) {
                sb.append("LEFT JOIN WoGroupInfo SFE_WORK_ORDER_GROUPS");
                sb.append(" ON SFE_WORK_ORDER_GROUPS.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER");
                sb.append(" AND SFE_WORK_ORDER_GROUPS.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
            }
        }

    }

    private String buildWoGroupInfoCte() {
        String lockString = getNolockString();
        StringBuilder sb = new StringBuilder();
        sb.append(",WoGroupInfo AS (\n");
        sb.append(" SELECT wos.WORK_ORDER, wos.BUSINESS_UNIT, MIN(swg.GROUP_NUMBER) AS GROUP_NUMBER\n");
        sb.append(" FROM SFE_WORK_ORDER_GROUPS swg ").append(lockString);
        sb.append(" INNER JOIN G_WORK_ORDER_OPERATION_STEPS wos ").append(lockString);
        sb.append("   ON wos.STEP_SN = swg.SNSN\n");
        // Bug 2676970: scope to the user's business units (this CTE was previously unscoped).
        sb.append(" WHERE wos.BUSINESS_UNIT IN ( :buList )\n");
        sb.append(" GROUP BY wos.WORK_ORDER, wos.BUSINESS_UNIT\n");
        sb.append(")\n");
        return sb.toString();
    }

    /**
     * Rewrites a saved-query criteria string that directly references G_WORK_ORDER_OPERATION_STEPS
     * into a correlated EXISTS subquery. The table is excluded from the WO-level base CTE joins
     * to prevent row duplication, so any filter against it must use EXISTS instead.
     * Uses ANSI-only syntax — works identically on SQL Server and Oracle.
     */
    private String rewriteGwoosToExists(String crit) {
        String trimmed = crit.trim();
        String relation;
        String condition;
        if (trimmed.toUpperCase().startsWith("AND ")) {
            relation = "AND ";
            condition = trimmed.substring(4).trim();
        } else if (trimmed.toUpperCase().startsWith("OR ")) {
            relation = "OR ";
            condition = trimmed.substring(3).trim();
        } else {
            relation = "";
            condition = trimmed;
        }
        condition = condition.replace("G_WORK_ORDER_OPERATION_STEPS.", "gwoos_f.");
        return relation + "EXISTS (SELECT 1 FROM G_WORK_ORDER_OPERATION_STEPS gwoos_f"
               + " WHERE gwoos_f.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER"
               + " AND gwoos_f.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT"
               + " AND " + condition + ")";
    }

    /**
     * Rewrites a legacy saved-query criteria string for a numeric WO column
     * (WO_OFFSET, WO_PRIORITY, HOST_WORK_ORDER_PRIORITY) ONLY when it was built with a
     * text-style operation — a LIKE pattern or an empty-string blank / not-blank comparison —
     * by an older 'text' Q_FIELD configuration. Those operations compare the column as text, so
     * the column is wrapped in CAST(... AS VARCHAR(50)) to avoid SQL Server's "Error converting
     * data type varchar to numeric" failure (and the equivalent Oracle mismatch).
     *
     * Numeric comparisons (=, <>, <, >, <=, >=) must NOT be cast. The right-hand side of those
     * is a numeric literal, so casting the column to VARCHAR would:
     *   1. on SQL Server, fail converting the scaled string (e.g. '1.0000') back to the numeric
     *      literal — a new SQL error; and
     *   2. break equality, because CAST(CAST(1 AS NUMERIC(10,4)) AS VARCHAR) yields '1.0000',
     *      which never equals the user-entered '1' (the original "Equals returns no rows" defect).
     * Leaving the column bare lets the database compare numerically and keeps the predicate
     * index-friendly. Now that these fields use the 'number' op group, current queries take this
     * bare path; the CAST remains only for backward compatibility with legacy text-op saved queries.
     */
    private String rewriteNumericColumnTextOp(String crit) {
        boolean isTextStyleOp = crit.toUpperCase().contains(" LIKE ")
                || crit.contains("= ''")
                || crit.contains("!= ''");
        if (!isTextStyleOp) {
            return crit;
        }
        return crit
                .replace("G_WORK_ORDERS.WO_OFFSET",                "CAST(G_WORK_ORDERS.WO_OFFSET AS VARCHAR(50))")
                .replace("G_WORK_ORDERS.WO_PRIORITY",              "CAST(G_WORK_ORDERS.WO_PRIORITY AS VARCHAR(50))")
                .replace("G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY", "CAST(G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY AS VARCHAR(50))");
    }

    private void addSfeWorkOrderQueryConditions(
            StringBuilder sb,
            QueryOptionsDTO qOptions,
            String customer,
            String loginId,
            String businessUnit,
            QueryRequestDTO req) {
        // WR-I-35480-0034.11 - Need both A & I records
        sb.append( "WHERE G_WORK_ORDERS.BUSINESS_UNIT in (:buList) \n" );
        if ( !isNullorEmpty( req.getrStatus() ) ) {
            sb.append( "AND G_WORK_ORDERS.R_STATUS = :rStatus \n" );
        }
        if ( StringUtils.isNotEmpty( customer ) ) {
            sb.append( "AND G_WORK_ORDERS.CUSTOMER_ID = :customerId \n" );
        }
        String projectsql = projectAccess.createProjectSQL("G_WORK_ORDERS.PROJECT", loginId, businessUnit);
        if ( StringUtils.isNotEmpty( projectsql ) ) {
            sb.append( projectsql );
            sb.append( " \n" );
        }

        if (req.getIsFromDashboard()) {
            // Add dashboard-specific conditions
            if (req.getIsActionItemQuery()) {
                addSfeWorkOrderDashboardConditionsForActionItem(sb, req.getIsActionItemQueryForApprovalGroup());
            } else if (req.getIsWitnessQuery()) {
                addSfeWorkOrderDashboardConditionsForWitness(sb);
            } else {
                addSfeWorkOrderDashboardConditionsForInspection(sb);
            }
        } else if (qOptions != null) {
            // Regular SFE list query: add offline filters
            Map<String, Boolean> offlineQuery = qOptions.getOfflineNonDbFilter();
            if(offlineQuery.get("OFFLINE_NC_COUNT_FILTER") != null) {
                boolean includeOpenNcOnly = offlineQuery.get("OFFLINE_NC_COUNT_FILTER");
                if (includeOpenNcOnly) {
                    sb.append(" AND onc.OPEN_COUNT > 0 \n");
                } else {
                    sb.append(" AND onc.OPEN_COUNT = 0 \n");
                }
            }
        }
    }

    private void addSfeWorkOrderDashboardJoinsForInspection(StringBuilder sql) {
        addWorkOrderOperationStepsJoinWithWorkOrder(sql);
        sql.append(" INNER JOIN G_WORK_ORDER_CALL_BOARD gwocb ON \n");
        sql.append(" 	gwocb.WORK_ORDER = gwoos.WORK_ORDER \n");
        sql.append(" 	AND gwocb.STEP_ORDER = gwoos.STEP_ORDER \n");
        sql.append(" 	AND gwocb.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB \n");
        sql.append(" 	AND gwocb.BUSINESS_UNIT IN (:buList) \n");
        sql.append(" 	AND gwocb.APPROVAL_GROUP IN (:approvalGroup) \n");
        sql.append(" 	AND gwocb.R_STATUS = 'A' \n");
    }

    private void addSfeWorkOrderDashboardConditionsForInspection(StringBuilder sql) {
        sql.append(" 	AND gwoos.OPERATION_STATUS <> 'C' \n");
        sql.append(" 	AND gwoos.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" 	AND gwoos.R_STATUS = 'A' \n");
        // Bug 2676970 (page-then-decorate): restrict the driving table to the work orders that are actually on
        // the call board for this approval group, up front. We reference G_WORK_ORDERS.WORK_ORDER because it is
        // the one work-order column bound in BOTH query paths that share this helper: the WO-list path
        // (buildPaginatedSfeWorkOrderCte, FROM G_WORK_ORDERS) and the operations path
        // (buildPaginatedSfeWorkOrderOperationCte, FROM G_WORK_ORDER_OPERATION_STEPS INNER JOIN G_WORK_ORDERS
        // ON WORK_ORDER + BUSINESS_UNIT). The op-step rows are still restricted transitively — via that INNER
        // JOIN in the operations path, and via the correlated OUTER APPLY (gwoos2.WORK_ORDER =
        // G_WORK_ORDERS.WORK_ORDER) in the WO-list path. (An earlier version referenced
        // G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER directly, which is unbound in the WO-list path -> JDBC
        // exception, all records disappear; Qarbon C-GA[200].) This is logically implied by the INNER JOIN to
        // G_WORK_ORDER_CALL_BOARD below (a row only survives if its work order is on the call board), so it does
        // NOT change the result set — but it lets the optimizer SEEK the ~page-worth of work orders instead of
        // scanning and aggregating the whole business unit. On a 15M-row BU this took the base query ~155s -> ~0.4s.
        sql.append(" 	AND G_WORK_ORDERS.WORK_ORDER IN ( \n");
        sql.append(" 		SELECT gwocb_f.WORK_ORDER FROM G_WORK_ORDER_CALL_BOARD gwocb_f " + getNolockString() + "\n");
        sql.append(" 		WHERE gwocb_f.BUSINESS_UNIT IN (:buList) \n");
        sql.append(" 		AND gwocb_f.APPROVAL_GROUP IN (:approvalGroup) \n");
        sql.append(" 		AND gwocb_f.R_STATUS = 'A' ) \n");
    }

    private void addWorkOrderOperationStepsJoinWithWorkOrder(StringBuilder sql) {
        // Bug 2676970 (per-page): correlate the latest-approved-step lookup to the current work order
        // instead of grouping the whole business unit. Previously this was a non-correlated derived
        // table whose inner query ran MAX(STEP_SN) GROUP BY GROUP_ID, BUSINESS_UNIT over every approved
        // step in the BU on each callboard load — measured at ~5m36s (whole DB) and still ~2m22s over
        // ~15.1M rows for a large BU (Qarbon MVF) even after BU-scoping. As a correlated OUTER APPLY
        // keyed on G_WORK_ORDERS.WORK_ORDER it is evaluated per driving work order and served by index
        // G_WORK_ORDER_OPERATION_STEPS7 (BUSINESS_UNIT, PLAN_APPROVAL_STATUS, GROUP_ID, STEP_SN, ...).
        // The inner MAX is still computed across the work order's full GROUP_ID (groups can span work
        // orders), and a row matches iff its STEP_SN is the max of its own group — identical to the
        // previous "STEP_SN IN (set of per-group maxima)" filter — so the selected latest-approved
        // step rows (and therefore the result cardinality) are unchanged. Alias gwoos and its columns
        // are preserved for the downstream G_WORK_ORDER_CALL_BOARD / ACTION_ITEM joins and conditions.
        boolean mssql = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL);
        String hint = mssql ? "" : "/*+ NO_MERGE */ ";
        sql.append(" OUTER APPLY (SELECT " + hint + "gwoos2.* from G_WORK_ORDER_OPERATION_STEPS gwoos2 "+getNolockString()+"\n");
        sql.append("    WHERE gwoos2.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
        sql.append("    AND gwoos2.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
        sql.append("    AND gwoos2.R_STATUS = 'A' \n");
        sql.append("    AND gwoos2.STEP_SN IN \n");
        sql.append("     ( SELECT MAX(gwoos3.STEP_SN) \n");
        sql.append("       FROM G_WORK_ORDER_OPERATION_STEPS gwoos3 " + getNolockString() + "\n");
        sql.append("       INNER JOIN G_WORK_ORDERS gwo ON gwoos3.WORK_ORDER = gwo.WORK_ORDER AND gwoos3.BUSINESS_UNIT = gwo.BUSINESS_UNIT ");
        sql.append("       WHERE  ");
        sql.append("       gwoos3.AUDIT_TRAIL_REVISION <= gwo.AUDIT_TRAIL_REVISION\n");
        sql.append("       AND gwoos3.PLAN_APPROVAL_STATUS = 'APPROVED' \n");
        // Correlate the per-group MAX to the current work order's group (and BU). GROUP_ID can span
        // work orders, so the MAX still sees the whole group; only the candidate work order is fixed.
        sql.append("       AND gwoos3.GROUP_ID = gwoos2.GROUP_ID \n");
        sql.append("       AND gwoos3.BUSINESS_UNIT = gwoos2.BUSINESS_UNIT \n");
        sql.append("       GROUP BY gwoos3.GROUP_ID, gwoos3.BUSINESS_UNIT) \n");
        sql.append(" ) gwoos \n");
    }

    private void addSfeWorkOrderDashboardJoinsForActionItem(StringBuilder sb) {
        addWorkOrderOperationStepsJoinWithWorkOrder(sb);

        sb.append(" LEFT JOIN ( \n");
        sb.append(" SELECT \n");
        sb.append(" 	a.* \n");
        sb.append(" FROM \n");
        sb.append(" 	ACTION_ITEM a \n");
        sb.append(" INNER JOIN ( \n");
        sb.append(" 	SELECT \n");
        sb.append(" 		WORK_ORDER, \n");
        sb.append(" 		ACTION_ITEM_NUMBER, \n");
        sb.append(" 		BUSINESS_UNIT, \n");
        sb.append(" 		MAX(REVISION) REVISION \n");
        sb.append(" 	FROM \n");
        sb.append(" 		ACTION_ITEM \n");
        sb.append(" 	GROUP BY \n");
        sb.append(" 		WORK_ORDER, \n");
        sb.append(" 		ACTION_ITEM_NUMBER, \n");
        sb.append(" 		BUSINESS_UNIT \n");
        sb.append(" ) b ON \n");
        sb.append(" 	b.ACTION_ITEM_NUMBER = a.ACTION_ITEM_NUMBER \n");
        sb.append(" 	AND b.BUSINESS_UNIT = a.BUSINESS_UNIT \n");
        sb.append(" 	AND b.REVISION = a.REVISION \n");
        sb.append(" ) ai ON \n");
        sb.append(" ai.WORK_ORDER = gwoos.WORK_ORDER \n");
        sb.append(" AND ai.OPERATION_CODE = gwoos.OPERATION_CODE \n");
        sb.append(" AND ai.STEP_ORDER = gwoos.STEP_ORDER \n");
        sb.append(" AND ai.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB \n");
        sb.append(" AND ai.BUSINESS_UNIT = gwoos.BUSINESS_UNIT \n");
    }

    private void addSfeWorkOrderDashboardConditionsForActionItem(StringBuilder sb, boolean isActionItemQueryForApprovalGroup) {
         sb.append("AND ai.ACTION_ITEM_NUMBER is NOT NULL \n");
         sb.append("AND ai.STATUS <> 'CLS'\n");
         sb.append("AND ai.R_STATUS = 'A' \n");
         String assignedTo = isActionItemQueryForApprovalGroup ? ":approvalGroup" : ":loginId";
         if (isActionItemQueryForApprovalGroup) {
             sb.append("AND ai.ASSIGNED_TO = :approvalGroup \n");
         } else {
             sb.append("AND ai.ASSIGNED_TO = :loginId \n");
         }
         // Bug 2676970 (page-then-decorate): restrict the driving table to the work orders that actually have a
         // matching open action item, up front. We reference G_WORK_ORDERS.WORK_ORDER because it is the one
         // work-order column bound in BOTH query paths that share this helper (WO-list path FROM G_WORK_ORDERS;
         // operations path FROM G_WORK_ORDER_OPERATION_STEPS INNER JOIN G_WORK_ORDERS ON WORK_ORDER + BUSINESS_UNIT).
         // The op-step rows are still restricted transitively — via that INNER JOIN in the operations path, and via
         // the correlated OUTER APPLY (gwoos2.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER) in the WO-list path. (An earlier
         // version referenced G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER directly, which is unbound in the WO-list path
         // -> JDBC exception; Qarbon C-GA[200].) This is logically implied by the "ai.ACTION_ITEM_NUMBER IS NOT NULL"
         // + open/assigned conditions above (the LEFT JOIN to ACTION_ITEM only survives for those work orders), so it
         // does NOT change the result set — but it lets the optimizer SEEK that small set of work orders instead of
         // scanning and aggregating the whole business unit, the same way the inspection call board is fixed.
         sb.append("AND G_WORK_ORDERS.WORK_ORDER IN ( \n");
         sb.append("    SELECT ai_f.WORK_ORDER FROM ACTION_ITEM ai_f " + getNolockString() + "\n");
         sb.append("    WHERE ai_f.BUSINESS_UNIT IN (:buList) \n");
         sb.append("    AND ai_f.R_STATUS = 'A' AND ai_f.STATUS <> 'CLS' \n");
         sb.append("    AND ai_f.ASSIGNED_TO = " + assignedTo + " ) \n");
    }

    private void addSfeWorkOrderDashboardJoinsForWitness(StringBuilder sql) {
        addWorkOrderOperationStepsJoinWithWorkOrder(sql);
        sql.append(" LEFT JOIN G_OPERATION_EXT goe ON \n");
        sql.append(" 	goe.OPERATION_CODE = gwoos.OPERATION_CODE \n");
        sql.append(" 	AND goe.BUSINESS_UNIT IN (:buList) \n");
        sql.append(" 	AND goe.REVISION = gwoos.OPCODE_REVISION \n");
        sql.append(" LEFT JOIN ( \n");
        sql.append("    SELECT \n");
        sql.append("        WORK_ORDER, \n");
        sql.append("        OPERATION_CODE, \n");
        sql.append("        STEP_ORDER, \n");
        sql.append("        STEP_ORDER_SUB, \n");
        sql.append("        BUSINESS_UNIT, \n");
        sql.append("        SUM(QUANTITY) SUM_QUANTITY \n");
        sql.append("    FROM \n");
        sql.append("        SFE_WITNESS_TRANS \n");
        sql.append("    WHERE \n");
        sql.append("        BUSINESS_UNIT = :businessUnit \n");
        sql.append("    GROUP BY \n");
        sql.append("        WORK_ORDER, \n");
        sql.append("        OPERATION_CODE, \n");
        sql.append("        STEP_ORDER, \n");
        sql.append("        STEP_ORDER_SUB, \n");
        sql.append("        BUSINESS_UNIT \n");
        sql.append("    ) c ON \n");
        sql.append(" c.WORK_ORDER = gwoos.WORK_ORDER \n");
        sql.append(" AND c.BUSINESS_UNIT  = gwoos.BUSINESS_UNIT  \n");
        sql.append(" AND c.OPERATION_CODE   = gwoos.OPERATION_CODE   \n");
        sql.append(" AND c.STEP_ORDER   = gwoos.STEP_ORDER   \n");
        sql.append(" AND c.STEP_ORDER_SUB  = gwoos.STEP_ORDER_SUB  \n");
    }

    private void addSfeWorkOrderDashboardConditionsForWitness(StringBuilder sql) {
        sql.append(" 	AND goe.REQ_SFE_WITNESS <> 'N' \n");
        sql.append(" 	AND goe.APPROVAL_GROUP = :approvalGroup \n");
        sql.append(" 	AND gwoos.OPERATION_STATUS = 'S' \n");
        sql.append(" 	AND gwoos.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" 	AND gwoos.R_STATUS = 'A' \n");
        sql.append(" 	AND (G_WORK_ORDERS.ORDER_QTY > c.SUM_QUANTITY \n");
        sql.append("         OR c.SUM_QUANTITY IS NULL) \n");
        // Bug 2676970 (page-then-decorate): restrict the driving table, up front, to work orders that have a
        // witness-pending ('S') step whose operation actually REQUIRES witness for this approval group. We
        // reference G_WORK_ORDERS.WORK_ORDER because it is the one work-order column bound in BOTH query paths
        // that share this helper (WO-list path FROM G_WORK_ORDERS; operations path FROM G_WORK_ORDER_OPERATION_STEPS
        // INNER JOIN G_WORK_ORDERS ON WORK_ORDER + BUSINESS_UNIT). The op-step rows are still restricted transitively
        // — via that INNER JOIN in the operations path, and via the correlated OUTER APPLY (gwoos2.WORK_ORDER =
        // G_WORK_ORDERS.WORK_ORDER) in the WO-list path. (An earlier version referenced
        // G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER directly, which is unbound in the WO-list path -> JDBC exception;
        // Qarbon C-GA[200].) Witness selectivity is driven by the operation's witness config (G_OPERATION_EXT
        // APPROVAL_GROUP / REQ_SFE_WITNESS) — NOT by 'S' status alone (many work orders have 'S' steps). Every
        // displayed work order's latest-approved step (gwoos) is such a step (the goe + 'S' conditions above),
        // so this is a proven SUPERSET — it does NOT change the result set, but it lets the optimizer seek the
        // small witness-required set instead of scanning/aggregating the whole business unit. The goe join here
        // mirrors the main query's goe join (OPERATION_CODE + BUSINESS_UNIT + REVISION=OPCODE_REVISION).
        sql.append(" 	AND G_WORK_ORDERS.WORK_ORDER IN ( \n");
        sql.append(" 		SELECT wos_w.WORK_ORDER FROM G_WORK_ORDER_OPERATION_STEPS wos_w " + getNolockString() + "\n");
        sql.append(" 		INNER JOIN G_OPERATION_EXT goe_w " + getNolockString() + " ON goe_w.OPERATION_CODE = wos_w.OPERATION_CODE \n");
        sql.append(" 			AND goe_w.BUSINESS_UNIT IN (:buList) AND goe_w.REVISION = wos_w.OPCODE_REVISION \n");
        sql.append(" 		WHERE wos_w.BUSINESS_UNIT IN (:buList) AND wos_w.OPERATION_STATUS = 'S' AND wos_w.R_STATUS = 'A' \n");
        sql.append(" 		AND goe_w.REQ_SFE_WITNESS <> 'N' AND goe_w.APPROVAL_GROUP = :approvalGroup ) \n");
    }


    private UnaryOperator<String> getSfeWoFilterClauseModifier() {
        return filterClause -> filterClause.replace("#dynamicKey", "G_WORK_ORDERS_PK");
    }

    public List<SFEWorkOrderDTO> mapWorkOrderRowsToDtos(List<Object[]> rows, boolean isInspectionQuery) {
        List<SFEWorkOrderDTO> response = new ArrayList<>();
        if (rows == null || rows.isEmpty()) {
            return response;
        }

        for (Object[] r : rows) {
            RowReader rr = RowReader.of(r);
            SFEWorkOrderDTO dto = new SFEWorkOrderDTO();

            dto.setGWorkOrderPk(rr.nextLong());
            dto.setPartNumber(rr.nextString());
            dto.setPartRevision(rr.nextString());
            dto.setWorkOrderStatus(rr.nextString());
            dto.setPriority(rr.nextString());
            dto.setSnPattern(rr.nextString());
            dto.setAdddate(rr.nextDate());
            dto.setJobdate(rr.nextDate());
            dto.setProject(rr.nextString());
            dto.setContract(rr.nextString());
            dto.setSchCompleteDate(rr.nextDate());
            dto.setPlanner(rr.nextString());
            dto.setSubjobNum(rr.nextString());
            dto.setCustomerId(rr.nextString());
            dto.setWoOffset(rr.nextBigDecimal());
            dto.setPartStdCost(rr.nextBigDecimal());
            dto.setActualCost(rr.nextBigDecimal());
            dto.setTotalIncurredCost(rr.nextBigDecimal());
            dto.setWorkOrderType(rr.nextString());
            dto.setAcctClassCode(rr.nextString());
            dto.setConfigEffDate(rr.nextDate());
            dto.setBomConfigId(rr.nextString());
            dto.setProductGroup(rr.nextString());
            dto.setProductSubgroup(rr.nextString());
            dto.setFracasIdentifier(rr.nextString());
            dto.setWorkSupervisor(rr.nextString());
            dto.setTemplateRouteCodeUsed(rr.nextString());
            dto.setTemplateRouteRevUsed(rr.nextLongOrNull());
            dto.setTemplateRouteNumberUsed(rr.nextLongOrNull());
            dto.setWorkOrderTemplateUsed(rr.nextString());
            dto.setWoRoutingTemplateRev(rr.nextLongOrNull());
            dto.setWhoModifiedRouting(rr.nextString());
            dto.setDateModifiedRouting(rr.nextDate());
            dto.setRoutingFromHost(rr.nextString());
            dto.setRoutingRevision(rr.nextString());
            dto.setRepairNumber(rr.nextString());
            dto.setRouteType(rr.nextString());
            dto.setRouteReleased(rr.nextString());
            dto.setPartIsOnHold(rr.nextString());
            dto.setPartDesc(rr.nextString());
            dto.setWorkOrderNoteMtsn(rr.nextLongOrZero());
            dto.setRStatus(rr.nextString());
            dto.setTraceBySerialNumber(rr.nextString());
            dto.setWoSerialCount(rr.nextLongOrZero());
            dto.setWarehouse(rr.nextString());
            dto.setFactoryCode(rr.nextString());
            dto.setAttachmentGrp(rr.nextLong());
            dto.setPartFamily(rr.nextString());
            dto.setCommodityCode(rr.nextString());
            dto.setPartCriticalityCode(rr.nextString());
            dto.setMoistureSensitivityLevel(rr.nextString());
            dto.setUnitOfMeasure(rr.nextString());
            dto.setManufacturingPlanRequired(rr.nextString());
            dto.setProjectId(rr.nextLongOrNull());
            dto.setTaskId(rr.nextLongOrNull());
            dto.setPlanningGroup(rr.nextString());
            dto.setTask(rr.nextString());
            dto.setAlternate(rr.nextString());
            dto.setLotCode(rr.nextString());
            dto.setProjectPriorityRating(rr.nextString());
            dto.setPrioritySequence(rr.nextLongOrZero());
            dto.setHostWorkOrderPriority(rr.nextLongOrNull());
            dto.setHoldStepOrder(rr.nextLongOrNull());
            dto.setHoldStepOrderSub(rr.nextLongOrNull());
            dto.setShopFloorHeaderMtsn(rr.nextLongOrZero());
            dto.setShopFloorHeaderAttachGrp(rr.nextLongOrZero());
            dto.setShopFloorHeaderEnable(rr.nextString());
            dto.setRouteNumber(rr.nextLongOrDefault(1L));
            dto.setProjectDesc(rr.nextString());
            dto.setNextOperation(rr.nextString());
            dto.setLastOperation(rr.nextString());
            dto.setNextStepOrder(rr.nextLongOrNull());
            dto.setNextSubStepOrder(rr.nextLongOrNull());
            dto.setChangeCommentsMtsn(rr.nextLongOrZero());
            dto.setAttachGrpChangeComments(rr.nextLongOrZero());
            dto.setLastStepOrder(rr.nextLongOrNull());
            dto.setLastSubStepOrder(rr.nextLongOrNull());
            if (isInspectionQuery) {
                rr.next(); // Skip gwocb.DATE_ADDED
            }
            dto.setWorkOrder(rr.nextString());
            dto.setOrderQty(rr.nextBigDecimal());
            dto.setAuditTrailRevision(rr.nextLongOrZero());
            dto.setHostOrganization(rr.nextString());
            dto.setBusinessUnit(rr.nextString());
            dto.setPlanNumber(rr.nextLongOrNull());
            dto.setPlanRevision(rr.nextLongOrNull());
            dto.setPlanApprovalStatus(rr.nextString());
            dto.setChangeEventNum(rr.nextLongOrZero());
            dto.setOpenNcCount(rr.nextBigDecimalOrZero());
            dto.setNextWorkCenter(rr.nextString());
            dto.setDynamicKey(rr.nextValueAsString());
            dto.setTotalCount(rr.nextLongOrNull());

            response.add(dto);
        }
        return response;
    }


    public List<SFEWorkOrderDTO> getPaginatedSfeWorkOrderOperations(QueryRequestDTO req,
                                                                    QueryOptionsDTO qOptions,
                                                                    List<String> businessUnitList,
                                                                    String loginId,
                                                                    String customer) {
        // Extract all columns from filter and sort for custom data handling
        Set<String> allColumns = paginationUtilDAO.extractAllColumnsFromLoadOptions(req.getLoadOptions());
        Set<String> customDataColumns = allColumns.stream()
                .filter(c -> DynamicColumnManager.getDynamicColumnProperties(c) != null)
                .collect(Collectors.toSet());

        // Ensure time calculation columns are present when elapsedTime or remainingTime are requested
        ensureTimeCalculationColumnsPresent(allColumns, customDataColumns);

        CteQueryResponseDTO baseCte = buildPaginatedSfeWorkOrderOperationCte(
                req, qOptions, businessUnitList.get(0), loginId, customer, customDataColumns);

        PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .loadOptions(req.getLoadOptions())
                .exportingData(req.getExportingData())
                .baseCte(baseCte)
                // Split the count out of the data query: a lean SELECT COUNT(*) plus a TOP-N data
                // query, instead of COUNT(*) OVER() which forced Oracle to materialize/buffer the
                // whole result set before OFFSET/FETCH. Uses the full base CTE for the count (no
                // lean count CTE) because this operation-step grid orders by composite columns
                // (STEP_ORDER/STEP_ORDER_SUB/BATCH_NUMBER), so PK-paged deferred join does not apply.
                .splitCountQuery(true)
                .defaultOrderByColumn(req.getIsInspectionQuery() ? "DATE_ADDED" : "G_WORK_ORDERS_PK")
                .orderAscendingByDefault(req.getIsInspectionQuery())
                .tiebreakerOrderByColumns(req.getIsInspectionQuery() ? null :
                        java.util.Arrays.asList("STEP_ORDER", "STEP_ORDER_SUB", "BATCH_NUMBER"))
                .columnMapping(SfeWorkOrderRouteColumns.toMap())
                .filterClauseModifier(this::applyFilterPlaceholderReplacements)
                .sortClauseModifier(this::applySortPlaceholderReplacements)
                .exportRestrictionConfig("G_WORK_ORDERS", "PART_NUMBER", false)
                .additionalFilterApplier(getDeduplicationFilterApplierForSfeWoRoute())
                .queryParametersSetter(getSfePaginationQueryParametersSetter(
                        businessUnitList, customer, loginId, req))
                .build();

        List<Object[]> queryResult = paginationUtilDAO.executePaginationQuery(params);
        return mapWorkOrderOperationRowsToDtos(queryResult);
    }

    /**
     * Ensures that when elapsedTime or remainingTime are requested, their required
     * dependency columns (startTime, endTime, duration) are also added to customDataColumns
     * so they can be joined and referenced in SQL calculations.
     *
     * Dependencies:
     * - elapsedTime: startTime, endTime
     * - remainingTime: startTime, endTime, duration
     *
     * @param allColumns All columns requested in the query (from filter/sort/select)
     * @param customDataColumns Set of custom data columns to be joined (will be modified)
     */
    private void ensureTimeCalculationColumnsPresent(Set<String> allColumns, Set<String> customDataColumns) {
        // Check if calculated time columns are requested in the original request
        if (allColumns.contains("elapsedTime") || allColumns.contains("remainingTime")) {
            // Add all dependencies (startTime, endTime, duration)
            // This covers both elapsedTime (needs startTime, endTime) and
            // remainingTime (needs startTime, endTime, duration)
            customDataColumns.add("startTime");
            customDataColumns.add("endTime");
            customDataColumns.add("duration");
            logger.debug("SFE Pagination - Added time calculation column dependencies: startTime, endTime, duration");
        }
    }

    public CteQueryResponseDTO buildPaginatedSfeWorkOrderOperationCte(QueryRequestDTO req,
                                                                       QueryOptionsDTO qOptions,
                                                                       String businessUnit,
                                                                       String loginId,
                                                                       String customer,
                                                                       Set<String> customDataColumns) {
        String baseCteName = "baseSfeWoRouteCte";
        StringBuilder sb = new StringBuilder(11000);
        workOrderDao.addWoOpStepItemsSubQueries(sb, getNolockString());
        // Bug 2676970: SerialCounts (G_SERIAL_ASSIGN) and SNTransCurr/SNTransHist (the ROW_NUMBER window
        // CTEs from addSerialTransactionQuery) are no longer whole-table CTEs here — they are attached as
        // correlated OUTER APPLY lookups (appendSerialCountApply / appendSnTransApply) after the joins
        // below, computed per displayed row instead of over the whole table.
        // Detect if the saved query includes a GROUP_NUMBER filter requiring SFE_WORK_ORDER_GROUPS.
        // Pre-aggregate to WO level to avoid row duplication in baseSfeWoRouteCte.
        boolean hasGroupNumberFilter = qOptions != null && qOptions.getJoins() != null &&
            qOptions.getJoins().stream().anyMatch(j -> j.contains("SFE_WORK_ORDER_GROUPS"));
        if (hasGroupNumberFilter) {
            sb.append(buildWoGroupInfoCte());
        }
        sb.append(COMMA_DELIMITER + NEW_LINE_SEPARATOR);
        sb.append(baseCteName).append(" AS (\n");
        sb.append("SELECT \n");
        sb.append(workOrderDao.getCommonWoOperationSelection()).append(", \n");
        sb.append("COALESCE(G_WORK_ORDER_OPERATION_STEPS.STEP_QTY, 0) - COALESCE(br.totalQuantity, 0) as AVAILABLE_QTY,\n");
        sb.append("ucr.ENABLE_CUSTOM_DATA_CAPTURE, \n");
        sb.append("sbr.BATCH_NUMBER, \n");
        sb.append(getDynamicKeyForSfeWoRoute()).append(" AS dynamicKey, \n");
        sb.append(getCommonWorkOrderSelection(req.getIsInspectionQuery()));

        // Add custom data columns dynamically for filtering/sorting
        if (customDataColumns != null && !customDataColumns.isEmpty()) {
            for (String elementId : customDataColumns) {
                Map<String, String> properties = DynamicColumnManager.getDynamicColumnProperties(elementId);
                if (properties != null) {
                    String tableAlias = properties.get("dbName");
                    String aliasName = properties.get("aliasName1");
                    sb.append(", \n").append(tableAlias).append(".ELEMENT_VALUE AS ").append(aliasName);
                }
            }
        }

        sb.append(" \n");
        sb.append("FROM G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS ").append(getNolockString()).append("\n");
        sb.append(" INNER JOIN G_WORK_ORDERS ON G_WORK_ORDERS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT ");
        sb.append("LEFT JOIN G_OPERATION_HIST G_OPERATION_HIST ON G_OPERATION_HIST.G_OPERATION_HIST_PK = G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK \n");
        sb.append("LEFT JOIN G_OPERATION_EXT ON (G_OPERATION_EXT.OPERATION_CODE = G_OPERATION_HIST.OPERATION_CODE AND G_OPERATION_HIST.BUSINESS_UNIT = G_OPERATION_EXT.BUSINESS_UNIT AND G_OPERATION_HIST.REVISION = G_OPERATION_EXT.REVISION \n");
        sb.append("      AND G_OPERATION_HIST.PLAN_NUMBER = G_OPERATION_EXT.PLAN_NUMBER  AND G_OPERATION_HIST.PLAN_REVISION = G_OPERATION_EXT.PLAN_REVISION) \n");
        sb.append("LEFT JOIN SFE_BATCH_RECORDS sbr \n")
                .append("ON sbr.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT \n")
                .append("AND sbr.SNSN = G_WORK_ORDER_OPERATION_STEPS.STEP_SN \n");
        // LEFT JOIN LATERAL/OUTER APPLY to fetch ENABLE_CUSTOM_DATA_CAPTURE flag
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sb.append("OUTER APPLY ( \n");
            sb.append("    SELECT TOP 1 ucr.ENABLE_CUSTOM_DATA_CAPTURE \n");
            sb.append("    FROM G_UI_CUSTOM_RECORDS ucr WITH (NOLOCK) \n");
            sb.append("    WHERE ucr.MODULE_NAME = 'SN' \n");
            sb.append("      AND ucr.MODULE_FK = G_OPERATION_HIST.G_OPERATION_PK \n");
            sb.append("      AND ucr.MODULE_REV <= G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION \n");
            sb.append("    ORDER BY ucr.MODULE_REV DESC, ucr.REVISION DESC \n");
            sb.append(") ucr \n");
        } else {
            sb.append("LEFT JOIN LATERAL ( \n");
            sb.append("    SELECT ucr.ENABLE_CUSTOM_DATA_CAPTURE \n");
            sb.append("    FROM G_UI_CUSTOM_RECORDS ucr \n");
            sb.append("    WHERE ucr.MODULE_NAME = 'SN' \n");
            sb.append("      AND ucr.MODULE_FK = G_OPERATION_HIST.G_OPERATION_PK \n");
            sb.append("      AND ucr.MODULE_REV <= G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION \n");
            sb.append("    ORDER BY ucr.MODULE_REV DESC, ucr.REVISION DESC \n");
            sb.append("    FETCH FIRST 1 ROWS ONLY \n");
            sb.append(") ucr ON 1=1 \n");
        }

        // Add dynamic joins for filtering/sorting custom columns
        if (customDataColumns != null && !customDataColumns.isEmpty()) {
            for (String elementId : customDataColumns) {
                Map<String, String> properties = DynamicColumnManager.getDynamicColumnProperties(elementId);
                if (properties != null && properties.containsKey("dbName")) {
                    String tableAlias = properties.get("dbName");
                    sb.append("LEFT JOIN SN_CUSTOM_DATA_SUMMARY ").append(tableAlias).append(" ").append(getNolockString()).append("\n");
                    sb.append("    ON ").append(tableAlias).append(".SNSN = G_WORK_ORDER_OPERATION_STEPS.STEP_SN \n");
                    sb.append("    AND ").append(tableAlias).append(".BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT \n");
                    sb.append("    AND COALESCE(").append(tableAlias).append(".BATCH_NUMBER, '###') = COALESCE(sbr.BATCH_NUMBER, '###') \n");
                    sb.append("    AND ").append(tableAlias).append(".ELEMENT_ID = '").append(elementId).append("' \n");
                }
            }
        }

        workOrderDao.addWoOpStepItemsSubQueriesJoin(sb);

        // includeAggregationJoins=false: SerialCounts / SN_TRANS_* are attached as OUTER APPLY below
        // instead of as whole-table CTE joins.
        addSfeWorkOrderQueryJoins(sb, qOptions, req, hasGroupNumberFilter, false);

        // Bug 2676970: per-page correlated SerialCount + latest-row SN_TRANS lookups (NOT the WO-level
        // open-NC count — path 2 uses its own operation-step onc from addWoOpStepItemsSubQueriesJoin).
        appendSerialCountApply(sb);
        appendSnTransApply(sb);

        addSfeWorkOrderQueryConditions(sb, qOptions, customer, loginId, businessUnit, req);

        sb.append("AND G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A' \n");
        sb.append("AND G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN \n");
        sb.append("     (SELECT MAX(STEP_SN) \n");
        sb.append("     FROM G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS_1 " + getNolockString() + "\n");
        sb.append("     INNER JOIN G_WORK_ORDERS G_WORK_ORDERS_1 ON G_WORK_ORDER_OPERATION_STEPS_1.WORK_ORDER = G_WORK_ORDERS_1.WORK_ORDER AND G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT = G_WORK_ORDERS_1.BUSINESS_UNIT ");
        sb.append("     AND G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = G_WORK_ORDERS_1.WORK_ORDER\n");
        sb.append("     WHERE  ");
        sb.append("     G_WORK_ORDER_OPERATION_STEPS_1.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n");
        sb.append("     AND G_WORK_ORDER_OPERATION_STEPS_1.AUDIT_TRAIL_REVISION <= G_WORK_ORDERS_1.AUDIT_TRAIL_REVISION\n");
        sb.append("            AND G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT IN (:buList)\n");
        // Bug 2676970: scope the work order table (G_WORK_ORDERS) side to the user's business units too.
        sb.append("            AND G_WORK_ORDERS_1.BUSINESS_UNIT IN (:buList)\n");
        sb.append("            GROUP BY GROUP_ID) \n");
        sb.append("AND (G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN (:buList)) \n");
        if ("T".equals(req.getShowGroupOp())) {
            sb.append("AND ("+ workOrderDao.getWorkOrderOperationExtConditionForOpGroup() +") \n");
            sb.append("AND ("+ workOrderDao.getWorkOrderOperationStepConditionForOpGroup() + ")\n");
        }

        CteQueryResponseDTO response = new CteQueryResponseDTO();
        response.setCteName(baseCteName);
        response.setQueryString(sb.toString());
        return response;
    }

    private String getDynamicKeyForSfeWoRoute() {
        List<String> pkList = new ArrayList<>(Arrays.asList(
                "G_WORK_ORDER_OPERATION_STEPS.STEP_SN",
                "G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT",
                "sbr.BATCH_NUMBER"
        ));

        return getNestedConcatString(pkList, "'|'").toString();
    }

    /**
     * Replaces #dynamicKey, #elapsedTime and #remainingTime placeholders in filter strings.
     */
    private String applyFilterPlaceholderReplacements(String sqlString) {
        if (sqlString == null || sqlString.isEmpty()) {
            return sqlString;
        }

        String result = sqlString;

        // Replace #dynamicKey with composite key expression
        if (result.contains("#dynamicKey")) {
            String dynamicKeyExpr = getDynamicKeyForSfeWoRoute();
            result = result.replace("#dynamicKey", dynamicKeyExpr);
        }

        // Replace #elapsedTime with calculation expression
        if (result.contains("#elapsedTime")) {
            String elapsedExpr = getElapsedTimeSqlExpressionForFilter();
            result = result.replace("#elapsedTime", "(" + elapsedExpr.trim() + ")");
        }

        // Replace #remainingTime with calculation expression
        if (result.contains("#remainingTime")) {
            String remainingExpr = getRemainingTimeSqlExpressionForFilter();
            result = result.replace("#remainingTime", "(" + remainingExpr.trim() + ")");
        }

        return result;
    }

    /**
     * Replaces #elapsedTime and #remainingTime placeholders in sort strings.
     */
    private String applySortPlaceholderReplacements(String sqlString) {
        if (sqlString == null || sqlString.isEmpty()) {
            return sqlString;
        }

        String result = sqlString;

        // Replace #elapsedTime with calculation expression
        if (result.contains("#elapsedTime")) {
            String elapsedExpr = getElapsedTimeSqlExpressionForSort();
            result = result.replace("#elapsedTime", "(" + elapsedExpr.trim() + ")");
        }

        // Replace #remainingTime with calculation expression
        if (result.contains("#remainingTime")) {
            String remainingExpr = getRemainingTimeSqlExpressionForSort();
            result = result.replace("#remainingTime", "(" + remainingExpr.trim() + ")");
        }

        return result;
    }

    /**
     * Generates SQL expression for ELAPSED_TIME calculation for filtering.
     * Uses table aliases: scds_startTime and scds_endTime (inside CTE where tables are joined).
     */
    private String getElapsedTimeSqlExpressionForFilter() {
        String dbType = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL) ? "MSSQL" : "ORACLE";

        if ("MSSQL".equals(dbType)) {
            return """
                CASE
                    WHEN scds_endTime.ELEMENT_VALUE IS NOT NULL AND scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN DATEDIFF(MINUTE, CONVERT(DATETIME, scds_startTime.ELEMENT_VALUE, 120), CONVERT(DATETIME, scds_endTime.ELEMENT_VALUE, 120))
                    WHEN scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN DATEDIFF(MINUTE, CONVERT(DATETIME, scds_startTime.ELEMENT_VALUE, 120), GETDATE())
                    ELSE 0
                END
                """;
        } else {
            return """
                CASE
                    WHEN scds_endTime.ELEMENT_VALUE IS NOT NULL AND scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN ROUND((TO_DATE(scds_endTime.ELEMENT_VALUE, 'YYYY-MM-DD HH24:MI:SS') - TO_DATE(scds_startTime.ELEMENT_VALUE, 'YYYY-MM-DD HH24:MI:SS')) * 24 * 60)
                    WHEN scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN ROUND((SYSDATE - TO_DATE(scds_startTime.ELEMENT_VALUE, 'YYYY-MM-DD HH24:MI:SS')) * 24 * 60)
                    ELSE 0
                END
                """;
        }
    }

    /**
     * Generates SQL expression for ELAPSED_TIME calculation for sorting.
     * Uses column aliases: PR.cd_startTime and PR.cd_endTime (in final result set).
     */
    private String getElapsedTimeSqlExpressionForSort() {
        String dbType = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL) ? "MSSQL" : "ORACLE";

        if ("MSSQL".equals(dbType)) {
            return """
                CASE
                    WHEN PR.cd_endTime IS NOT NULL AND PR.cd_startTime IS NOT NULL
                        THEN DATEDIFF(MINUTE, CONVERT(DATETIME, PR.cd_startTime, 120), CONVERT(DATETIME, PR.cd_endTime, 120))
                    WHEN PR.cd_startTime IS NOT NULL
                        THEN DATEDIFF(MINUTE, CONVERT(DATETIME, PR.cd_startTime, 120), GETDATE())
                    ELSE 0
                END
                """;
        } else {
            return """
                CASE
                    WHEN PR.cd_endTime IS NOT NULL AND PR.cd_startTime IS NOT NULL
                        THEN ROUND((TO_DATE(PR.cd_endTime, 'YYYY-MM-DD HH24:MI:SS') - TO_DATE(PR.cd_startTime, 'YYYY-MM-DD HH24:MI:SS')) * 24 * 60)
                    WHEN PR.cd_startTime IS NOT NULL
                        THEN ROUND((SYSDATE - TO_DATE(PR.cd_startTime, 'YYYY-MM-DD HH24:MI:SS')) * 24 * 60)
                    ELSE 0
                END
                """;
        }
    }

    /**
     * Generates SQL expression for REMAINING_TIME calculation for filtering.
     * Uses table aliases: scds_duration and scds_startTime (inside CTE where tables are joined).
     */
    private String getRemainingTimeSqlExpressionForFilter() {
        String elapsedExpr = getElapsedTimeSqlExpressionForFilter();
        String dbType = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL) ? "MSSQL" : "ORACLE";

        if ("MSSQL".equals(dbType)) {
            return """
                CASE
                    WHEN scds_duration.ELEMENT_VALUE IS NOT NULL AND scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN CASE WHEN (CAST(scds_duration.ELEMENT_VALUE AS BIGINT) - (%s)) < 0 THEN 0 ELSE (CAST(scds_duration.ELEMENT_VALUE AS BIGINT) - (%s)) END
                    ELSE 0
                END
                """.formatted(elapsedExpr, elapsedExpr);
        } else {
            return """
                CASE
                    WHEN scds_duration.ELEMENT_VALUE IS NOT NULL AND scds_startTime.ELEMENT_VALUE IS NOT NULL
                        THEN GREATEST(TO_NUMBER(scds_duration.ELEMENT_VALUE) - (%s), 0)
                    ELSE 0
                END
                """.formatted(elapsedExpr);
        }
    }

    /**
     * Generates SQL expression for REMAINING_TIME calculation for sorting.
     * Uses column aliases: PR.cd_duration and PR.cd_startTime (in final result set).
     */
    private String getRemainingTimeSqlExpressionForSort() {
        String elapsedExpr = getElapsedTimeSqlExpressionForSort();
        String dbType = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL) ? "MSSQL" : "ORACLE";

        if ("MSSQL".equals(dbType)) {
            return """
                CASE
                    WHEN PR.cd_duration IS NOT NULL AND PR.cd_startTime IS NOT NULL
                        THEN CASE WHEN (CAST(PR.cd_duration AS BIGINT) - (%s)) < 0 THEN 0 ELSE (CAST(PR.cd_duration AS BIGINT) - (%s)) END
                    ELSE 0
                END
                """.formatted(elapsedExpr, elapsedExpr);
        } else {
            return """
                CASE
                    WHEN PR.cd_duration IS NOT NULL AND PR.cd_startTime IS NOT NULL
                        THEN GREATEST(TO_NUMBER(PR.cd_duration) - (%s), 0)
                    ELSE 0
                END
                """.formatted(elapsedExpr);
        }
    }

    // Use ROW_NUMBER() to identify duplicates based on RI_RECORD_PK and RI_TRANSACT_SN
    public BinaryOperator<String> getDeduplicationFilterApplierForSfeWoRoute() {
        return (currentCteName, newCteName) -> String.format("""
        ,
        %s AS (
            SELECT rankedQuery.* FROM (
                SELECT t.*,
                ROW_NUMBER() OVER (
                    PARTITION BY t.WORK_ORDER, t.STEP_ORDER, t.STEP_ORDER_SUB, t.BATCH_NUMBER
                    ORDER BY t.STEP_SN DESC
                ) AS rn
                FROM %s t
            ) rankedQuery
            WHERE rankedQuery.rn = 1
        )
        """, newCteName, currentCteName);
    }

    /**
     * Creates a Consumer that sets query parameters for SFE pagination query.
     */
    public Consumer<NativeQuery<Object[]>> getSfePaginationQueryParametersSetter(
            List<String> businessUnitList,
            String customer,
            String loginId,
            QueryRequestDTO req) {

        return query -> {
            query.setParameter("businessUnit", businessUnitList.get(0));
            query.setParameterList("buList", businessUnitList);
            query.setParameter("loginId", loginId);
            if (!isNullorEmpty(customer)) {
                query.setParameter("customerId", customer);
            }
            if (!isNullorEmpty(req.getrStatus())) {
                query.setParameter("rStatus", req.getrStatus());
            }
            if (req.getIsFromDashboard() && (!req.getIsActionItemQuery() || req.getIsActionItemQueryForApprovalGroup())) {
                query.setParameter("approvalGroup", req.getApprovalGroup());
            }
        };
    }

    private List<SFEWorkOrderDTO> mapWorkOrderOperationRowsToDtos(List<Object[]> results) {
        if (results == null) {
            return Collections.emptyList();
        }
        return results.stream()
                .map(SFEWorkOrderDTO::new)
                .toList();
    }

    public Pair<Long, List<SFETraceableItemDTO>> getPaginatedSfeTraceableItems(String loginId, List<String> businessUnitList,
                                                                               String customer, QueryOptionsDTO qOptions,
                                                                               QueryRequestDTO req) {
        CteQueryResponseDTO baseCte = buildPaginatedSfeTraceableItemCte(
                businessUnitList.get(0), loginId, customer, req.getrStatus(), qOptions);

        PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .loadOptions(req.getLoadOptions())
                .exportingData(req.getExportingData())
                .baseCte(baseCte)
                // Split the count out of the data query (lean COUNT(*) + TOP-N data) to drop the
                // COUNT(*) OVER() full-materialization. Uses the full base CTE for the count (no lean
                // count CTE): the traceable-item grid orders by G_WORK_ORDERS_PK while its row key is
                // SN_TRANS_CURR_PK, so PK-paged deferred join does not apply.
                .splitCountQuery(true)
                .defaultOrderByColumn("G_WORK_ORDERS_PK")
                .columnMapping(SfeTraceableItemRecodColumns.toMap())
                .filterClauseModifier(getSfeTraceableItemFilterClauseModifier())
                .exportRestrictionConfig("G_WORK_ORDERS", "PART_NUMBER", false)
                .queryParametersSetter(getSfePaginationQueryParametersSetter(
                                businessUnitList, customer, loginId, req))
                .build();

        List<Object[]> qlist = paginationUtilDAO.executePaginationQuery(params);

        return mapTraceableItemRowsToDtos(qlist);
    }

    private UnaryOperator<String> getSfeTraceableItemFilterClauseModifier() {
        return filterClause -> filterClause.replace("#dynamicKey", "SN_TRANS_CURR_PK");
    }

    public CteQueryResponseDTO buildPaginatedSfeTraceableItemCte(
            String busUnit, String loginId, String customer, String rStatus, QueryOptionsDTO qOptions) {
        String baseCteName = "baseSfeTraceableItemCte";
        String projectsql = projectAccess.createProjectSQL( "G_WORK_ORDERS.PROJECT", loginId, busUnit );

        StringBuilder sb = new StringBuilder( 4092 );
        // Bug 2676970: SerialCounts is attached as a correlated OUTER APPLY (appendSerialCountApply)
        // among the joins below, instead of a whole-table GROUP BY CTE over G_SERIAL_ASSIGN. This is
        // now the first (only) CTE, so it carries no leading comma.
        sb.append(baseCteName + " AS (\n");
        sb.append( "SELECT SN_TRANS_CURR.WORK_ORDER, \n" );
        sb.append( "SFE_PRIORITY.PRIORITY, \n" );
        sb.append( "SFE_WORK_ORDER_PRIORITY.PRIORITY_SEQUENCE, \n" );
        sb.append( "G_WORK_ORDERS.SCH_COMPLETE_DATE, \n" );
        sb.append( "SN_TRANS_CURR.SERIALNUM, \n" );
        sb.append( "SN_TRANS_CURR.OPERATOR, \n" );
        sb.append( "SN_TRANS_CURR.OPDATETIME, \n" );
        sb.append( "SN_TRANS_CURR.PART_NUMBER, \n" );
        sb.append( "SN_TRANS_CURR.PART_REVISION, \n" );
        sb.append( "SN_TRANS_CURR.LAST_OPERATION, \n" );
        sb.append( "SN_TRANS_CURR.STEP_ORDER, \n" );
        sb.append( "SN_TRANS_CURR.STEP_ORDER_SUB, \n" );
        sb.append( "SN_TRANS_CURR.NEXT_OPERATION, \n" );
        sb.append( "SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER, \n" );
        sb.append( "SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB, \n" );
        sb.append( "SN_TRANS_CURR.WORK_CENTER, \n" );
        sb.append( "SN_TRANS_CURR.FACTORY_CODE, \n" );
        sb.append( "SN_TRANS_CURR.LOCATE_CODE, \n" );
        sb.append( "SN_TRANS_CURR.PASS_FAIL, \n" );
        sb.append( "SN_TRANS_CURR.NCSN, \n" );
        sb.append( "SN_TRANS_CURR.REVISION, \n" );
        sb.append( "SN_TRANS_CURR.WHO_MODIFIED, \n" );
        sb.append( "SN_TRANS_CURR.DATE_MODIFIED, \n" );
        sb.append( "SN_TRANS_CURR.STORED_UID, \n" );
        sb.append( "SN_TRANS_CURR.CONCATENATED_UID, \n" );
        sb.append( "G_ITEM_MASTER.ITEM_TYPE, \n" );
        sb.append( "G_WORK_ORDERS.PROJECT, \n" );
        sb.append( "G_WORK_ORDERS.ORDER_QTY, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED,  \n" );
        sb.append( "G_WORK_ORDERS.PLANNER, \n" );
        sb.append( "G_WORK_ORDERS.JOBDATE, \n" );
        sb.append( "G_WORK_ORDERS.WORK_ORDER_STATUS, \n" );
        sb.append( "SN_TRANS_CURR.LINE_QTY, \n" );
        sb.append( "SN_TRANS_CURR.HEAT_CODE, \n" );
        sb.append( "SN_TRANS_CURR.DATE_CODE, \n" );
        sb.append( "SN_TRANS_CURR.LOT_CODE, \n" );
        sb.append( "SN_TRANS_CURR.TRACE_CODE, \n" );
        sb.append( "G_ITEM_MASTER.PART_IS_ON_HOLD, \n" );
        sb.append( "G_ITEM_MASTER.PART_DESC, \n" );
        sb.append( "G_WORK_ORDERS.WORK_ORDER_NOTE_MTSN, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTING_SEQ_ID_USED, \n" );
        sb.append( "G_WORK_ORDERS.AUDIT_TRAIL_REVISION, \n" );
        sb.append( "G_WORK_ORDERS.R_STATUS, \n" );
        sb.append( "sc.WO_SERIAL_COUNT, \n" );
        sb.append( "G_ITEM_MASTER.PART_FAMILY, \n" );
        sb.append( "G_ITEM_MASTER.COMM_REF_NUM, \n" );
        sb.append( "G_ITEM_MASTER.PART_CRITICALITY_CODE, \n" );
        sb.append( "G_ITEM_MASTER.MSL_LEVEL, \n" );
        sb.append( "G_ITEM_MASTER.UNIT_OF_MEASURE, \n" );
        sb.append( "G_WORK_ORDERS.PLAN_NUMBER, \n" );
        sb.append( "G_WORK_ORDERS.PLAN_REVISION, \n" );
        sb.append( "G_WORK_ORDERS.BUSINESS_UNIT, \n" );
        sb.append( "G_WORK_ORDERS.ROUTE_NUMBER, \n" );
        sb.append( "GP1.PROJECT_DESC, \n" );
        sb.append( "SN_TRANS_CURR.NEXT_WORK_CENTER, \n" );
        sb.append( "G_WORK_ORDERS.G_WORK_ORDERS_PK, \n" );
        sb.append( "SN_TRANS_CURR.SN_TRANS_CURR_PK AS dynamicKey, \n");
        sb.append( "G_WORK_ORDERS.PLAN_APPROVAL_STATUS, \n" );
        sb.append( "G_WORK_ORDERS.HOLD_STEP_ORDER, \n" );
        sb.append( "G_WORK_ORDERS.HOLD_STEP_ORDER_SUB, \n" );
        sb.append( "G_WORK_ORDERS.CHANGE_EVENT_NUM \n" );
        sb.append( "FROM SN_TRANS_CURR \n" );
        sb.append( "INNER JOIN G_WORK_ORDERS ON G_WORK_ORDERS.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT IN (:buList) \n" );
        sb.append(" LEFT JOIN G_PROJECT GP1 ON GP1.PROJECT = G_WORK_ORDERS.PROJECT AND GP1.BUSINESS_UNIT IN (:buList) \n");
        sb.append( "LEFT JOIN SFE_PRIORITY ON SFE_PRIORITY.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND SFE_PRIORITY.BUSINESS_UNIT = SN_TRANS_CURR.BUSINESS_UNIT \n" );
        sb.append( "LEFT JOIN SFE_WORK_ORDER_PRIORITY ON SFE_WORK_ORDER_PRIORITY.PRIORITY = SFE_PRIORITY.PRIORITY AND SFE_WORK_ORDER_PRIORITY.BUSINESS_UNIT = SFE_PRIORITY.BUSINESS_UNIT \n" );
        sb.append( "LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = SN_TRANS_CURR.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n" );
        appendSerialCountApply(sb); // Bug 2676970: correlated SerialCount lookup (was a whole-table CTE join)
        for ( String join : qOptions.getJoins() ) {
            sb.append( join );
            sb.append( "\n" );
        }
        sb.append( "WHERE SN_TRANS_CURR.BUSINESS_UNIT in (:buList) \n" );
        if ( !isNullorEmpty(rStatus) ) {
            sb.append( "AND G_WORK_ORDERS.R_STATUS = :rStatus \n" );
        }
        if ( StringUtils.isNotEmpty( customer ) ) {
            sb.append( "AND G_WORK_ORDERS.CUSTOMER_ID = :customerId \n" );
        }
        if ( StringUtils.isNotEmpty( projectsql ) ) {
            sb.append( projectsql );
            sb.append( " \n" );
        }

        return new CteQueryResponseDTO(sb.toString(), baseCteName);
    }

    private Pair<Long, List<SFETraceableItemDTO>> mapTraceableItemRowsToDtos(List<Object[]> rows) {
        List<SFETraceableItemDTO> response = new ArrayList<>();
        if (rows == null || rows.isEmpty()) {
            return new Pair<>(0L, response);
        }

        long totalCount = 0;
        for (Object[] r : rows) {
            RowReader rr = RowReader.of(r);
            SFETraceableItemDTO dto = new SFETraceableItemDTO();

            dto.setWorkOrder(rr.nextString());
            dto.setPriority(rr.nextString());
            dto.setPrioritySequence(rr.nextLongOrZero());
            dto.setSchCompleteDate(rr.nextDate());
            dto.setSerialnum(rr.nextString());
            dto.setOperator(rr.nextString());
            dto.setOpdatetime(rr.nextDate());
            dto.setPartNumber(rr.nextString());
            dto.setPartRevision(rr.nextString());
            dto.setLastOperation(rr.nextString());
            dto.setStepOrder(rr.nextLongOrNull());
            dto.setStepOrderSub(rr.nextLongOrNull());
            dto.setNextOperation(rr.nextString());
            dto.setNextOperationStepOrder(rr.nextLongOrNull());
            dto.setNextOperationStepOrderSub(rr.nextLongOrNull());
            dto.setWorkCenter(rr.nextString());
            dto.setFactoryCode(rr.nextString());
            dto.setLocateCode(rr.nextString());
            dto.setPassFail(rr.nextString());
            dto.setNcsn(rr.nextLongOrNull());
            dto.setRevision(rr.nextLongOrNull());
            dto.setWhoModified(rr.nextString());
            dto.setDateModified(rr.nextDate());
            dto.setStoredUid(rr.nextString());
            dto.setConcatenatedUid(rr.nextString());
            dto.setItemType(rr.nextString());
            dto.setProject(rr.nextString());
            dto.setOrderQty(rr.nextLongOrZero());
            dto.setTemplateRouteCodeUsed(rr.nextString());
            dto.setTemplateRouteRevUsed(rr.nextLongOrNull());
            dto.setPlanner(rr.nextString());
            dto.setJobdate(rr.nextDate());
            dto.setWorkOrderStatus(rr.nextString());
            dto.setLineQty(rr.nextLongOrNull());
            dto.setHeatCode(rr.nextString());
            dto.setDateCode(rr.nextString());
            dto.setLotCode(rr.nextString());
            dto.setTraceCode(rr.nextString());
            dto.setPartIsOnHold(rr.nextString());
            dto.setPartDesc(rr.nextString());
            dto.setWorkOrderNoteMtsn(rr.nextLongOrNull());
            dto.setTemplateRoutingSeqIdUsed(rr.nextLongOrNull());
            dto.setAuditTrailRevision(rr.nextLongOrZero());
            dto.setRStatus(rr.nextString());
            dto.setWoSerialCount(rr.nextLongOrNull());
            dto.setPartFamily(rr.nextString());
            dto.setCommodityCode(rr.nextString());
            dto.setPartCriticalityCode(rr.nextString());
            dto.setMoistureSensitivityLevel(rr.nextString());
            dto.setUnitOfMeasure(rr.nextString());
            dto.setPlanNumber(rr.nextLongOrZero());
            dto.setPlanRevision(rr.nextLongOrZero());
            dto.setBusinessUnit(rr.nextString());
            dto.setRouteNumber(rr.nextLongOrDefault(1L));
            dto.setProjectDesc(rr.nextString());
            dto.setNextWorkCenter(rr.nextString());
            rr.next(); // Skip G_WORK_ORDERS.G_WORK_ORDERS_PK
            dto.setDynamicKey(rr.nextValueAsString());
            dto.setPlanApprovalStatus(rr.nextString());
            dto.setHoldStepOrder(rr.nextLongOrNull());
            dto.setHoldStepOrderSub(rr.nextLongOrNull());
            dto.setChangeEventNum(rr.nextLongOrNull());
            totalCount = rr.nextLong();
            response.add(dto);
        }

        return new Pair<>(totalCount, response);
    }

    public SpecificInstructionQueryResponseDTO getSpecificInstructionQueryResult ( SFEInstructionDataRequestDTO request, List<String> businessUnits ) {
        SpecificInstructionQueryResponseDTO response = new SpecificInstructionQueryResponseDTO();
        String lockString = "";
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = " WITH (NOLOCK) ";
        }
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.SN_SPEC_INSTRUCTIONS_PK,\n"
                + "A.SPEC_INST_SN,\n"
                + "A.SPEC_INST_REV,\n"
                + "A.PART_NUMBER,\n"
                + "A.OPERATION_CODE,\n"
                + "A.SPEC_INST_ORDER,\n"
                + "A.SPEC_INST_MTSN,\n"
                + "A.ATTACHMENT_GRP,\n"
                + "A.DATE_MODIFIED,\n"
                + "A.WHO_MODIFIED,\n"
                + "A.R_STATUS,\n"
                + "A.BUSINESS_UNIT,\n"
                + "A.ROUTE_CODE,\n"
                + "A.WORK_ORDER,\n"
                + "A.STEP_ORDER,\n"
                + "A.ATTACHMENT_GRP_VIEWABLE,\n"
                + "A.STEP_ORDER_SUB,\n"
                + "A.PART_REVISION,\n"
                + "A.ROUTE_NUMBER,\n"
                + "EXT.PLAN_NUMBER, \n"
                + "EXT.PLAN_REVISION, \n"
                + "EXT.PLAN_APPROVAL_STATUS,\n"
                + "EXT.APPROVAL_MTSN, \n"
                + "EXT.ATTACH_GRP_APPR,"
                + "A.ROUTING_REVISION,\n"
                + "A.ALTERNATE, \n"
                + "A.CHANGE_EVENT_NUM, \n"
                + "MFG_PLAN.PLANNING_APPROVAL_TYPE, \n"
                + "GOP.LAUNCH_EXTERNAL_TYPE, \n"
                + "GOP.G_OPERATION_PK"
                + " FROM SN_SPEC_INSTRUCTIONS A " + lockString + "\n");
        if ( request.getIncludeAllRevision() == false ) {
            sql.append("        INNER JOIN ( SELECT SPEC_INST_SN, BUSINESS_UNIT, MAX(SPEC_INST_REV) AS SPEC_INST_REV");
            sql.append("        FROM SN_SPEC_INSTRUCTIONS "+ lockString +" GROUP BY SPEC_INST_SN, BUSINESS_UNIT) B");
            sql.append("        ON A.SPEC_INST_SN = B.SPEC_INST_SN");
            sql.append("        AND A.SPEC_INST_REV = B.SPEC_INST_REV");
            sql.append("        AND A.BUSINESS_UNIT = B.BUSINESS_UNIT");
        }

        sql.append("        LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT EXT");
        sql.append("        ON A.SPEC_INST_SN = EXT.SPEC_INST_SN");
        sql.append("        AND A.SPEC_INST_REV = EXT.SPEC_INST_REV");
        sql.append("        AND A.BUSINESS_UNIT = EXT.BUSINESS_UNIT");
        sql.append("        LEFT JOIN G_MANUFACTURING_PLAN MFG_PLAN");
        sql.append("        ON EXT.PLAN_NUMBER = MFG_PLAN.PLAN_NUMBER");
        sql.append("        AND EXT.PLAN_REVISION = MFG_PLAN.PLAN_REVISION");
        sql.append("        AND EXT.BUSINESS_UNIT = MFG_PLAN.BUSINESS_UNIT");
        sql.append("        AND MFG_PLAN.R_STATUS = 'A' ");
        sql.append("        LEFT JOIN G_OPERATION GOP");
        sql.append("        ON EXT.PLAN_NUMBER = GOP.PLAN_NUMBER");
        sql.append("        AND EXT.PLAN_REVISION = GOP.PLAN_REVISION");
        sql.append("        AND A.OPERATION_CODE = GOP.OPERATION_CODE");
        sql.append("        AND A.BUSINESS_UNIT = GOP.BUSINESS_UNIT");
        sql.append("        WHERE A.BUSINESS_UNIT IN ( :businessUnitList )");

        if ( !isNullorEmpty( request.getrStatus() ) ) {
            sql.append("        AND A.R_STATUS = :rStatus \n");
        }

        if(request.getPlanNumber() != null && request.getPlanNumber() > 0L) {
            sql.append("        AND EXT.PLAN_NUMBER = :planNumber \n");
        }

        if (!isNullorEmpty(request.getOperationCode())) {
            if (request.getOperationCode().contains("%")) {
                sql.append("        AND A.OPERATION_CODE LIKE :operationCode \n");
            } else {
                sql.append("        AND A.OPERATION_CODE = :operationCode \n");
            }
        }

        if (!isNullorEmpty(request.getPartNumber())) {
            if (request.getPartNumber().contains("%")) {
                sql.append("        AND A.PART_NUMBER LIKE :partNumber \n");
            } else {
                sql.append("        AND A.PART_NUMBER = :partNumber \n");
            }
        }

        if (!isNullorEmpty(request.getPartRevision())) {
            if (request.getPartRevision().contains("%")) {
                sql.append("        AND A.PART_REVISION LIKE :partRevision \n");
            } else {
                sql.append("        AND A.PART_REVISION = :partRevision \n");
            }
        }

        if (!isNullorEmpty(request.getWorkOrder())) {
            if (request.getWorkOrder().contains("%")) {
                sql.append("        AND A.WORK_ORDER LIKE :workOrder \n");
            } else {
                sql.append("        AND A.WORK_ORDER = :workOrder \n");
            }
        }

        if (!isNullorEmpty(request.getRouteCode())) {
            if (request.getRouteCode().contains("%")) {
                sql.append("        AND A.ROUTE_CODE LIKE :routeCode \n");
            } else {
                sql.append("        AND A.ROUTE_CODE = :routeCode \n");
            }
        }

        if (request.getStepOrder() != null && request.getStepOrder() != 0L) {
            sql.append("        AND A.STEP_ORDER = :stepOrder \n");
        }

        if (request.getSubStepOrder() != null && request.getSubStepOrder() != 0L) {
            sql.append("        AND A.STEP_ORDER_SUB = :stepOrderSub \n");
        }

        if (request.getSpecInstSn() != null && request.getSpecInstSn() != 0L) {
            sql.append("        AND A.SPEC_INST_SN = :specInstSn \n");
        }

        if (request.getSpecInstRev() != null && request.getSpecInstRev() != 0L) {
            sql.append("        AND A.SPEC_INST_REV = :specInstRev \n");
        }

        if (request.getRouteNumber()!= null) {
            sql.append("        AND A.ROUTE_NUMBER = :routeNumber \n");
        }

        if(!isNullorEmpty(request.getRoutingRevision())){  // TFS-2506375
            sql.append("        AND A.ROUTING_REVISION = :routingRevision \n");
        }

        if(!isNullorEmpty(request.getAlternate())){
            sql.append("        AND A.ALTERNATE = :alternate \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnits);

        if ( !isNullorEmpty( request.getrStatus() ) ) {
            query.setParameter("rStatus", request.getrStatus());
        }

        if(request.getPlanNumber() != null && request.getPlanNumber() > 0L) {
            query.setParameter("planNumber", request.getPlanNumber());
        }

        if (!isNullorEmpty(request.getOperationCode())) {
            query.setParameter("operationCode", request.getOperationCode());
        }
        if (!isNullorEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }

        if (!isNullorEmpty(request.getPartRevision())) {
            query.setParameter("partRevision", request.getPartRevision());
        }
        if (!isNullorEmpty(request.getWorkOrder())) {
            query.setParameter("workOrder", request.getWorkOrder());
        }
        if (!isNullorEmpty(request.getRouteCode())) {
            query.setParameter("routeCode", request.getRouteCode());
        }

        if (request.getStepOrder() != null && request.getStepOrder() != 0L) {
            query.setParameter("stepOrder", request.getStepOrder());
        }

        if (request.getSubStepOrder() != null && request.getSubStepOrder() != 0L) {
            query.setParameter("stepOrderSub", request.getSubStepOrder());
        }

        if (request.getSpecInstSn() != null && request.getSpecInstSn() != 0L) {
            query.setParameter("specInstSn", request.getSpecInstSn());
        }

        if (request.getSpecInstRev() != null && request.getSpecInstRev() != 0L) {
            query.setParameter("specInstRev", request.getSpecInstRev());
        }

        if (request.getRouteNumber()!= null) {
            query.setParameter("routeNumber", request.getRouteNumber());
        }

        if(!isNullorEmpty(request.getRoutingRevision())){  // TFS-2506375
            query.setParameter("routingRevision", request.getRoutingRevision());  // TFS-2506375
        }

        if(!isNullorEmpty(request.getAlternate())){
            query.setParameter("alternate", request.getAlternate());
        }

        List<Object[]> queryResult = query.list();
        List<SnSpecInstructions> specificInstructions = new ArrayList<>();

        int index;
        for(Object[] item : queryResult) {
            index = 0;
            SnSpecInstructions snSpecInstructions = new SnSpecInstructions();
            snSpecInstructions.setSnSpecInstructionsPk(((Number) item[index++]).longValue());
            snSpecInstructions.setSpecInstSn(((Number) item[index++]).longValue());
            snSpecInstructions.setSpecInstRev(((Number) item[index++]).longValue());
            snSpecInstructions.setPartNumber((String) item[index++]);
            snSpecInstructions.setOperationCode((String) item[index++]);
            snSpecInstructions.setSpecInstOrder( item[index] == null ? null : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setSpecInstMtsn( item[index] == null ? null : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setAttachmentGrp( item[index] == null ? 0l : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setDateModified((Date) item[index++]);
            snSpecInstructions.setWhoModified((String) item[index++]);
            snSpecInstructions.setRStatus((String) item[index++]);
            snSpecInstructions.setBusinessUnit((String) item[index++]);
            snSpecInstructions.setRouteCode((String) item[index++]);
            snSpecInstructions.setWorkOrder((String) item[index++]);
            snSpecInstructions.setStepOrder( item[index] == null ? null : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setAttachmentGrpViewable( item[index] == null ? 0l : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setStepOrderSub( item[index] == null ? null : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setPartRevision((String) item[index++]);
            snSpecInstructions.setRouteNumber( item[index] == null ? null : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setPlanNumber( item[index] == null ? null : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setPlanRevision( item[index] == null ? null : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setPlanApprovalStatus((String) item[index++]);
            snSpecInstructions.setApprovalMtsn( item[index] == null ? null : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setAttachGrpAppr( item[index] == null ? null : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setRoutingRevision((String) item[index++]);  // TFS-2506375
            snSpecInstructions.setAlternate((String) item[index++]);
            snSpecInstructions.setChangeEventNum( item[index] == null ? 0l : ((Number) item[index]).longValue());
            index++;
            snSpecInstructions.setPlanningApprovalType((String) item[index++]);
            snSpecInstructions.setLaunchExternalType((String) item[index++]);
            snSpecInstructions.setGoperationPk(item[index] == null ? 0l : ((Number) item[index]).longValue());

            specificInstructions.add(snSpecInstructions);
        }

        response.setSpecificInstructionList(specificInstructions);
        return response;

    }

    public SpecificInstructionQueryResponseDTO getSpecificInstructionList ( SFEInstructionDataRequestDTO request, List<String> businessUnits ) {
        SpecificInstructionQueryResponseDTO response = new SpecificInstructionQueryResponseDTO();

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnSpecInstructions> criteria = builder.createQuery(SnSpecInstructions.class);
        Root<SnSpecInstructions> root = criteria.from(SnSpecInstructions.class);

        List<Predicate> predicates = buildPredicatesForSpecInstQuery(builder, root, request, businessUnits);
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SnSpecInstructions> snSpecInstructionsList = session.createQuery(criteria).getResultList();

        List<SnSpecInstructions> specificInstructions = new ArrayList<SnSpecInstructions>();
        Map<String, List<SnSpecInstructions>> specInstsByBusinessUnit = snSpecInstructionsList.stream().collect( Collectors.groupingBy( SnSpecInstructions::getBusinessUnit ) );

        for ( Map.Entry snSpec : specInstsByBusinessUnit.entrySet() ) {
            List<SnSpecInstructions> snSpecList = (List<SnSpecInstructions>) snSpec.getValue();
            Map<Long, List<SnSpecInstructions>> specInstsBySn = snSpecList.stream().collect( Collectors.groupingBy( SnSpecInstructions::getSpecInstSn ) );
            for ( Map.Entry sn : specInstsBySn.entrySet() ) {
                List<SnSpecInstructions> snSpecBySnList = (List<SnSpecInstructions>) sn.getValue();
                Optional<SnSpecInstructions> snSpecInst = snSpecBySnList.stream().collect( Collectors.maxBy( Comparator.comparing( SnSpecInstructions::getSpecInstRev ) ) );

                if ( snSpecInst.isPresent() ) {
                    specificInstructions.add( snSpecInst.get() );
                }
            }
        }

        List<SnSpecInstructions> tempResponse = specificInstructions;
        specificInstructions = new ArrayList<>();
        for ( SnSpecInstructions item : tempResponse ) {
            if ( item.getRStatus().equals( request.getrStatus() ) ) {
                specificInstructions.add( item );
            }
        }

        response.setSpecificInstructionList(specificInstructions);
        return response;
    }

    private void updateCriteriaForSpecificInstructions(List<QueryCondition> conditions,
                                                       List<GroupQueryCondition> groupQueryConditionList,
                                                       SFEInstructionDataRequestDTO req, List<String> businessUnits,
                                                       boolean activeOnly, SnSetupDTO snSetup) {
        if (!isNullorEmpty(req.getOperationCode())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", req.getOperationCode()));
        }
        int len  = 0;
        if (!isNullorEmpty(req.getPartNumber())) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "partNumber", req.getPartNumber()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "partNumber", snSetup.getSubstPartNumber()));
            len++;
        }
        if (!isNullorEmpty(req.getPartRevision())) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "partRevision", req.getPartRevision()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "partRevision", snSetup.getSubstPartRevSpecInst()));
            len++;
        }
        if (!isNullorEmpty(req.getWorkOrder())) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "workOrder", req.getWorkOrder()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "workOrder", snSetup.getSubstWorkOrder()));
            len++;
        }

//        if (!Long.valueOf(0L).equals(req.getPlanNumber())) {
//            cr.add(Restrictions.disjunction()
//                    .add(Restrictions.eq("planNumber", req.getPlanNumber()))
//                    .add(Restrictions.eq("planNumber", "N/A"))
//            );
//        }
//
//        if (!Long.valueOf(0L).equals(req.getPlanRevision())) {
//            cr.add(Restrictions.disjunction()
//                    .add(Restrictions.eq("planRevision", req.getPlanRevision()))
//                    .add(Restrictions.eq("planRevision", "N/A"))
//            );
//        }

        if (activeOnly) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        if (req.getStepOrder() != null) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrder", req.getStepOrder()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "stepOrder", null));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrder", 0L));
            len++;
        }
        if (req.getSubStepOrder() != null) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrderSub", req.getSubStepOrder()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "stepOrderSub", null));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrderSub", 0L));
            len++;
        }
        if (req.getSpecInstSn() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", req.getSpecInstSn()));
        }
        if (req.getSpecInstRev() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "specInstRev", req.getSpecInstRev()));
        }
        if (!isNullorEmpty(req.getRoutingRevision())) {  // TFS-2506375
            // TFS-2434522 / TFS-2506384: Changed property name from "mrpRouteRev" to "routingRevision" to match SnSpecInstructions entity
            conditions.add(new QueryCondition(ConditionType.EQ, "routingRevision", req.getRoutingRevision()));  // TFS-2506375
        }
        if (!isNullorEmpty(req.getAlternate())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alterNate", req.getAlternate()));
        }
        if(!isNullorEmpty(req.getRouteCode())) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "routeCode", req.getRouteCode()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "routeCode", null));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "routeCode", "N/A"));
            len++;
        }
    }

    public List<SnSpecInstructions> getSpecificInstructions (SFEInstructionDataRequestDTO req, List<String> businessUnits,
                                                             SnSetupDTO snSetup) {
        return getSpecificInstructions(req, businessUnits, true, snSetup);
    }

    public List<SnSpecInstructions> getSpecificInstructions (SFEInstructionDataRequestDTO req, List<String> businessUnits,
                                                             boolean activeOnly, SnSetupDTO snSetup ) {
        Session session = sessionFactory.getCurrentSession();
        return getSpecificInstructions(req, businessUnits, activeOnly, snSetup, session);
    }

    public List<SnSpecInstructions> getSpecificInstructions (SFEInstructionDataRequestDTO req, List<String> businessUnits,
                                                             boolean activeOnly, SnSetupDTO snSetup, Session session ) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }

        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();
        updateCriteriaForSpecificInstructions(conditions, groupQueryConditionList, req, businessUnits, activeOnly, snSetup);
        List<SnSpecInstructions> snSpecInstructionsList = queryList(SnSpecInstructions.class, conditions, session, null, groupQueryConditionList);

        return snSpecInstructionsList;
    }

    private void updateCriteriaForSpecificInstructionsRoute(List<QueryCondition> conditions,
                                                            List<GroupQueryCondition> groupQueryConditionList,
                                                            SFEInstructionDataRequestDTO req,
                                                            List<String> businessUnits, boolean activeOnly, SnSetupDTO snSetup) {
        int len = 0;
        if (!isNullorEmpty(req.getOperationCode())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", req.getOperationCode()));
        }
        if (!isNullorEmpty(req.getPartNumber())) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "partNumber", req.getPartNumber()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "partNumber", snSetup.getSubstPartNumber()));
            len++;
        }
        if (!isNullorEmpty(req.getPartRevision())) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "partRevision", req.getPartRevision()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "partRevision", snSetup.getSubstPartRevSpecInst()));
            len++;
        } else {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "partRevision", null));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "partRevision", snSetup.getSubstPartRevSpecInst()));
            len++;
        }
        if (!isNullorEmpty(req.getWorkOrder())) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "workOrder", req.getWorkOrder()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "workOrder", snSetup.getSubstWorkOrder()));
            len++;
        }

//        if (!Long.valueOf(0L).equals(req.getPlanNumber())) {
//            cr.add(Restrictions.disjunction()
//                    .add(Restrictions.eq("planNumber", req.getPlanNumber()))
//                    .add(Restrictions.eq("planNumber", "N/A"))
//            );
//        }
//
//        if (!Long.valueOf(0L).equals(req.getPlanRevision())) {
//            cr.add(Restrictions.disjunction()
//                    .add(Restrictions.eq("planRevision", req.getPlanRevision()))
//                    .add(Restrictions.eq("planRevision", "N/A"))
//            );
//        }

        if (activeOnly) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        if (req.getStepOrder() != null) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrder", req.getStepOrder()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "stepOrder", null));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrder", 0L));
            len++;
        }
        if (req.getSubStepOrder() != null) {
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrderSub", req.getSubStepOrder()));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "stepOrderSub", null));
            groupQueryConditionList.get(len).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrderSub", 0L));
            len++;
        }
        if (req.getSpecInstSn() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", req.getSpecInstSn()));
        }
        if (req.getSpecInstRev() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "specInstRev", req.getSpecInstRev()));
        }
        if (!isNullorEmpty(req.getRoutingRevision())) {  // TFS-2506375
            // TFS-2434522 / TFS-2506384: Changed property name from "mrpRouteRev" to "routingRevision" to match SnSpecInstructions entity
            conditions.add(new QueryCondition(ConditionType.EQ, "routingRevision", req.getRoutingRevision()));  // TFS-2506375
        }
        if (!isNullorEmpty(req.getAlternate())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alterNate", req.getAlternate()));
        }
        if(!isNullorEmpty(req.getRouteCode())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", req.getRouteCode()));
        }
    }

    public List<SnSpecInstructions> getSpecificInstructionsRoute (SFEInstructionDataRequestDTO req, List<String> businessUnits,
                                                                  SnSetupDTO snSetup) {
        return getSpecificInstructionsRoute(req, businessUnits, true, snSetup);
    }

    public List<SnSpecInstructions> getSpecificInstructionsRoute (SFEInstructionDataRequestDTO req, List<String> businessUnits,
                                                                  boolean activeOnly, SnSetupDTO snSetup) {
        Session session = sessionFactory.getCurrentSession();
        return getSpecificInstructionsRoute(req, businessUnits, activeOnly, snSetup, session);
    }

    public List<SnSpecInstructions> getSpecificInstructionsRoute (SFEInstructionDataRequestDTO req, List<String> businessUnits,
                                                                  boolean activeOnly, SnSetupDTO snSetup, Session session) {
        if(session != null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();
        updateCriteriaForSpecificInstructionsRoute(conditions, groupQueryConditionList, req, businessUnits, activeOnly, snSetup);
        List<SnSpecInstructions> snSpecInstructionsList = queryList(SnSpecInstructions.class, conditions, session, null, groupQueryConditionList);
        return snSpecInstructionsList;
    }

    public SnSpecInstructions getSpecificInstructionByPk ( long snSpecInstructionsPk ) {
        SnSpecInstructions specInstruction = null;
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snSpecInstructionsPk", snSpecInstructionsPk));
        List<SnSpecInstructions> specInstructions = queryList(SnSpecInstructions.class, conditions, session);
        if ( !specInstructions.isEmpty() ) {
            specInstruction = specInstructions.get( 0 );
        }

        return specInstruction;
    }

    public boolean saveOrUpdateSpecificInstruction ( SnSpecInstructions specificInstruction, boolean isNew, GManufacturingChangeRecord changeEvent) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout( 1000 );
            SnSpecInstructionsExt specificInstructionExt = new SnSpecInstructionsExt();
            if ( isNew ) {
                session.save( specificInstruction );
                BeanUtils.copyProperties(specificInstruction, specificInstructionExt);
                saveOrUpdate(specificInstructionExt);
            } else {
                session.update( specificInstruction );
            }

            if(changeEvent != null) {
                session.saveOrUpdate(changeEvent);
            }

            transaction.commit();
            session.close();
            isSuccess = false;
        } catch ( Exception e ) {
            if ( transaction != null ) {
                transaction.rollback();
            }

            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public List<SnSpecInstructions> getSpecificInstructionsByWo ( SFEInstructionDataRequestDTO req, List<String> businessUnits ) {
        Session session = sessionFactory.getCurrentSession();
        return getSpecificInstructionsByWo(session, req, businessUnits);
    }

    public List<SnSpecInstructions> getSpecificInstructionsByWo (Session session, SFEInstructionDataRequestDTO req, List<String> businessUnits ) {


        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", req.getOperationCode()));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", req.getPartNumber()));
        // conditions.add(new QueryCondition(ConditionType.EQ, "partRevision", req.getPartRevision()));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", req.getWorkOrder()));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", req.getStepOrder()));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", req.getSubStepOrder()));
        List<SnSpecInstructions> response = queryList(SnSpecInstructions.class, conditions, session);
        return response;
    }

    public List<SnSpecInstructions> getSpecificInstructionsForRecordChanged(long planNumber,
                                                                            long planRevision,
                                                                            List<String> businessUnitList,
                                                                            long stepOrder,
                                                                            long stepOrderSub,
                                                                            String operationCode,
                                                                            String partNumber,
                                                                            String rStatus) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.* FROM SN_SPEC_INSTRUCTIONS A");
        sql.append("        INNER JOIN ( SELECT SPEC_INST_SN, BUSINESS_UNIT, MAX(SPEC_INST_REV) AS SPEC_INST_REV");
        sql.append("        FROM SN_SPEC_INSTRUCTIONS GROUP BY SPEC_INST_SN, BUSINESS_UNIT) B");
        sql.append("        ON A.SPEC_INST_SN = B.SPEC_INST_SN");
        sql.append("        AND A.SPEC_INST_REV = B.SPEC_INST_REV");
        sql.append("        AND A.BUSINESS_UNIT = B.BUSINESS_UNIT");
        sql.append("        LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT EXT");
        sql.append("        ON A.SPEC_INST_SN = EXT.SPEC_INST_SN");
        sql.append("        AND A.SPEC_INST_REV = EXT.SPEC_INST_REV");
        sql.append("        AND A.BUSINESS_UNIT = EXT.BUSINESS_UNIT");
        sql.append("        WHERE A.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("        AND EXT.PLAN_NUMBER = :planNumber");
        sql.append("        AND EXT.PLAN_REVISION = :planRevision");
        sql.append("        AND A.STEP_ORDER = :stepOrder");
        sql.append("        AND A.STEP_ORDER_SUB = :stepOrderSub");
        sql.append("        AND A.PART_NUMBER in (:pnList)");
        sql.append("        AND A.OPERATION_CODE = :operationCode");
        sql.append("        AND EXT.RECORD_CHANGED = 'T'");

        if(!isNullorEmpty(rStatus)) {
            sql.append("        AND A.R_STATUS = :rStatus");
        }


        List<String> pnList = new ArrayList<>();
        pnList.add(partNumber);
        pnList.add("N/A");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), SnSpecInstructions.class);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("pnList", pnList);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);
        query.setParameter("operationCode", operationCode);
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }

        List<SnSpecInstructions> specificInstructions = query.list();

        return specificInstructions;
    }

    public boolean saveSnTransSpecInst ( SnTransSpecInstRel snTransSpecInstRel ) throws Exception {
        Transaction tx = null;
        boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            saveSnTransSpecInst(session, snTransSpecInstRel);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch ( IllegalArgumentException e ) {
            tx.rollback();
            session.close();
            Exception exception = new Exception( e );
            throw exception;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public boolean saveSnTransSpecInst (Session session, SnTransSpecInstRel snTransSpecInstRel ) throws Exception {
        session.save( snTransSpecInstRel );
        return true;
    }

    public List<SnTransHist> getSnIdentHist ( SFEInstructionDataRequestDTO req, List<String> buList ) {
        Session session = sessionFactory.getCurrentSession();
        return getSnIdentHist(session, req, buList);
    }

    public List<SnTransHist> getSnIdentHist (Session session,  SFEInstructionDataRequestDTO req, List<String> buList ) {
        List<QueryCondition> conditions = new ArrayList<>();

        List<OrderCondition> orders = new ArrayList<>();


        if (!isNullorEmpty(req.getPartNumber())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", req.getPartNumber()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "partNumber", null));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", req.getStepOrder()));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", req.getSubStepOrder()));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", req.getWorkOrder()));
        if (isNull(buList)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
        } else {
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "snsn"));

        List<SnTransHist> response = queryList(SnTransHist.class, conditions, orders, session);
        return response;
    }

    public List<Long> getPlanRevisionRelatedToSnTransHistOperatedByLoginId ( SFEInstructionDataRequestDTO req ) {

        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder();
        sb.append(" SELECT G_WORK_ORDERS.PLAN_REVISION FROM SN_TRANS_HIST\n")
                .append("LEFT JOIN G_WORK_ORDERS \n")
                .append("ON SN_TRANS_HIST.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n")
                .append("AND SN_TRANS_HIST.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n")
                .append("WHERE SN_TRANS_HIST.PART_NUMBER = :partNumber\n")
                .append("AND SN_TRANS_HIST.STEP_ORDER = :stepOrder\n")
                .append("AND SN_TRANS_HIST.STEP_ORDER_SUB = :stepOrderSub\n")
                .append("AND SN_TRANS_HIST.BUSINESS_UNIT = :businessUnit\n")
                .append("AND SN_TRANS_HIST.OPERATOR = :operator\n")
                .append("AND G_WORK_ORDERS.PLAN_NUMBER = :planNumber\n")
                .append("ORDER BY SN_TRANS_HIST.OPDATETIME DESC ");
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "partNumber", req.getPartNumber() );
        query.setParameter( "stepOrder", req.getStepOrder() );
        query.setParameter( "stepOrderSub", req.getSubStepOrder() );
        query.setParameter( "businessUnit", req.getBusinessUnit() );
        query.setParameter( "operator", req.getOperator() );
        query.setParameter( "planNumber", req.getPlanNumber() == null ? 0: req.getPlanNumber() );
        List<Object> queryResponse = query.list();
        List<Long> response = new ArrayList<>();
        for(Object element: queryResponse) {
            response.add(((BigDecimal) element  ).longValue());
        }
        return response;
    }

    public List<SnTransHist> getSnIdentHist ( String partNumber, Long stepOrder, Long stepOrderSub, String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getSnIdentHist(partNumber, stepOrder, stepOrderSub, workOrder, businessUnit, session);
    }

    public List<SnTransHist> getSnIdentHist ( String partNumber, Long stepOrder, Long stepOrderSub, String workOrder, String businessUnit, Session session ) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<SnTransHist> response = queryList(SnTransHist.class, conditions, session);
        return response;
    }

    public List<SnSpecInstructions> getSpecificInstructionsInstRel ( SnTransHist req, String businessUnit , Long planNumber, Long planRevision) {
        Session session = sessionFactory.getCurrentSession();
        return getSpecificInstructionsInstRel(session, req, businessUnit, planNumber, planRevision);
    }

    public List<SnSpecInstructions> getSpecificInstructionsInstRel (Session session,  SnTransHist req, String businessUnit , Long planNumber, Long planRevision) {
        List<SnSpecInstructions> response = new ArrayList<>();

        StringBuilder sql = new StringBuilder( 512 );
        sql.append("SELECT DISTINCT SI.SPEC_INST_SN, \n");
        sql.append("                SI.SPEC_INST_REV, \n");
        sql.append("                SI.PART_NUMBER, \n");
        sql.append("                SI.OPERATION_CODE, \n");
        sql.append("                SI.SPEC_INST_ORDER, \n");
        sql.append("                SI.SPEC_INST_MTSN, \n");
        sql.append("                SI.ATTACHMENT_GRP, \n");
        sql.append("                SI.DATE_MODIFIED, \n");
        sql.append("                SI.WHO_MODIFIED, \n");
        sql.append("                SI.R_STATUS, \n");
        sql.append("                SI.BUSINESS_UNIT, \n");
        sql.append("                SI.ROUTE_CODE, \n");
        sql.append("                SI.WORK_ORDER, \n");
        sql.append("                SI.STEP_ORDER, \n");
        sql.append("                SI.ATTACHMENT_GRP_VIEWABLE, \n");
        sql.append("                SI.STEP_ORDER_SUB, \n");
        sql.append("                SI.SN_SPEC_INSTRUCTIONS_PK, \n");
        sql.append("                SI.PART_REVISION \n");
        sql.append(" FROM SN_TRANS_SPEC_INST_REL SREL \n");
        sql.append(" LEFT JOIN SN_SPEC_INSTRUCTIONS SI \n");
        sql.append(" ON (    SI.SPEC_INST_SN = SREL.SPEC_INST_SN \n");
        sql.append(" AND SI.SPEC_INST_REV = SREL.SPEC_INST_REV \n");
        sql.append(" AND SI.BUSINESS_UNIT = SREL.ORG_BUSINESS_UNIT) \n");
        sql.append(" LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT SIEXT \n");
        sql.append(" ON (    SIEXT.SPEC_INST_SN = SREL.SPEC_INST_SN \n");
        sql.append(" AND SIEXT.SPEC_INST_REV = SREL.SPEC_INST_REV \n");
        sql.append(" AND SIEXT.BUSINESS_UNIT = SREL.ORG_BUSINESS_UNIT) \n");
        sql.append(" WHERE SREL.SNSN = :snSn AND SREL.REVISION = :rev AND SREL.BUSINESS_UNIT = :businessUnit \n");

        /*If plan number and plan revision comes as null on the parameter, we should then skip adding the plan number condition
        rather than imposing an equal zero condition */
//        if (isNull(planNumber)) {
//            sql.append(" AND SIEXT.PLAN_NUMBER = 0 \n" );
//        }
        if(!isNull(planNumber)) {
            sql.append(" AND SIEXT.PLAN_NUMBER = :planNumber \n");
        }

//        if (isNull(planRevision)) {
//            sql.append(" AND SIEXT.PLAN_REVISION = 0 \n" );
//        }
        if(!isNull(planRevision)) {
            sql.append(" AND SIEXT.PLAN_REVISION = :planRevision \n" );
        }
        sql.append(" ORDER BY SI.SPEC_INST_ORDER \n" );

        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter( "snSn", req.getSnsn() );
        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "rev", req.getRevision() );
        if (!isNull(planNumber)) {
            query.setParameter("planNumber", planNumber);
        }
        if (!isNull(planRevision)) {
            query.setParameter("planRevision", planRevision);
        }
        List<Object[]> result = query.list();
        for ( Object[] temp : result ) {
            SnSpecInstructions inst = new SnSpecInstructions();
            if ( temp[0] != null ) {
                inst.setSpecInstSn(((Number) temp[0]).longValue());
            }
            if ( temp[1] != null ) {
                inst.setSpecInstRev(((Number) temp[1]).longValue());
            }
            inst.setPartNumber( (String) temp[2] );
            inst.setOperationCode( (String) temp[3] );

            Number tmpNumValue = (Number) temp[4];
            if ( tmpNumValue != null ) {
                inst.setSpecInstOrder( tmpNumValue.longValue() );
            }

            tmpNumValue = (Number) temp[5];
            if ( tmpNumValue != null ) {
                inst.setSpecInstMtsn( tmpNumValue.longValue() );
            }
            if ( temp[6] != null ) {
                inst.setAttachmentGrp(((Number) temp[6]).longValue());
            }

            if ( temp[7] != null ) {
                inst.setDateModified( (Date) temp[7] );
            }

            inst.setWhoModified( (String) temp[8] );
            inst.setRStatus( (String) temp[9] );
            inst.setBusinessUnit( (String) temp[10] );
            inst.setRouteCode( (String) temp[11] );
            inst.setWorkOrder( (String) temp[12] );

            tmpNumValue = (Number) temp[13];
            if ( tmpNumValue != null ) {
                inst.setStepOrder( tmpNumValue.longValue() );
            }
            if ( temp[14] != null ) {
                inst.setAttachmentGrpViewable(((Number) temp[14]).longValue());
            }

            tmpNumValue = (Number) temp[15];
            if ( tmpNumValue != null ) {
                inst.setStepOrderSub( tmpNumValue.longValue() );
            }
            if ( temp[16] != null ) {
                inst.setSnSpecInstructionsPk(((Number) temp[16]).longValue());
            }
            inst.setPartRevision( (String) temp[17] );
            response.add( inst );
        }
        return response;
    }

    /**
     * Find work order list with pagination support
     * 
     * @param bu Business unit
     * @param customer Customer ID
     * @param criteria List of SQL criteria
     * @param joins List of SQL joins
     * @param dates Map of date parameters
     * @param skipRows Number of rows to skip for pagination
     * @param takeRows Number of rows to take for pagination
     * @param isSupplierRestricted Whether supplier is restricted
     * @param supplierSiteCodeMap Map of supplier site codes
     * @param activeBySiteCode Whether active by site code
     * @param sortOptions List of sort options
     * @param filterCriteria Additional filter conditions
     * @return Pair with total count and list of work orders
     */
    public Pair<Long, List<SFEWorkOrderDTO>> findWorkOrderListWithPagination(String bu, String customer, List<String> criteria, 
                                                     List<String> joins, Map<String, Date> dates, 
                                                     Long skipRows, Long takeRows, boolean isSupplierRestricted, 
                                                     Map<String, Set<String>> supplierSiteCodeMap, boolean activeBySiteCode,
                                                     ArrayList<Pair<String, String>> sortOptions, ParameterizedFilter filterCriteria) {
        List<SFEWorkOrderDTO> response = new ArrayList<>();
        Long totalCount = 0L;
        String lockString = "";
        String filterString = filterCriteria != null ? filterCriteria.getFilterString() : "";
        Map<String, Object> filterParams = filterCriteria != null ? filterCriteria.getParameters() : new HashMap<>();
        
        // Create a list with just the single business unit
        List<String> buList = new ArrayList<>();
        buList.add(bu);
        
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = " WITH (NOLOCK) ";
        }

        StringBuilder sqlBuilder = new StringBuilder(8192);
        
        // Add Common Table Expressions (CTEs) for more complex queries
        sqlBuilder.append("WITH ");
        
        // Add CTE for Business Units
        CteQueryResponseDTO businessUnitsCTE = paginationUtilDAO.getBusinessUnitsCTE("BusinessUnits", lockString);
        sqlBuilder.append(businessUnitsCTE.getQueryString() + ",");
        
        // Add the main query as a CTE
        sqlBuilder.append("FinalResults AS (");
        
        // Build the main select query
        if (joins.isEmpty()) {
            sqlBuilder.append("SELECT ");
        } else {
            sqlBuilder.append("SELECT DISTINCT ");
        }
        
        // Add all columns from the original findWorkOrderList method
        sqlBuilder.append("G_WORK_ORDERS.WORK_ORDER, \n");
        sqlBuilder.append("G_WORK_ORDERS.PART_NUMBER, \n");
        sqlBuilder.append("G_WORK_ORDERS.ADDDATE, \n");
        sqlBuilder.append("G_WORK_ORDERS.SUBJOB_NUM, \n");
        sqlBuilder.append("G_WORK_ORDERS.JOBDATE, \n");
        sqlBuilder.append("G_WORK_ORDERS.PROJECT, \n");
        sqlBuilder.append("G_WORK_ORDERS.ORDER_QTY, \n");
        sqlBuilder.append("G_WORK_ORDERS.PART_REVISION, \n");
        sqlBuilder.append("G_WORK_ORDERS.PLANNER, \n");
        sqlBuilder.append("G_WORK_ORDERS.SCH_COMPLETE_DATE, \n");
        sqlBuilder.append("G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED, \n");
        sqlBuilder.append("G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED, \n");
        sqlBuilder.append("G_WORK_ORDERS.CUSTOMER_ID, \n");
        sqlBuilder.append("G_WORK_ORDERS.WO_PRIORITY, \n");
        sqlBuilder.append("G_WORK_ORDERS.WO_OFFSET, \n");
        sqlBuilder.append("G_WORK_ORDERS.WORK_ORDER_TYPE, \n");
        sqlBuilder.append("G_WORK_ORDERS.BUSINESS_UNIT, \n");
        sqlBuilder.append("G_WORK_ORDERS.WORK_SUPERVISOR, \n");
        sqlBuilder.append("G_WORK_ORDERS.ROUTE_TYPE, \n");
        sqlBuilder.append("G_WORK_ORDERS.ROUTE_RELEASED, \n");
        sqlBuilder.append("G_WORK_ORDERS.ACCT_CLASS_CODE, \n");
        sqlBuilder.append("G_WORK_ORDERS.TEMPLATE_ROUTING_SEQ_ID_USED, \n");
        sqlBuilder.append("G_WORK_ORDERS.CONTRACT, \n");
        sqlBuilder.append("G_WORK_ORDERS.PRODUCT_GROUP, \n");
        sqlBuilder.append("G_WORK_ORDERS.PRODUCT_SUBGROUP, \n");
        sqlBuilder.append("G_WORK_ORDERS.FRACAS_IDENTIFIER, \n");
        sqlBuilder.append("G_WORK_ORDERS.WAREHOUSE, \n");
        sqlBuilder.append("G_WORK_ORDERS.FACTORY_CODE, \n");
        sqlBuilder.append("G_ITEM_MASTER.PART_DESC,  \n");
        sqlBuilder.append("G_ITEM_MASTER.DRAWING_NUMBER,  \n");
        sqlBuilder.append("G_ITEM_MASTER.UNIT_OF_MEASURE,  \n");
        sqlBuilder.append("G_ITEM_MASTER.PART_CRITICALITY_CODE,  \n");
        sqlBuilder.append("G_ITEM_MASTER.MSL_LEVEL,  \n");
        sqlBuilder.append("G_ITEM_MASTER.MODEL_NUMBER,  \n");
        sqlBuilder.append("G_ITEM_MASTER.COMM_REF_NUM,  \n");
        sqlBuilder.append("G_ITEM_MASTER.PART_BUYER,  \n");
        sqlBuilder.append("G_ITEM_MASTER.PART_FAMILY,  \n");
        sqlBuilder.append("G_PROJECT.PRIORITY_RATING, \n");
        sqlBuilder.append("G_WORK_ORDERS.ATTACHMENT_GRP, \n");
        sqlBuilder.append("G_WORK_ORDERS.LOT_CODE, ");
        sqlBuilder.append("G_WORK_ORDERS.PROJECT_ID, ");
        sqlBuilder.append("G_WORK_ORDERS.TASK_ID, ");
        sqlBuilder.append("G_WORK_ORDERS.PLANNING_GROUP, ");
        sqlBuilder.append("G_WORK_ORDERS.HOST_ORGANIZATION, \n");
        sqlBuilder.append("G_WORK_ORDERS.PLAN_NUMBER, \n");
        sqlBuilder.append("G_WORK_ORDERS.PLAN_REVISION, \n");
        sqlBuilder.append("G_WORK_ORDERS.ROUTE_NUMBER, \n");
        sqlBuilder.append("(SELECT COUNT(DISTINCT SERIALNUM) \n");
        sqlBuilder.append(" FROM G_SERIAL_ASSIGN \n");
        sqlBuilder.append(" WHERE G_SERIAL_ASSIGN.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
        sqlBuilder.append(" AND G_SERIAL_ASSIGN.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT\n");
        sqlBuilder.append(") WO_SERIAL_COUNT,  \n");
        sqlBuilder.append("G_ITEM_MASTER.TRACE_BY_SERIAL_NUMBER, \n");
        sqlBuilder.append("G_WORK_ORDERS.G_WORK_ORDERS_PK \n");
        
        // From clause
        sqlBuilder.append("FROM G_WORK_ORDERS \n");
        for (String join : joins) {
            sqlBuilder.append(join);
            sqlBuilder.append(" \n");
        }
        
        // Add joins from original method
        sqlBuilder.append("LEFT JOIN G_PROJECT \n");
        sqlBuilder.append("ON G_WORK_ORDERS.PROJECT IS NOT NULL AND G_PROJECT.R_STATUS = 'A' \n");
        sqlBuilder.append("AND G_WORK_ORDERS.PROJECT = G_PROJECT.PROJECT AND G_WORK_ORDERS.BUSINESS_UNIT = G_PROJECT.BUSINESS_UNIT \n");
        
        sqlBuilder.append("LEFT JOIN G_ITEM_MASTER \n");
        sqlBuilder.append("ON G_WORK_ORDERS.PART_NUMBER IS NOT NULL AND G_ITEM_MASTER.R_STATUS = 'A' \n");
        sqlBuilder.append("AND G_WORK_ORDERS.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND G_WORK_ORDERS.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT \n");
        
        if (isSupplierRestricted) {
            sqlBuilder.append(utilDAO.joinWihPoLineOnPartNumber("G_WORK_ORDERS").toString());
        }
        
        // Where clause
        sqlBuilder.append("WHERE G_WORK_ORDERS.R_STATUS = 'A' \n");
        sqlBuilder.append("AND G_WORK_ORDERS.BUSINESS_UNIT = :businessUnit \n");
        
        if (customer != null && !customer.isEmpty()) {
            sqlBuilder.append("AND G_WORK_ORDERS.CUSTOMER_ID = :customerId \n");
        }
        
        // Add all criteria
        for (String line : criteria) {
            sqlBuilder.append("AND ");
            sqlBuilder.append(line);
            sqlBuilder.append(" \n");
        }
        
        // Add supplier restriction if needed
        if (isSupplierRestricted) {
            sqlBuilder.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "RI_PO", "SUPPLIER", "SITE_CODE", activeBySiteCode));
        }
        
        // Add additional filter if provided
        if (filterString != null && !filterString.isEmpty()) {
            // Fix for WO.WORK_ORDER reference - replace with G_WORK_ORDERS.WORK_ORDER
          //  String correctedFilter = filterString.replace("WO.WORK_ORDER", "G_WORK_ORDERS.WORK_ORDER");
            sqlBuilder.append("AND ");
            sqlBuilder.append(filterString);
            sqlBuilder.append(" \n");
        }
        
        // Close the CTE
        sqlBuilder.append(") \n");
        
        // Build the final query to get paginated results
        sqlBuilder.append("SELECT FinalResults.*, COUNT(*) OVER() AS TOTAL_COUNT FROM FinalResults \n");
        
        // Add sorting
        if (sortOptions != null && !sortOptions.isEmpty()) {
            sqlBuilder.append("ORDER BY ");
            boolean firstSort = true;
            for (Pair<String, String> sortOption : sortOptions) {
                String columnName = sortOption.getLeft();
                String sortOrder = sortOption.getRight();
                
                Map<String, String> columnInfo = com.tiptech.tipqadatamodel.enums.WorkOrderFindFromColumns.getMappedColumn(columnName);
                
                if (columnInfo != null) {
                    if (!firstSort) {
                        sqlBuilder.append(", ");
                    }
                    
                    // When working with a CTE, we should use the column name without the table prefix
                    String dbColumn = columnInfo.get("columnName1");
                    String columnExpression = dbColumn;
                    
                    // Bug 2441819: Apply case-insensitive sorting for string columns when dataType is available
                    if ("string".equals(columnInfo.get("dataType"))) {
                        // Handle NULL values properly in case-insensitive sorting
                        columnExpression = "UPPER(COALESCE(" + dbColumn + ", ''))";
                    }
                    
                    // Just use the column name directly since we're selecting from FinalResults
                    sqlBuilder.append(columnExpression).append(" ").append(sortOrder);
                    
                    // Add Oracle-specific NULL handling to match SQL Server behavior
                    if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                        if ("ASC".equalsIgnoreCase(sortOrder)) {
                            sqlBuilder.append(" NULLS FIRST");  // Blanks first in ascending
                        } else {
                            sqlBuilder.append(" NULLS LAST");   // Blanks last in descending  
                        }
                    }
                    firstSort = false;
                }
            }
            
            if (firstSort) {
                // Default sorting if no valid sort options found - use PK for consistent newest-to-oldest order
                sqlBuilder.append("G_WORK_ORDERS_PK DESC");
            }
        } else {
            // Default sorting - use PK for consistent newest-to-oldest order (PK is now in FinalResults)
            sqlBuilder.append("ORDER BY G_WORK_ORDERS_PK DESC");
        }
        
        // Create the query and set parameters
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sqlBuilder.toString());
        // Apply pagination via Hibernate so the correct dialect-specific SQL is
        // generated for both Oracle and SQL Server (avoids named-parameter binding
        // failures on Oracle when parameters appear inside OFFSET/FETCH clauses).
        query.setFirstResult(skipRows.intValue());
        if (takeRows > 0) {
            query.setMaxResults(takeRows.intValue());
        }
        // Set the buList parameter for the CTE
        query.setParameterList("buList", buList);
        
        query.setParameter("businessUnit", bu);
        if (customer != null && !customer.isEmpty()) {
            query.setParameter("customerId", customer);
        }
        
        for (String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }
        
        // Execute the query
        List<Object[]> resultList = query.list();
        
        // Process the results
        for (Object[] item : resultList) {
            if (item.length > 0 && item[50] != null) {
                totalCount = Long.parseLong(item[50].toString());
            }
            
            SFEWorkOrderDTO dto = new SFEWorkOrderDTO();
            dto.setWorkOrder((String) item[0]);
            dto.setPartNumber((String) item[1]);
            dto.setAdddate((Date) item[2]);
            dto.setSubjobNum((String) item[3]);
            dto.setJobdate((Date) item[4]);
            dto.setProject((String) item[5]);
            dto.setOrderQty(item[6] != null ? new BigDecimal(((Number) item[6]).toString()) : BigDecimal.ZERO);
            dto.setPartRevision((String) item[7]);
            dto.setPlanner((String) item[8]);
            dto.setSchCompleteDate((Date) item[9]);
            dto.setTemplateRouteCodeUsed((String) item[10]);
            if (item[11] != null) {
                dto.setTemplateRouteRevUsed(((BigDecimal) item[11]).longValue());
            }
            dto.setCustomerId((String) item[12]);
            if (item[13] != null) {
                dto.setWoPriority(((BigDecimal) item[13]).longValue());
            }
            dto.setWoOffset((BigDecimal) item[14]);
            dto.setWorkOrderType((String) item[15]);
            dto.setBusinessUnit((String) item[16]);
            dto.setWorkSupervisor((String) item[17]);
            dto.setRouteType((String) item[18]);
            dto.setRouteReleased((String) item[19]);
            dto.setAcctClassCode((String) item[20]);
            if (item[21] != null) {
                dto.setTemplateRoutingSeqIdUsed(((BigDecimal) item[21]).longValue());
            }
            dto.setContract((String) item[22]);
            dto.setProductGroup((String) item[23]);
            dto.setProductSubgroup((String) item[24]);
            dto.setFracasIdentifier((String) item[25]);
            dto.setWarehouse((String) item[26]);
            dto.setFactoryCode((String) item[27]);
            dto.setPartDesc((String) item[28]);
            dto.setDrawingNumber((String) item[29]);
            dto.setUnitOfMeasure((String) item[30]);
            dto.setPartCriticalityCode((String) item[31]);
            dto.setMoistureSensitivityLevel((String) item[32]);
            dto.setModelNumber((String) item[33]);
            dto.setCommodityCode((String) item[34]);
            dto.setPartBuyer((String) item[35]);
            dto.setPartFamily((String) item[36]);
            dto.setPriorityRating((String) item[37]);
            dto.setAttachmentGrp(((BigDecimal) item[38]).longValue());
            dto.setLotCode((String) item[39]);
            if(item[40] != null) {
                dto.setProjectId(((BigDecimal) item[40]).longValue());
            }
            if(item[41] != null) {
                dto.setTaskId(((BigDecimal) item[41]).longValue());
            }
            dto.setPlanningGroup((String) item[42]);
            dto.setHostOrganization((String) item[43]);
            dto.setPlanNumber(item[44] == null ? 0L : ((BigDecimal) item[44]).longValue());
            dto.setPlanRevision(item[45] == null ? 0L : ((BigDecimal) item[45]).longValue());
            dto.setRouteNumber(item[46] == null ? 0L : ((BigDecimal) item[46]).longValue());
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                dto.setWoSerialCount(item[47] == null ? 0L : ((BigDecimal) item[47]).longValue());
            } else {
                dto.setWoSerialCount(item[47] == null ? 0L : ((Integer) item[47]).longValue());
            }
            dto.setTraceBySerialNumber(("T".equals(item[48]) || dto.getWoSerialCount() > 0 ) ? "T" : "F");
            
            response.add(dto);
        }
        
        return new Pair<>(totalCount, response);
    }

    public List<SFEWorkOrderDTO> findWorkOrderList (String bu, String customer, List<String> criteria, List<String> joins,
                                                    Map<String, Date> dates, int maxRecCnt, boolean isSupplierRestricted, Map<String, Set<String>> supplierSiteCodeMap, boolean activeBySiteCode) {
        List<SFEWorkOrderDTO> response = new ArrayList<>();

        StringBuilder sb = new StringBuilder( 4092 );

        if ( joins.isEmpty() ) {
            sb.append( "SELECT " );
        } else {
            sb.append( "SELECT DISTINCT " );
        }

//        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
//            sb.append( " TOP 1000 " );
//        }

        sb.append( "G_WORK_ORDERS.WORK_ORDER, \n" );
        sb.append( "G_WORK_ORDERS.PART_NUMBER, \n" );
        sb.append( "G_WORK_ORDERS.ADDDATE, \n" );
        sb.append( "G_WORK_ORDERS.SUBJOB_NUM, \n" );
        sb.append( "G_WORK_ORDERS.JOBDATE, \n" );
        sb.append( "G_WORK_ORDERS.PROJECT, \n" );
        sb.append( "G_WORK_ORDERS.ORDER_QTY, \n" );
        sb.append( "G_WORK_ORDERS.PART_REVISION, \n" );
        sb.append( "G_WORK_ORDERS.PLANNER, \n" );
        sb.append( "G_WORK_ORDERS.SCH_COMPLETE_DATE, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED, \n" );
        sb.append( "G_WORK_ORDERS.CUSTOMER_ID, \n" );
        sb.append( "G_WORK_ORDERS.WO_PRIORITY, \n" );
        sb.append( "G_WORK_ORDERS.WO_OFFSET, \n" );
        sb.append( "G_WORK_ORDERS.WORK_ORDER_TYPE, \n" );
        sb.append( "G_WORK_ORDERS.BUSINESS_UNIT, \n" );
        sb.append( "G_WORK_ORDERS.WORK_SUPERVISOR, \n" );
        sb.append( "G_WORK_ORDERS.ROUTE_TYPE, \n" );
        sb.append( "G_WORK_ORDERS.ROUTE_RELEASED, \n" );
        sb.append( "G_WORK_ORDERS.ACCT_CLASS_CODE, \n" );
        sb.append( "G_WORK_ORDERS.TEMPLATE_ROUTING_SEQ_ID_USED, \n" );

        sb.append( "G_WORK_ORDERS.CONTRACT, \n" );
        sb.append( "G_WORK_ORDERS.PRODUCT_GROUP, \n" );
        sb.append( "G_WORK_ORDERS.PRODUCT_SUBGROUP, \n" );
        sb.append( "G_WORK_ORDERS.FRACAS_IDENTIFIER, \n" );
        sb.append( "G_WORK_ORDERS.WAREHOUSE, \n" );
        sb.append( "G_WORK_ORDERS.FACTORY_CODE, \n" );
        sb.append( "G_ITEM_MASTER.PART_DESC,  \n" );
        sb.append( "G_ITEM_MASTER.DRAWING_NUMBER,  \n" );
        sb.append( "G_ITEM_MASTER.UNIT_OF_MEASURE,  \n" );
        sb.append( "G_ITEM_MASTER.PART_CRITICALITY_CODE,  \n" );
        sb.append( "G_ITEM_MASTER.MSL_LEVEL,  \n" );
        sb.append( "G_ITEM_MASTER.MODEL_NUMBER,  \n" );
        sb.append( "G_ITEM_MASTER.COMM_REF_NUM,  \n" );
        sb.append( "G_ITEM_MASTER.PART_BUYER,  \n" );
        sb.append( "G_ITEM_MASTER.PART_FAMILY,  \n" );
        sb.append( "G_PROJECT.PRIORITY_RATING, \n" );
        sb.append( "G_WORK_ORDERS.ATTACHMENT_GRP, \n" );
        sb.append( " G_WORK_ORDERS.LOT_CODE, ");
        sb.append( " G_WORK_ORDERS.PROJECT_ID, ");
        sb.append( " G_WORK_ORDERS.TASK_ID, ");
        sb.append( " G_WORK_ORDERS.PLANNING_GROUP, ");
        sb.append( " G_WORK_ORDERS.HOST_ORGANIZATION, \n");
        sb.append( " G_WORK_ORDERS.PLAN_NUMBER, \n");
        sb.append( " G_WORK_ORDERS.PLAN_REVISION, \n");
        sb.append( " G_WORK_ORDERS.ROUTE_NUMBER, \n");
        sb.append( "(SELECT COUNT(DISTINCT SERIALNUM) \n" );
        sb.append( " FROM G_SERIAL_ASSIGN \n" );
        sb.append( " WHERE G_SERIAL_ASSIGN.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n" );
        sb.append( " AND G_SERIAL_ASSIGN.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT\n" );
        sb.append( ") WO_SERIAL_COUNT,  \n" );
        sb.append( " G_ITEM_MASTER.TRACE_BY_SERIAL_NUMBER \n");
        sb.append( "FROM G_WORK_ORDERS \n" );
        for ( String join : joins ) {
            sb.append( join );
            sb.append( " \n" );
        }
        //Left Join with Contract table
        sb.append(" LEFT JOIN G_PROJECT \n");
        sb.append(" ON G_WORK_ORDERS.PROJECT IS NOT NULL AND G_PROJECT.R_STATUS = 'A' \n");
        sb.append(" AND G_WORK_ORDERS.PROJECT =  G_PROJECT.PROJECT AND G_WORK_ORDERS.BUSINESS_UNIT  = G_PROJECT.BUSINESS_UNIT \n");
        //Left Join with Item Master table
        sb.append(" LEFT JOIN G_ITEM_MASTER \n");
        sb.append(" ON G_WORK_ORDERS.PART_NUMBER IS NOT NULL AND G_ITEM_MASTER.R_STATUS = 'A' \n");
        sb.append(" AND G_WORK_ORDERS.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND G_WORK_ORDERS.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT \n");
        if(isSupplierRestricted) {
            sb.append(utilDAO.joinWihPoLineOnPartNumber("G_WORK_ORDERS").toString());
        }

        sb.append( "WHERE G_WORK_ORDERS.R_STATUS = 'A' \n" );
        sb.append( "AND G_WORK_ORDERS.BUSINESS_UNIT = :businessUnit \n" );

        if ( StringUtils.isNotEmpty( customer ) ) {
            sb.append( "AND G_WORK_ORDERS.CUSTOMER_ID = :customerId \n" );
        }
        for ( String line : criteria ) {
            sb.append( "AND " );
            sb.append( line );
            sb.append( " \n" );
        }
        if(isSupplierRestricted) {
            sb.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "RI_PO", "SUPPLIER", "SITE_CODE", activeBySiteCode));
        }
        sb.append( "ORDER BY G_WORK_ORDERS.WORK_ORDER \n" );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        if(maxRecCnt > 0) {
            query.setMaxResults(maxRecCnt + 1);
        }

        query.setParameter( "businessUnit", bu );
        if ( StringUtils.isNotEmpty( customer ) ) {
            query.setParameter( "customerId", customer );
        }
        for ( String key : dates.keySet() ) {
            query.setParameter( key, dates.get( key ) );
        }

        List<Object[]> qlist = query.list();

        for ( Object item[] : qlist ) {
            SFEWorkOrderDTO dto = new SFEWorkOrderDTO();
            dto.setWorkOrder( (String) item[0] );
            dto.setPartNumber( (String) item[1] );
            dto.setAdddate( (Date) item[2] );
            dto.setSubjobNum( (String) item[3] );
            dto.setJobdate( (Date) item[4] );
            dto.setProject( (String) item[5] );
            dto.setOrderQty( item[6] != null ? new BigDecimal( ( (Number) item[6] ).toString() ) : BigDecimal.ZERO );
            dto.setPartRevision( (String) item[7] );
            dto.setPlanner( (String) item[8] );
            dto.setSchCompleteDate( (Date) item[9] );
            dto.setTemplateRouteCodeUsed( (String) item[10] );
            if ( item[11] != null ) {
                dto.setTemplateRouteRevUsed( ( (BigDecimal) item[11] ).longValue() );
            }
            dto.setCustomerId( (String) item[12] );
            if ( item[13] != null ) {
                dto.setWoPriority( ( (BigDecimal) item[13] ).longValue() );
            }
            dto.setWoOffset( (BigDecimal) item[14] );
            dto.setWorkOrderType( (String) item[15] );
            dto.setBusinessUnit( (String) item[16] );
            dto.setWorkSupervisor( (String) item[17] );
            dto.setRouteType( (String) item[18] );
            dto.setRouteReleased( (String) item[19] );
            dto.setAcctClassCode( (String) item[20] );
            if ( item[21] != null ) {
                dto.setTemplateRoutingSeqIdUsed( ( (BigDecimal) item[21] ).longValue() );
            }
            dto.setContract( (String) item[22] );
            dto.setProductGroup( (String) item[23] );
            dto.setProductSubgroup( (String) item[24] );
            dto.setFracasIdentifier( (String) item[25] );
            dto.setWarehouse( (String) item[26] );
            dto.setFactoryCode( (String) item[27] );
            dto.setPartDesc( (String) item[28] );
            dto.setDrawingNumber( (String) item[29] );
            dto.setUnitOfMeasure( (String) item[30] );
            dto.setPartCriticalityCode( (String) item[31] );
            dto.setMoistureSensitivityLevel( (String) item[32] );
            dto.setModelNumber( (String) item[33] );
            dto.setCommodityCode( (String) item[34] );
            dto.setPartBuyer( (String) item[35] );
            dto.setPartFamily( (String) item[36] );
            dto.setPriorityRating( (String) item[37] );
            dto.setAttachmentGrp(( (BigDecimal) item[38] ).longValue() );
            dto.setLotCode((String) item[39]);
            if(item[40] != null) {
                dto.setProjectId(( (BigDecimal) item[40] ).longValue() );
            }
            if(item[41] != null) {
                dto.setTaskId(( (BigDecimal) item[41] ).longValue() );
            }
            dto.setPlanningGroup((String) item[42]);
            dto.setHostOrganization((String) item[43]);
            dto.setPlanNumber(item[44] == null ? 0L : ((BigDecimal) item[44]).longValue());
            dto.setPlanRevision(item[45] == null ? 0L : ((BigDecimal) item[45]).longValue());
            dto.setRouteNumber(item[46] == null ? 0L : ((BigDecimal) item[46]).longValue());
            if ( ConnectionStats.USED_DATABASE.equals( ConnectionStats.SUPPORTED_DATABASES.ORACLE ) ) {
                dto.setWoSerialCount(item[47] == null ? 0L : ((BigDecimal) item[47]).longValue());
            } else {
                dto.setWoSerialCount(item[47] == null ? 0L : ((Integer) item[47]).longValue());
            }
            dto.setTraceBySerialNumber(("T".equals(item[48]) || dto.getWoSerialCount() > 0 )? "T" : "F");
            response.add( dto );
        }

        return response;
    }

    public long getMinStepSn(String workOrder, String operationCode, long stepOrder, long subStepOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getMinStepSn(session, workOrder, operationCode, stepOrder, subStepOrder, businessUnit);
    }

    public long getMinStepSn (Session session, String workOrder, String operationCode, long stepOrder, long subStepOrder, String businessUnit ) {
        StringBuilder sql = new StringBuilder( 512 );
        sql.append( "SELECT MIN(STEP_SN)\n"
                + "FROM G_WORK_ORDER_OPERATION_STEPS "+getNolockString()
                + "WHERE WORK_ORDER       = :workOrder\n"
                + "AND OPERATION_CODE = :operationCode\n"
                + "AND STEP_ORDER       = :stepOrder\n"
                + "AND STEP_ORDER_SUB   = :subStepOrder\n"
                + "AND BUSINESS_UNIT    = :businessUnit" );
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter( "workOrder", workOrder );
        query.setParameter( "operationCode", operationCode );
        query.setParameter( "stepOrder", stepOrder );
        query.setParameter( "subStepOrder", subStepOrder );
        query.setParameter( "businessUnit", businessUnit );

        Object result = query.uniqueResult();

        long value = isNull(result) ? 0L : ((Number) query.uniqueResult()).longValue();
        return value;
    }

    public GWorkOrderOperationSteps getOperationSteps ( Session session, long stepSn, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "stepSn", stepSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        // Object temp = cr.uniqueResult();
        // GWorkOrderOperationSteps sfeOperationSteps = (GWorkOrderOperationSteps) temp;
        GWorkOrderOperationSteps sfeOperationSteps = querySingle(session, GWorkOrderOperationSteps.class, conditions);
        return sfeOperationSteps;
    }

    public GWorkOrderOperationSteps getOperationSteps ( long stepSn, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        return getOperationSteps(session, stepSn, businessUnit);
    }


    public void updateOperationStepsStepSN ( Long stepSn, long stepOrderSn, long attachmentGrp, String businessUnit ) {
        StringBuilder sql = new StringBuilder( 512 );
        sql.append( "UPDATE G_WORK_ORDER_OPERATION_STEPS \n"
                + " SET STEP_ORDER_MTSN = :orderSn \n"
                + " ,STEP_ORDER_ATTACHMENT_GRP = :attachmentGrp \n"
                + " WHERE STEP_SN = :stepSn AND BUSINESS_UNIT = :businessUnit" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter( "orderSn", stepOrderSn );
        query.setParameter( "attachmentGrp", attachmentGrp );
        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "stepSn", stepSn );
        query.executeUpdate();

    }

    public List<GWorkOrderOperationSteps> getToolList ( String operationCode, long stepOrder, long subStepOrder ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", subStepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));

        // Object temp = cr.list();
        // List<GWorkOrderOperationSteps> shopToolList = (List<GWorkOrderOperationSteps>) temp;
        List<GWorkOrderOperationSteps> shopToolList = queryList(GWorkOrderOperationSteps.class, conditions, session);
        return shopToolList;
    }

    public List<SnTransactionsDTO> getTransactionsHistory ( List<String> businessUnitList, String businessUnit, String partNumber, long stepOrder, long subStepOrder, String workOrder ) {
        List<SnTransactionsDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder( 4092 );
        sql.append( "   SELECT DISTINCT SN_TRANS_HIST.SERIALNUM,\n"
                + "         SN_TRANS_HIST.PART_NUMBER, \n"
                + "         SN_TRANS_HIST.OPERATION, \n"
                + "         SN_TRANS_HIST.OPDATETIME, \n"
                + "         SN_TRANS_HIST.OPERATOR, \n"
                + "         SN_TRANS_HIST.DEFECTNUM, \n"
                + "         SN_TRANS_HIST.COMPONENT, \n"
                + "         SN_TRANS_HIST.DESIGNATE, \n"
                + "         SN_TRANS_HIST.COMPVEND, \n"
                + "         SN_TRANS_HIST.TRANS_HIST_MTSN, \n"
                + "         SN_TRANS_HIST.OPERRESP, \n"
                + "         SN_TRANS_HIST.QUE_TIME_HRS, \n"
                + "         SN_TRANS_HIST.RETEST_INSP, \n"
                + "         SN_TRANS_HIST.DEFECT_QTY, \n"
                + "         SN_TRANS_HIST.NCSN, \n"
                + "         SN_TRANS_HIST.SNSN, \n"
                + "         SN_TRANS_HIST.FAILURE_SN, \n"
                + "         SN_TRANS_HIST.FAILURE_GROUPING, \n"
                + "         SN_TRANS_HIST.FAILURE_PARENT, \n"
                + "         SN_TRANS_HIST.ESS_SET_NUMBER, \n"
                + "         SN_TRANS_HIST.ESS_SET_POSITION, \n"
                + "         SN_TRANS_HIST.ESS_OCCURANCE_NUM, \n"
                + "         SN_TRANS_HIST.ESS_SESSION_SN, \n"
                + "         SN_TRANS_HIST.ESS_TESTDATE, \n"
                + "         SN_TRANS_HIST.DPM_COUNTED, \n"
                + "         SN_TRANS_HIST.ATTACHMENT_GRP, \n"
                + "         SN_TRANS_HIST.DEFECT_POPUP_SN, \n"
                + "         SN_TRANS_HIST.BUSINESS_UNIT, \n"
                + "         SN_TRANS_HIST.PART_REV, \n"
                + "         SN_TRANS_HIST.R_STATUS, \n"
                + "         SN_TRANS_HIST.WORK_ORDER, \n"
                + "         SN_TRANS_HIST.PREV_WORK_ORDER, \n"
                + "         SN_TRANS_HIST.NCNUMBER, \n"
                + "         SN_TRANS_HIST.NC_LETTER, \n"
                + "         SN_TRANS_HIST.LINE_QTY, \n"
                + "         SN_TRANS_HIST.WORK_CENTER, \n"
                + "         SN_TRANS_HIST.DATE_CODE, \n"
                + "         SN_TRANS_HIST.ACCEPTED, \n"
                + "         SN_TRANS_HIST.DATE_CODE_QUANTITY, \n"
                + "         SN_TRANS_HIST.LOT_CODE, \n"
                + "         SN_TRANS_HIST.REVISION, \n"
                + "         SN_TRANS_HIST.WHO_MODIFIED, \n"
                + "         SN_TRANS_HIST.DATE_MODIFIED, \n"
                + "         SN_TRANS_HIST.IS_TEXT_REVISED, \n"
                + "         SN_TRANS_HIST.IS_ATTACHMENT_REVISED, \n"
                + "         SN_TRANS_HIST.SN_POPUP_TYPE, \n"
                + "         SN_TRANS_HIST.CUSTOM_POP_REVISION, \n"
                + "         SN_TRANS_HIST.STORED_UID, \n"
                + "         SN_TRANS_HIST.RAW_UID, \n"
                + "         SN_TRANS_HIST.CONCATENATED_UID, \n"
                + "         SN_TRANS_HIST.STEP_ORDER, \n"
                + "         SN_TRANS_HIST.HEAT_CODE, \n"
                + "         SN_TRANS_HIST.SITE_CODE, \n"
                + "         SN_TRANS_HIST.FROM_HOST, \n"
                + "         SN_TRANS_HIST.HOST_MRP_TYPE, \n"
                + "         SN_TRANS_HIST.HOST_ORGANIZATION, \n"
                + "         SN_TRANS_HIST.HOST_LAST_IMPORT_DATE, \n"
                + "         SN_TRANS_HIST.TRACE_CODE, \n"
                + "         SN_TRANS_HIST.NEXT_OPERATION_STEP_ORDER, \n"
                + "         SN_TRANS_HIST.LOCATE_CODE, \n"
                + "         SN_TRANS_HIST.FACTORY_CODE, \n"
                + "         SN_TRANS_HIST.NEXT_OPERATION, \n"
                + "         SN_TRANS_HIST.INSPECT_PART_REVISION, \n"
                + "         SN_TRANS_HIST.STEP_ORDER_SUB, \n"
                + "         SN_TRANS_HIST.NEXT_OPERATION_STEP_ORDER_SUB, \n"
                + "         SN_TRANS_HIST.REWORK_STEP, \n"
                + "         SN_TRANS_HIST.UID_CONFIRMED, \n"
                + "         SN_TRANS_HIST.DATE_UID_CONFIRMED, \n"
                + "         SN_TRANS_HIST.WHO_UID_CONFIRMED, \n"
                + "         SN_TRANS_HIST.OP_CONTROL_INSPECTION, \n"
                + "         SN_TRANS_HIST.OP_CONTROL_MANUFACTURING, \n"
                + "         SN_TRANS_HIST.OP_CONTROL_OSP, \n"
                + "         SN_TRANS_HIST.SN_TRANS_HIST_PK, \n"
                + "         SN_TRANS_HIST.OPCODE_REVISION, \n"
                + "         SN_TRANS_HIST.OVERRIDE_BY, \n"
                + "         SN_TRANS_HIST.OVERRIDE_MTSN, \n"
                + "         SN_TRANS_HIST.OVERRIDE_ATTACHMENT_GRP, \n"
                + "         SN_TRANS_HIST.WORK_SHIFT, \n"
                + "         SN_TRANS_HIST.SUPERVISOR, \n"
                + "         SN_TRANS_HIST.COMMENTS_MTSN, \n"
                + "         G_WORK_ORDERS.PROJECT,\n"
                + "         G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED,\n"
                + "         G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED,\n"
                + "         G_WORK_ORDERS.PLANNER,\n"
                + "         G_WORK_ORDERS.JOBDATE,\n"
                + "         G_WORK_ORDERS.SCH_COMPLETE_DATE,\n"
                + "         G_WORK_ORDERS.WORK_ORDER_STATUS,\n"
                + "         (SELECT ITEM_TYPE\n"
                + "            FROM G_ITEM_MASTER\n"
                + "           WHERE     SN_TRANS_HIST.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER\n"
                + "                 AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList)))\n"
                + "             AS ITEM_TYPE,\n"
                + "         (SELECT NCNUMBER\n"
                + "            FROM NONCONFORM\n"
                + "           WHERE     SN_TRANS_HIST.NCSN = NONCONFORM.NCSN\n"
                + "                 AND (NONCONFORM.BUSINESS_UNIT IN (:businessUnitList)))\n"
                + "             AS GEN_NCNUMBER,\n"
                + "         (SELECT PRIORITY\n"
                + "            FROM SFE_PRIORITY\n"
                + "           WHERE     SN_TRANS_HIST.WORK_ORDER = SFE_PRIORITY.WORK_ORDER\n"
                + "                 AND (SFE_PRIORITY.BUSINESS_UNIT IN (:businessUnitList)))\n"
                + "             AS PRIORITY,\n"
                +"           SN_TRANS_HIST.BATCH_NUMBER,\n"
                +"           SFE_WORK_ORDER_GROUPS.GROUP_NUMBER, \n"
                +"           SN_TRANS_HIST.MFG_PCT_COMPLETE, \n"
                +"           SN_TRANS_HIST.NEXT_WORK_CENTER \n"
                + "    FROM SN_TRANS_HIST SN_TRANS_HIST\n"
                + "         LEFT JOIN G_WORK_ORDERS G_WORK_ORDERS\n"
                + "             ON     (SN_TRANS_HIST.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER)\n"
                + "                AND (G_WORK_ORDERS.BUSINESS_UNIT IN (:businessUnitList))\n"

                + "    LEFT JOIN G_WORK_ORDER_OPERATION_STEPS WOS "+getNolockString()
                + "          ON SN_TRANS_HIST.WORK_ORDER = WOS.WORK_ORDER\n"
                + "          AND SN_TRANS_HIST.OPERATION = WOS.OPERATION_CODE\n"
                + "          AND SN_TRANS_HIST.STEP_ORDER = WOS.STEP_ORDER\n"
                + "          AND SN_TRANS_HIST.STEP_ORDER_SUB = WOS.STEP_ORDER_SUB\n"
                + "          LEFT JOIN SFE_WORK_ORDER_GROUPS\n"
                + "          ON  (SFE_WORK_ORDER_GROUPS.SNSN = (\n"
                + "                  SELECT MIN(STEP_SN)\n"
                + "                  FROM G_WORK_ORDER_OPERATION_STEPS WOS_B "+getNolockString()
                + "                  WHERE WOS.WORK_ORDER = WOS_B.WORK_ORDER\n"
                + "                  AND WOS.OPERATION_CODE = WOS_B.OPERATION_CODE\n"
                + "                  AND WOS.STEP_ORDER = WOS_B.STEP_ORDER\n"
                + "                  AND WOS.STEP_ORDER_SUB = WOS_B.STEP_ORDER_SUB\n"
                + "                   AND WOS.BUSINESS_UNIT = WOS_B.BUSINESS_UNIT\n"
                + "                  ))\n"
                + "          AND(SN_TRANS_HIST.BATCH_NUMBER = SFE_WORK_ORDER_GROUPS.BATCH_NUMBER)\n"
                + "          AND(SN_TRANS_HIST.BUSINESS_UNIT = SFE_WORK_ORDER_GROUPS.BUSINESS_UNIT)\n"
                + "   WHERE     1 = 1\n"
                + "         AND (SN_TRANS_HIST.PART_NUMBER = :partNumber)\n"
                + "         AND (SN_TRANS_HIST.STEP_ORDER = :stepOrder)\n"
                + "         AND (SN_TRANS_HIST.STEP_ORDER_SUB = :subStepOrder)\n"
                + "         AND (SN_TRANS_HIST.WORK_ORDER = :workOrder)\n"
                + "         AND (SN_TRANS_HIST.BUSINESS_UNIT = :businessUnit)\n"
                + "         AND (SN_TRANS_HIST.R_STATUS = 'A')\n"
                + "ORDER BY SN_TRANS_HIST.SERIALNUM,\n"
                + "         SN_TRANS_HIST.PART_NUMBER,\n"
                + "         SN_TRANS_HIST.OPDATETIME \n" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameterList( "businessUnitList", businessUnitList );
        query.setParameter( "partNumber", partNumber );
        query.setParameter( "stepOrder", stepOrder );
        query.setParameter( "subStepOrder", subStepOrder );
        query.setParameter( "workOrder", workOrder );
        query.setParameter( "businessUnit", businessUnit );
        List<Object[]> qlist = query.list();
        for ( Object item[] : qlist ) {
            SnTransactionsDTO temp = new SnTransactionsDTO();

            temp.setSerialnum( (String) item[0] );
            temp.setPartNumber( (String) item[1] );
            temp.setOperation( (String) item[2] );
            temp.setOpdatetime( (Date) item[3] );
            temp.setOperator( (String) item[4] );
            temp.setDefectnum( (String) item[5] );
            temp.setComponent( (String) item[6] );
            temp.setDesignate( (String) item[7] );
            temp.setCompvend( (String) item[8] );
            temp.setTransHistMtsn( (Number) item[9] != null ? ( (Number) item[9] ).longValue() : null );
            temp.setOperresp( (String) item[10] );
            temp.setQueTimeHrs( (Number) item[11] != null ? ( (Number) item[11] ).longValue() : null );
            temp.setRetestInsp( (String) item[12] );
            temp.setDefectQty( (Number) item[13] != null ? ( (Number) item[13] ).longValue() : null );
            temp.setNcsn( (Number) item[14] != null ? ( (Number) item[14] ).longValue() : null );
            temp.setSnsn( ( (Number) item[15] ).longValue() );
            temp.setFailureSn( (Number) item[16] != null ? ( (Number) item[16] ).longValue() : null );
            temp.setFailureGrouping( (Number) item[17] != null ? ( (Number) item[17] ).longValue() : null );
            temp.setFailureParent( (Number) item[18] != null ? ( (Number) item[18] ).longValue() : null );
            temp.setEssSetNumber( (Number) item[19] != null ? ( (Number) item[19] ).longValue() : null );
            temp.setEssSetPosition( (Number) item[20] != null ? ( (Number) item[20] ).longValue() : null );
            if ( item[21] != null ) {
                temp.setEssOccuranceNum( ( (Number) item[21] ).longValue() );
            }
            if ( item[22] != null ) {
                temp.setEssSessionSn( ( (Number) item[22] ).longValue() );
            }
            temp.setEssTestdate( (Date) item[23] );
            temp.setDpmCounted( (String) item[24] );
            temp.setAttachmentGrp( ( (Number) item[25] ).longValue() );
            temp.setDefectPopupSn( ( (Number) item[26] ).longValue() );
            temp.setBusinessUnit( (String) item[27] );
            temp.setPartRev( (String) item[28] );
            temp.setRStatus( (String) item[29] );
            temp.setWorkOrder( (String) item[30] );
            temp.setPrevWorkOrder( (String) item[31] );
            temp.setNcnumber( (String) item[32] );
            temp.setNcLetter( (String) item[33] );
            temp.setLineQty( (Number) item[34] != null ? ( (Number) item[34] ).longValue() : null );
            temp.setWorkCenter( (String) item[35] );
            temp.setDateCode( (String) item[36] );
            temp.setAccepted( (String) item[37] );
            temp.setDateCodeQuantity( (Number) item[38] != null ? ( (Number) item[38] ).longValue() : null );
            temp.setLotCode( (String) item[39] );
            temp.setRevision( ( (Number) item[40] ).longValue() );
            temp.setWhoModified( (String) item[41] );
            temp.setDateModified( (Date) item[42] );
            temp.setIsTextRevised( (String) item[43] );
            temp.setIsAttachmentRevised( (String) item[44] );
            temp.setSnPopupType( (String) item[45] );
            temp.setCustomPopRevision( (Number) item[46] != null ? ( (Number) item[46] ).longValue() : null );
            temp.setStoredUid( (String) item[47] );
            temp.setRawUid( (String) item[48] );
            temp.setConcatenatedUid( (String) item[49] );
            temp.setStepOrder( (Number) item[50] != null ? ( (Number) item[50] ).longValue() : null );
            temp.setHeatCode( (String) item[51] );
            temp.setSiteCode( (String) item[52] );
            temp.setFromHost( (String) item[53] );
            temp.setHostMrpType( (String) item[54] );
            temp.setHostOrganization( (String) item[55] );
            temp.setHostLastImportDate( (Date) item[56] );
            temp.setTraceCode( (String) item[57] );
            temp.setNextOperationStepOrder( (Number) item[58] != null ? ( (Number) item[58] ).longValue() : null );
            temp.setLocateCode( (String) item[59] );
            temp.setFactoryCode( (String) item[60] );
            temp.setNextOperation( (String) item[61] );
            temp.setInspectPartRevision( (String) item[62] );
            temp.setStepOrderSub( ( (Number) item[63] ).longValue() );
            temp.setNextOperationStepOrderSub( (Number) item[64] != null ? ( (Number) item[64] ).longValue() : null );
            temp.setReworkStep( (String) item[65] );
            temp.setUidConfirmed( (String) item[66] );
            temp.setDateUidConfirmed( (Date) item[67] );
            temp.setWhoUidConfirmed( (String) item[68] );
            temp.setOpControlInspection( (String) item[69] );
            temp.setOpControlManufacturing( (String) item[70] );
            temp.setOpControlOsp( (String) item[71] );
            temp.setSnTransHistPk( ( (Number) item[72] ).longValue() );
            temp.setOpcodeRevision( ( (Number) item[73] ).longValue() );
            temp.setOverrideBy( (String) item[74] );
            if ( item[75] != null ) {
                temp.setOverrideMtsn( ( (Number) item[75] ).longValue() );
            }
            if ( item[76] != null ) {
                temp.setOverrideAttachmentGrp( ( (Number) item[76] ).longValue() );
            }
            temp.setWorkShift((String) item[77]);
            temp.setProject( (String) item[80] );
            temp.setTemplateRouteCodeUsed( (String) item[81] );
            if ( item[82] != null ) {
                temp.setTemplateRouteRevUsed( ( (Number) item[82] ).longValue() );
            }
            temp.setPlanner( (String) item[83] );
            temp.setJobDate( (Date) item[84] );
            temp.setSchCompleteDate( (Date) item[85] );
            temp.setWorkOrderStatus( (String) item[86] );
            temp.setItemType( (String) item[87] );
            temp.setGenNcNumber( (String) item[88] );
            temp.setPriority( (String) item[89] );
            temp.setBatchNumber((String) item[90]);
            temp.setGroupNumber((String) item[91]);
            if ( item[92] != null ) {
                temp.setMfgPercentageCmplt( ( (Number) item[92] ).longValue() );
            } else {
                temp.setMfgPercentageCmplt(0L);
            }
            temp.setNextWorkCenter((String) item[93]);
            response.add( temp );
        }

        return response;
    }

    public List<String> checkOpenNcPerSerialList ( List<String> businessUnitList, List<String> serialNumbers, String workOrder ) {
        StringBuilder sql = new StringBuilder( 4092 );
        sql.append( "SELECT DISTINCT NC_SERIAL_MASTER.SN \n"
                + "FROM NONCONFORM , NC_SERIAL_MASTER \n"
                + "WHERE NONCONFORM.WORK_ORDER = :workOrder \n"
                + "AND NONCONFORM.NCSN = NC_SERIAL_MASTER.NCSN \n"
                + "AND NONCONFORM.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT \n"
                + "AND (NONCONFORM.NC_STATUS <> 'VD') \n"
                + "AND (NONCONFORM.NC_STATUS <> 'CLS') \n"
                + "AND (NONCONFORM.BUSINESS_UNIT IN (:businessUnitList)) \n"
                + "AND NC_SERIAL_MASTER.SN IN (:serialNumbers) \n" );
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameterList( "businessUnitList", businessUnitList );
        query.setParameterList( "serialNumbers", serialNumbers );
        query.setParameter( "workOrder", workOrder );
        List<String> qlist = query.list();
        return qlist;
    }

    public List<SnTransCurr> checkSnNextStep ( List<String> businessUnitList, List<String> serialNumbers, String workOrder ) {
        if(serialNumbers.isEmpty()) {
            return new ArrayList<>();
        }
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "serialnum", serialNumbers));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));

        List<SnTransCurr> snList = queryList(SnTransCurr.class, conditions, session);
        return snList;
    }
    
    public List<SnTransCurrAudit> getSnTransCurrHistory (String businessUnit, List<String> serialNumbers, String workOrder ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        if(serialNumbers.size() > 0) {
            conditions.add(new QueryCondition(ConditionType.IN, "serialnum", serialNumbers));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));

        List<SnTransCurrAudit> records = queryList(SnTransCurrAudit.class, conditions, orders, session);
        return records;
    }

    public List<GSkillLevelOverride> getOverriddedSkill( String businessUnitList, String modLinkFrom, long modLinkPk, String overriddenFor ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT\n"
                + "     MOD_LINK_FROM,\n"
                + "     MOD_LINK_PK,\n"
                + "     MOD_LINK_REV,\n"
                + "     OVERRIDE_MTSN,\n"
                + "     OVERRIDE_ATTACHMENT_GRP,\n"
                + "     WHO_APPROVED,\n"
                + "     OVERRIDDEN_FOR,\n"
                + "     DATE_APPROVED,\n"
                + "     BUSINESS_UNIT\n"
                + " FROM G_SKILL_LEVEL_OVERRIDE\n"
                + " WHERE  \n"
                + "     BUSINESS_UNIT = :businessUnit\n"
                + " AND MOD_LINK_PK = :modLinkPk\n"
                + " AND MOD_LINK_FROM = :modLinkFrom\n");
        if (!isNullorEmpty(overriddenFor)) {
            sql.append(" AND OVERRIDDEN_FOR = :overriddenFor\n");
        }
        sql.append(" ORDER BY DATE_APPROVED DESC\n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnitList);
        query.setParameter("modLinkPk", modLinkPk);
        query.setParameter("modLinkFrom", modLinkFrom);

        if (!isNullorEmpty(overriddenFor)) {
            query.setParameter("overriddenFor", overriddenFor);
        }

        List<Object[]> objects = query.list();
        List<GSkillLevelOverride> results = new ArrayList<>();

        for(Object[] object : objects) {
            GSkillLevelOverride result = new GSkillLevelOverride();
            result.setModLinkFrom((String)object[0]);
            result.setModLinkPk(!isNull(object[1]) ? ((Number)object[1]).longValue() : 0);
            result.setModLinkRev(!isNull(object[2]) ? ((Number)object[2]).longValue() : 0);
            result.setOverrideMtsn(!isNull(object[3]) ? ((Number)object[3]).longValue() : 0);
            result.setOverrideAttachmentGrp(!isNull(object[4]) ? ((Number)object[4]).longValue() : 0);
            result.setWhoApproved((String)object[5]);
            result.setOverriddenFor((String)object[6]);
            result.setDateApproved((Date)object[7]);
            result.setBusinessUnit((String)object[8]);
            results.add(result);
        }

        return results;
    }

    public List<GSkillLevelOverride> getOverriddedSkillbyDate( String businessUnitList, String modLinkFrom, long modLinkPk, String overriddenFor, Date currentDate ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT\n"
                + "     MOD_LINK_FROM,\n"
                + "     MOD_LINK_PK,\n"
                + "     MOD_LINK_REV,\n"
                + "     OVERRIDE_MTSN,\n"
                + "     OVERRIDE_ATTACHMENT_GRP,\n"
                + "     WHO_APPROVED,\n"
                + "     OVERRIDDEN_FOR,\n"
                + "     DATE_APPROVED,\n"
                + "     BUSINESS_UNIT\n"
                + " FROM G_SKILL_LEVEL_OVERRIDE\n"
                + " WHERE  \n"
                + "     BUSINESS_UNIT = :businessUnit\n"
                + " AND MOD_LINK_PK = :modLinkPk\n"
                + " AND MOD_LINK_FROM = :modLinkFrom\n"
                + " AND (DATE_APPROVED >= :currentDate)\n");
        if (!isNullorEmpty(overriddenFor)) {
            sql.append(" AND OVERRIDDEN_FOR = :overriddenFor\n");
        }
        sql.append(" ORDER BY DATE_APPROVED DESC\n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnitList);
        query.setParameter("modLinkPk", modLinkPk);
        query.setParameter("modLinkFrom", modLinkFrom);
        query.setParameter("currentDate", currentDate);

        if (!isNullorEmpty(overriddenFor)) {
            query.setParameter("overriddenFor", overriddenFor);
        }

        List<Object[]> objects = query.list();
        List<GSkillLevelOverride> results = new ArrayList<>();

        for(Object[] object : objects) {
            GSkillLevelOverride result = new GSkillLevelOverride();
            result.setModLinkFrom((String)object[0]);
            result.setModLinkPk(!isNull(object[1]) ? ((Number)object[1]).longValue() : 0);
            result.setModLinkRev(!isNull(object[2]) ? ((Number)object[2]).longValue() : 0);
            result.setOverrideMtsn(!isNull(object[3]) ? ((Number)object[3]).longValue() : 0);
            result.setOverrideAttachmentGrp(!isNull(object[4]) ? ((Number)object[4]).longValue() : 0);
            result.setWhoApproved((String)object[5]);
            result.setOverriddenFor((String)object[6]);
            result.setDateApproved((Date)object[7]);
            result.setBusinessUnit((String)object[8]);
            results.add(result);
        }

        return results;
    }

    public List<SfeWitnessTrans> getWitnessOpStepTransListForWitness ( String workOrder, String businessUnit, String operationCode, Long stepOrder, Long stepOrderSub, List<String> serialNums, String whoWitnessed ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder, "sfeWitnessTransId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "sfeWitnessTransId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode, "sfeWitnessTransId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder, "sfeWitnessTransId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub, "sfeWitnessTransId"));
        if ( serialNums == null || serialNums.isEmpty() ) {
            conditions.add(new QueryCondition(ConditionType.EQ, "serialNum", "N/A", "sfeWitnessTransId"));
        } else {
            conditions.add(new QueryCondition(ConditionType.IN, "serialNum", serialNums, "sfeWitnessTransId"));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "whoWitnessed", whoWitnessed, "sfeWitnessTransId"));

        List<SfeWitnessTrans> sfeWitnessTransList = queryList(SfeWitnessTrans.class, conditions, session);
        return sfeWitnessTransList;
    }

    public List<SfeWitnessTrans> getOpStepWitnessTransList ( String workOrder, String businessUnit, String operationCode, Long stepOrder, Long stepOrderSub ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder, "sfeWitnessTransId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "sfeWitnessTransId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode, "sfeWitnessTransId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder, "sfeWitnessTransId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub, "sfeWitnessTransId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<SfeWitnessTrans> sfeWitnessTransList = queryList(SfeWitnessTrans.class, conditions, session);
        return sfeWitnessTransList;
    }

    public List<SfeWitnessTrans> getWitnessOpStepTransListWithLoginIdDetails ( String workOrder, String businessUnit, String operationCode, Long stepOrder, Long stepOrderSub ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT\n"
                + "     SWT.WORK_ORDER,\n"
                + "     SWT.BUSINESS_UNIT,\n"
                + "     SWT.OPERATION_CODE,\n"
                + "     SWT.STEP_ORDER,\n"
                + "     SWT.STEP_ORDER_SUB,\n"
                + "     SWT.SERIALNUM,\n"
                + "     SWT.QUANTITY,\n"
                + "     SWT.WHO_WITNESSED,\n"
                + "     SWT.DATE_WITNESSED, \n"
                + "     SWT.WITNESS_COMMENT_MTSN, \n"
                + "     SWT.R_STATUS, \n"
                + "     SWT.ATTTACHMENT_GRP, \n"
                + "     AID.FIRSTNAME, \n"
                + "     AID.LASTNAME \n"
                + " FROM SFE_WITNESS_TRANS SWT\n"
                + " JOIN AC_IDS AID"
                + " ON SWT.WHO_WITNESSED = AID.LOGINID"
                + " WHERE  \n"
                + "         SWT.WORK_ORDER = :workOrder\n"
                + "     AND SWT.BUSINESS_UNIT = :businessUnit\n"
                + "     AND SWT.OPERATION_CODE = :operationCode\n"
                + "     AND SWT.STEP_ORDER = :stepOrder\n"
                + "     AND SWT.STEP_ORDER_SUB = :stepOrderSub\n"
                + "     AND SWT.R_STATUS = 'A'");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("operationCode", operationCode);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);

        List<Object[]> objects = query.list();
        List<SfeWitnessTrans> results = new ArrayList<>();

        for(Object[] object : objects) {
            SfeWitnessTrans sfeWitnessTrans = new SfeWitnessTrans();
            int resultIndex = 0;
            sfeWitnessTrans.setWorkOrder((String)object[resultIndex++]);
            sfeWitnessTrans.setBusinessUnit((String)object[resultIndex++]);
            sfeWitnessTrans.setOperationCode((String)object[resultIndex++]);
            sfeWitnessTrans.setStepOrder(((BigDecimal)object[resultIndex++]).longValue());
            sfeWitnessTrans.setStepOrderSub(((BigDecimal)object[resultIndex++]).longValue());
            sfeWitnessTrans.setSerialNum((String)object[resultIndex++]);
            sfeWitnessTrans.setQuantity((BigDecimal) object[resultIndex++]);
            sfeWitnessTrans.setWhoWitnessed((String) object[resultIndex++]);
            sfeWitnessTrans.setDateWitnessed((Date) object[resultIndex++]);
            sfeWitnessTrans.setWitnessCommentMtsn(((BigDecimal)object[resultIndex++]).longValue());
            sfeWitnessTrans.setRStatus((String) object[resultIndex++]);
            sfeWitnessTrans.setAttachmentGrp(((BigDecimal)object[resultIndex++]).longValue());
            sfeWitnessTrans.setFirstName((String) object[resultIndex++]);
            sfeWitnessTrans.setLastName((String) object[resultIndex++]);
            results.add(sfeWitnessTrans);
        }
        return results;
    }

    public List<String> getWitnessedSNForOperation ( String workOrder, String businessUnit, String operationCode, Long stepOrder, Long stepOrderSub ) {
        /**
         * There is further scope of improving this code using CriteriaQuery
         * needs R&D
         */
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT(SERIALNUM) \n");
        sql.append("FROM SFE_WITNESS_TRANS \n");
        sql.append("WHERE (WORK_ORDER = :workOrder) \n");
        sql.append(" AND (BUSINESS_UNIT = :businessUnit) \n");
        sql.append(" AND (OPERATION_CODE = :operationCode) \n");
        sql.append(" AND (STEP_ORDER = :stepOrder) \n");
        sql.append(" AND (STEP_ORDER_SUB = :stepOrderSub) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" AND (SERIALNUM != 'N/A') \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("operationCode", operationCode);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);

        List<String> results = query.list();
        return results;
    }

    public boolean saveWitnessTrans ( SFEWitnessTransSaveRequestDTO req ) throws Exception {
        Transaction tx = null;

        SfeWitnessTrans saveTrans = new SfeWitnessTrans();
        saveTrans.setWorkOrder( req.getWorkOrder() );
        saveTrans.setBusinessUnit( req.getBusinessUnit() );
        saveTrans.setOperationCode( req.getOperationCode() );
        saveTrans.setStepOrder( req.getStepOrder() );
        saveTrans.setStepOrderSub( req.getStepOrderSub() );
        //saveTrans.setSerialNum(null);
        //saveTrans.setQuantity(req.getQuantity());
        saveTrans.setWhoWitnessed( req.getWitnessId() );
        saveTrans.setDateWitnessed( dateUtils.getCurrentUTCDate() );
        saveTrans.setWitnessCommentMtsn( req.getWitnessCommentMtsn() );
        saveTrans.setRStatus( "A" );
        saveTrans.setAttachmentGrp( req.getAttachmentGroup() != null ? req.getAttachmentGroup() : 0 );

        boolean isSuccess = false;
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if ( req.getSerialNums() == null || req.getSerialNums().isEmpty() ) {
                saveTrans.setQuantity( req.getQuantity() );
                saveTrans.setSerialNum("N/A");
                session.save( saveTrans );
            } else {
                List<String> snList = req.getSerialNums();
                saveTrans.setQuantity( new BigDecimal( "1.0" ) );
                for ( String serialNum : snList ) {
                    saveTrans.setSerialNum( serialNum );
                    SfeWitnessTrans tempSaveTrans = new SfeWitnessTrans();
                    BeanUtils.copyProperties( saveTrans, tempSaveTrans );
                    session.save( tempSaveTrans );
                    session.flush();
                    session.clear();
                }
            }

            tx.commit();
            session.close();
            isSuccess = true;
        } catch ( IllegalArgumentException e ) {
            tx.rollback();
            session.close();
            Exception exception = new Exception( e );
            throw exception;
        } finally {
            session.close();
        }

        return isSuccess;

    }
    public List<SnSpecInstructions> getWorkinstructionList ( String operationCode, String partNumber, String partRevision,
                                                             String workOrder, Long stepOrder, Long stepOrderSub,
                                                             List<String> businessUnitList, String routeCode,
                                                             String substPartNumber, String substPartRev, String substWorkOrder ) {
        return getWorkinstructionList(operationCode, partNumber, partRevision, workOrder, stepOrder, stepOrderSub,
                businessUnitList, routeCode, null, substPartNumber, substPartRev, substWorkOrder);
    }

    public List<SnSpecInstructions> getWorkinstructionList ( String operationCode, String partNumber, String partRevision,
                                                             String workOrder, Long stepOrder, Long stepOrderSub,
                                                             List<String> businessUnitList, String routeCode,
                                                             Long routeNumber, String substPartNumber, String substPartRev,
                                                             String substWorkOrder) {
        return getWorkinstructionList(operationCode, partNumber, partRevision, workOrder, stepOrder,
                stepOrderSub, businessUnitList, routeCode, routeNumber, substPartNumber, substPartRev, substWorkOrder, null);
    }

    public List<SnSpecInstructions> getWorkinstructionList ( String operationCode, String partNumber, String partRevision,
                                                             String workOrder, Long stepOrder, Long stepOrderSub,
                                                             List<String> businessUnitList, String routeCode,
                                                             Long routeNumber, String substPartNumber, String substPartRev,
                                                             String substWorkOrder, Session session) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();

        List<String> partRevList = new ArrayList<>();
        if (!isNullorEmpty(partRevision)) {
            partRevList.add(partRevision);
        }
        partRevList.add(substPartRev);

        List<String> woList = new ArrayList<>();
        woList.add(!isNullorEmpty(workOrder) ? workOrder : substWorkOrder);

        List<String> pnList = new ArrayList<>();
        if (!isNullorEmpty(partNumber)) {
            pnList.add(partNumber);
        }
        pnList.add(substPartNumber);

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.IN, "partNumber", pnList));
        conditions.add(new QueryCondition(ConditionType.IN, "partRevision", partRevList));
        conditions.add(new QueryCondition(ConditionType.IN, "workOrder", woList));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        if(!isNullorEmpty(routeCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        }
        if(routeNumber != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        }

        List<SnSpecInstructions> RouteCodeList = queryList(SnSpecInstructions.class, conditions, session);
        return RouteCodeList;
    }

    public long getNextSpecificInstructionSn ( String businessUnit ) {
        ZNextId zNextId;
        zNextId = getNext( "SN_SPEC_INSTRUCTIONS", businessUnit, "SPEC_INST_SN" );
        long specInstSn = zNextId.getNextId();
        return specInstSn;
    }

    private List<Predicate> buildPredicatesForSpecInstQuery(CriteriaBuilder builder, Root root, SFEInstructionDataRequestDTO request, List<String> businessUnits) {
        final List<Predicate> predicates = new ArrayList<>();

        if (!isNullorEmpty(request.getOperationCode())) {
            if (request.getOperationCode().contains("%")) {
                predicates.add(builder.like(root.<String>get("operationCode"), request.getOperationCode()));
            } else {
                predicates.add(builder.equal(root.get("operationCode"), request.getOperationCode()));
            }
        }

        if (!isNullorEmpty(request.getPartNumber())) {
            if (request.getPartNumber().contains("%")) {
                predicates.add(builder.like(root.<String>get("partNumber"), request.getPartNumber()));
            } else {
                predicates.add(builder.equal(root.get("partNumber"), request.getPartNumber()));
            }
        }

        if (!isNullorEmpty(request.getPartRevision())) {
            if (request.getPartRevision().contains("%")) {
                predicates.add(builder.like(root.<String>get("partRevision"), request.getPartRevision()));
            } else {
                predicates.add(builder.equal(root.get("partRevision"), request.getPartRevision()));
            }
        }

        if (!isNullorEmpty(request.getWorkOrder())) {
            if (request.getWorkOrder().contains("%")) {
                predicates.add(builder.like(root.<String>get("workOrder"), request.getWorkOrder()));
            } else {
                predicates.add(builder.equal(root.get("workOrder"), request.getWorkOrder()));
            }
        }

        if (!isNullorEmpty(request.getRouteCode())) {
            if (request.getRouteCode().contains("%")) {
                predicates.add(builder.like(root.<String>get("routeCode"), request.getRouteCode()));
            } else {
                predicates.add(builder.equal(root.get("routeCode"), request.getRouteCode()));
            }
        }

        if (request.getStepOrder() != null && request.getStepOrder() != 0L) {
             predicates.add(builder.equal(root.get("stepOrder"), request.getStepOrder()));
        }

        if (request.getSubStepOrder() != null && request.getSubStepOrder() != 0L) {
             predicates.add(builder.equal(root.get("stepOrderSub"), request.getSubStepOrder()));
        }

        if (businessUnits != null && !businessUnits.isEmpty()) {
            predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        }

        if (request.getSpecInstSn() != null && request.getSpecInstSn() != 0L) {
             predicates.add(builder.equal(root.get("specInstSn"), request.getSpecInstSn()));
        }

        if (request.getSpecInstRev() != null && request.getSpecInstRev() != 0L) {
             predicates.add(builder.equal(root.get("specInstRev"), request.getSpecInstRev()));
        }

        if (request.getRouteNumber()!= null) {
             predicates.add(builder.equal(root.get("routeNumber"), request.getRouteNumber()));
        }

        if(!isNullorEmpty(request.getRoutingRevision())){  // TFS-2506375
            // TFS-2434522 / TFS-2506384: Changed property name from "mrpRouteRev" to "routingRevision" to match SnSpecInstructions entity
            predicates.add(builder.equal(root.get("routingRevision"), request.getRoutingRevision()));  // TFS-2506375
        }

        if(!isNullorEmpty(request.getAlternate())){
            predicates.add(builder.equal(root.get("alternate"), request.getAlternate()));
        }

        return predicates;
    }

    public void mrbUpload(UpdateWorkOrderOperationStepsRequestDTO operationStep, String masterBusinessUnit, List<String> serialNums, String loginId, String personnelId) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        mrbUpload(session, operationStep, masterBusinessUnit, serialNums, loginId, personnelId);
    }

    public void mrbUpload(Session session, UpdateWorkOrderOperationStepsRequestDTO operationStep, String masterBusinessUnit, List<String> serialNums, String loginId, String personnelId) throws Exception {
        if(isNull(operationStep.getWorkOrder()) || operationStep.getWorkOrder().isEmpty()) {
            return;
}
        this.updateGHostTrans(session, operationStep, serialNums, loginId, personnelId);
//        updateGHostTransDisp(aNonconformance, transId, masterBusinessUnit);
    }

    // Bug 2722304: true if an unsent ("R") IP/SN inspection-completion record already exists for this
    // operation step (idempotency guard for the inspection-outbound creation on NC closure).
    public boolean hasUnsentInspectionOutboundRecord(String workOrder, String businessUnit, String operationCode, long stepOrder, long stepOrderSub) {
        Session session = sessionFactory.getCurrentSession();
        String sql = "SELECT COUNT(*) FROM G_HOST_TRANS WHERE QA_ORDER_NUMBER = :workOrder "
                + "AND BUSINESS_UNIT = :businessUnit AND OPERATION_CODE = :operationCode "
                + "AND STEP_ORDER = :stepOrder AND STEP_ORDER_SUB = :stepOrderSub "
                + "AND MODULE_CODE IN ('IP','SN') AND TRANSTAT = 'R'";
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("operationCode", operationCode);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);
        Object count = query.uniqueResult();
        return count != null && ((Number) count).longValue() > 0;
    }

    // Bug 2722304: Build and save the inspection (IP) operation-completion G_HOST_TRANS record for a
    // host inspection step completed via NC-scrap closure. This is the record the Operation Outbound
    // Agent's operation/inspection fetch sends (MODULE in IP/SN, OP_CONTROL_INSPECTION='T', qty>0).
    public void createInspectionGHostTransForNcClosedStep(GWorkOrders workOrder, GWorkOrderOperationSteps step, String loginId, String personnelId, String reasonCdScrap, String reasonCdReject) throws Exception {
        GHostTrans gHostTrans = new GHostTrans();
        gHostTrans.setModuleCode("IP");
        gHostTrans.setTranstat("R");
        gHostTrans.setQaOrderNumber(step.getWorkOrder());
        gHostTrans.setBusinessUnit(step.getBusinessUnit());
        gHostTrans.setOperationCode(step.getOperationCode());
        gHostTrans.setStepOrder(step.getStepOrder());
        gHostTrans.setStepOrderSub(step.getStepOrderSub());
        gHostTrans.setOperationStatus("C");
        gHostTrans.setHoldStatus("F");
        gHostTrans.setOpControlInspection("T");
        gHostTrans.setOpControlManufacturing(step.getOpControlManufacturing());
        gHostTrans.setOpControlOsp(step.getOpControlOsp());
        gHostTrans.setHostOrganization(workOrder.getHostOrganization());
        gHostTrans.setWarehouse(workOrder.getWarehouse());
        gHostTrans.setPartNumber(workOrder.getPartNumber());
        gHostTrans.setQtyAccepted(step.getQtyAccepted() != null ? step.getQtyAccepted() : BigDecimal.ZERO);
        gHostTrans.setQtyScrap(step.getQtyScrap() != null ? step.getQtyScrap() : BigDecimal.ZERO);
        gHostTrans.setQtyRejected(BigDecimal.ZERO);
        gHostTrans.setQtyMrb(BigDecimal.ZERO);
        gHostTrans.setQtyDestroyed(BigDecimal.ZERO);
        // Costpoint maps REJ_RSN_CD <- REASON_CD_SCRAP (required when scrap>0); sourced from the WO warehouse.
        gHostTrans.setReasonCdScrap(reasonCdScrap);
        gHostTrans.setReasonCdReject(reasonCdReject);
        gHostTrans.setInspBy(loginId);
        gHostTrans.setPersonnelId(personnelId);
        gHostTrans.setDateCompleted(dateUtils.getCurrentUTCDate());
        gHostTrans.setDateModified(dateUtils.getCurrentUTCDate());
        inspectionDao.saveGHostTrans(gHostTrans);
    }

    private void updateGHostTrans(Session session, UpdateWorkOrderOperationStepsRequestDTO operationStepsReq, List<String> serialNums, String loginId, String personnelId) throws SQLException, Exception {
        GWorkOrders workOrder = session != null ?
                workOrderDao.getGWorkOrder(session, operationStepsReq.getWorkOrder(), operationStepsReq.getBusinessUnit())
                : workOrderDao.getGWorkOrder(operationStepsReq.getWorkOrder(), operationStepsReq.getBusinessUnit());
        GWorkOrderOperationSteps steps = session != null ?
                workOrderOperationStepsDao.getWOOperationStepsRecord(session, operationStepsReq.getWorkOrder(), operationStepsReq.getAuditTrailRevision(), operationStepsReq.getOperationCode(), operationStepsReq.getStepOrder(), operationStepsReq.getStepOrderSub(), operationStepsReq.getBusinessUnit())
                : workOrderOperationStepsDao.getWOOperationStepsRecord(operationStepsReq.getWorkOrder(), operationStepsReq.getAuditTrailRevision(), operationStepsReq.getOperationCode(), operationStepsReq.getStepOrder(), operationStepsReq.getStepOrderSub(), operationStepsReq.getBusinessUnit());
        if(steps != null && "T".equals(steps.getFromHost())) {
            GHostTrans gHostTrans = new GHostTrans();
            gHostTrans.setModuleCode("SFE");
            gHostTrans.setWarehouse(workOrder.getWarehouse());
            gHostTrans.setQaOrderNumber(operationStepsReq.getWorkOrder());
            gHostTrans.setTranstat("R");
            gHostTrans.setDateCompleted(dateUtils.getCurrentUTCDate());
            gHostTrans.setInspBy(loginId);
            gHostTrans.setPersonnelId(personnelId);
            gHostTrans.setBusinessUnit(operationStepsReq.getBusinessUnit());

            if (workOrder != null && !isNullorEmpty(workOrder.getPartNumber())) {
                List<String> businessUnitList = new ArrayList<>();
                businessUnitList.add(operationStepsReq.getBusinessUnit());
                GBusinessUnit gBusinessUnit = session != null ?
                        businessUnitDAO.getGBusinessUnit(operationStepsReq.getBusinessUnit(), session)
                        : businessUnitDAO.getGBusinessUnit(operationStepsReq.getBusinessUnit());
                if (!isNullorEmpty(gBusinessUnit.getParentBu())) {
                    businessUnitList.add(gBusinessUnit.getParentBu());
                }
                GItemMaster itemMaster = session != null ?
                        itemDAO.getItemMaster(workOrder.getPartNumber(), businessUnitList, session)
                        : itemDAO.getItemMaster(workOrder.getPartNumber(), businessUnitList);
                if (itemMaster != null && !isNullorEmpty(itemMaster.getUnitOfMeasure())) {
                    gHostTrans.setInventoryUom(itemMaster.getUnitOfMeasure());
                }
            }

            String hostOrg = "";
            String opControlInspection = "F";
            String opControlManufacturing = "F";
            String opControlOsp = "F";
            String mrpTypeForTimeZoneConversion = "";

            if (!isNull(steps)) {
                if (!isNullorEmpty(workOrder.getHostOrganization())) {
                    hostOrg = workOrder.getHostOrganization();
                }
                //If operation work order doesn't have host organization then get it from step
                if (isNullorEmpty(hostOrg) && !isNullorEmpty(steps.getHostOrganization())) {
                    hostOrg = steps.getHostOrganization();
                }

                if (!isNullorEmpty(workOrder.getHostMrpType())) {
                    mrpTypeForTimeZoneConversion = workOrder.getHostMrpType();
                }
                if (isNullorEmpty(mrpTypeForTimeZoneConversion) && !isNullorEmpty(steps.getHostMrpType())) {
                    mrpTypeForTimeZoneConversion = steps.getHostMrpType();
                }

                if (!isNullorEmpty(steps.getOpControlInspection())) {
                    opControlInspection = steps.getOpControlInspection();
                }

                if (!isNullorEmpty(steps.getOpControlManufacturing())) {
                    opControlManufacturing = steps.getOpControlManufacturing();
                }

                if (!isNullorEmpty(steps.getOpControlOsp())) {
                    opControlOsp = steps.getOpControlOsp();
                }
            }
            gHostTrans.setHostOrganization(hostOrg);
            gHostTrans.setOpControlInspection(opControlInspection);
            gHostTrans.setOpControlManufacturing(opControlManufacturing);
            gHostTrans.setOpControlOsp(opControlOsp);
            gHostTrans.setOperationCode(steps.getOperationCode());
            gHostTrans.setOperationStatus("C");
            gHostTrans.setStepOrder(steps.getStepOrder());
            gHostTrans.setStepOrderSub(steps.getStepOrderSub());
            gHostTrans.setHoldStatus("F");
            gHostTrans.setQtyAccepted(
                    (operationStepsReq != null && operationStepsReq.getDateCodeQuantity() != null) ?
                            new BigDecimal(((Number)operationStepsReq.getDateCodeQuantity()).toString()) :
                            (operationStepsReq.getQtyAccepted() != null ? operationStepsReq.getQtyAccepted() : BigDecimal.ZERO));
            gHostTrans.setQtyRejected(BigDecimal.ZERO);
            gHostTrans.setQtyScrap(BigDecimal.ZERO);
            gHostTrans.setQtyDestroyed(BigDecimal.ZERO);
            gHostTrans.setQtyMrb(BigDecimal.ZERO);
            gHostTrans.setDateModified(dateUtils.getCurrentUTCDate());

            if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(mrpTypeForTimeZoneConversion)) {
                interfaceDAO.convertTimeZoneForGHostTrans(session, gHostTrans);
            }
            long gHostTransPk = session != null ? inspectionDao.saveGHostTrans(session, gHostTrans)
                    : inspectionDao.saveGHostTrans(gHostTrans);
            if (gHostTransPk != 0) {
                List<GSerialAssign> woSerials = gSerialAssignDao.getGSerialAssignRecords(session, operationStepsReq.getWorkOrder(), operationStepsReq.getBusinessUnit(), serialNums);
                for (GSerialAssign serialDTO : woSerials) {
                    if ("T".equals(serialDTO.getFromHost())) {
                        GHostTransDisp gHostTransDisp = new GHostTransDisp();
                        logger.log(Level.DEBUG, "set gHostTransDisp data");
                        gHostTransDisp.setTranstat("R");
                        gHostTransDisp.setModuleCode("SFE");
                        gHostTransDisp.setQuantity(new BigDecimal(1L));
                        gHostTransDisp.setBusinessUnit(operationStepsReq.getBusinessUnit());
                        gHostTransDisp.setQaOrderNumber(operationStepsReq.getWorkOrder());
                        gHostTransDisp.setSerialNum(serialDTO.getSerialnum());
                        gHostTransDisp.setdateModified(dateUtils.getCurrentUTCDate());
                        gHostTransDisp.setgHostTransPk(gHostTransPk);
                        gHostTransDisp.setgHostTrans(gHostTrans);
                        if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(mrpTypeForTimeZoneConversion)) {
                            interfaceDAO.convertTimeZoneForGHostTransDisp(session, gHostTransDisp);
                        }
                        logger.log(Level.DEBUG, "save gHostTransDisp data");
                        if(session != null) {
                            inspectionDao.saveGHostTransDisp(session, gHostTransDisp);
                        } else {
                            inspectionDao.saveGHostTransDisp(gHostTransDisp);
                        }
                    }
                }
            }
        }
    }

    public List<TCMAllocationStatusDTO> getAllocRecordsByPreventMaterial(String businessUnit, String preventMaterialUsage) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "active", "A"));
        if (preventMaterialUsage != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "preventMaterialUsage", preventMaterialUsage));
        }
        List<TCMAllocationStatus> results = queryList(TCMAllocationStatus.class, conditions, session);
        List<TCMAllocationStatusDTO> responseList = new ArrayList<>();
        for (TCMAllocationStatus result: results) {
            TCMAllocationStatusDTO record = new TCMAllocationStatusDTO(result);
            responseList.add(record);
        }
        return responseList;
    }

    public List<GSnTransactions> getSnTransactionRecords(SFELowerLevelTransactMaterialGridDataRequestDTO requestObject,
                                                         String commonPlanningGroup, boolean isUsingDeltekInterface) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSnTransactions> query = builder.createQuery(GSnTransactions.class);
        Root<GSnTransactions> root = query.from(GSnTransactions.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), requestObject.getBusinessUnit()));
        predicates.add(builder.equal(root.get("partNumber"), requestObject.getPartNumber()));

        if(requestObject.getExcludedLocationCodeList().size() > 0) {
            predicates.add(builder.not(builder.in(root.get("locatorId")).value(requestObject.getExcludedLocationCodeList())));
        }

        if(!isNullorEmpty(requestObject.getWarehouse())) {
            predicates.add(builder.equal(root.get("warehouse"), requestObject.getWarehouse()));
        }

        if(isUsingDeltekInterface) {
            List<Predicate> commonStockOrCustomerCodeCondition = new ArrayList<>();
            commonStockOrCustomerCodeCondition.add(builder.equal(root.get("commonStockFl"), "Y"));
            if(!isNullorEmpty(requestObject.getLlCustCode())) {
                commonStockOrCustomerCodeCondition.add(builder.equal(root.get("invAbbr"), requestObject.getLlCustCode()));
            }
            predicates.add(builder.or(commonStockOrCustomerCodeCondition.toArray(new Predicate[commonStockOrCustomerCodeCondition.size()])));
        }


        List<Predicate> conditions = new ArrayList<>();
        if (!isNullorEmpty(requestObject.getPlanningGroup())) {
            conditions.add(builder.equal(root.get("planningGroup"), requestObject.getPlanningGroup()));
        }

        if(!isNullorEmpty(commonPlanningGroup)) {
            conditions.add(builder.equal(root.get("planningGroup"), commonPlanningGroup));
        }

        Predicate andPred = builder.isTrue(builder.literal(true));
        if (!isUsingDeltekInterface) {
            andPred = builder.and(andPred, builder.isNull(root.get("planningGroup")));
        }
        if ("T".equals(requestObject.getMatlAllocProjectValidate()) && requestObject.getProjectId() != null) {
            andPred = builder.and(andPred, builder.or(builder.equal(root.get("projectId"), requestObject.getProjectId()),
                    builder.isNull(root.get("projectId"))));
        }

        if ("T".equals(requestObject.getMatlAllocProjectValidate()) && requestObject.getTaskId() != null) {
            andPred = builder.and(andPred, builder.or(builder.equal(root.get("taskId"), requestObject.getTaskId()),
                    builder.isNull(root.get("taskId"))));
        }

        if( requestObject.getCheckCustomerCode() == true ) {
            if(isNullorEmpty(requestObject.getLlCustCode())) {
                predicates.add(builder.isNull(root.get("invAbbr")));
            }
            else {
                predicates.add(builder.equal(root.get("invAbbr"), requestObject.getLlCustCode()));
            }
        }

        conditions.add(andPred);
        predicates.add(builder.or(conditions.toArray(new Predicate[conditions.size()])));

        query.select(root).where(predicates.toArray(new Predicate[predicates.size()]));
        List<GSnTransactions> results = session.createQuery(query).list();
        return results;
    }

    public List<GLotTransactions> getLotTransactionRecords(SFELowerLevelTransactMaterialGridDataRequestDTO requestObject,
                                                           String commonPlanningGroup, boolean isUsingDeltekInterface) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GLotTransactions> query = builder.createQuery(GLotTransactions.class);
        Root<GLotTransactions> root = query.from(GLotTransactions.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), requestObject.getBusinessUnit()));
        predicates.add(builder.equal(root.get("partNumber"), requestObject.getPartNumber()));

        if(requestObject.getExcludedLocationCodeList().size() > 0) {
            predicates.add(builder.not(builder.in(root.get("locatorId")).value(requestObject.getExcludedLocationCodeList())));
        }

        if(!isNullorEmpty(requestObject.getWarehouse())) {
            predicates.add(builder.equal(root.get("warehouse"), requestObject.getWarehouse()));
        }
        if(isUsingDeltekInterface) {
            List<Predicate> commonStockOrCustomerCodeCondition = new ArrayList<>();
            commonStockOrCustomerCodeCondition.add(builder.equal(root.get("commonStockFl"), "Y"));
            if(!isNullorEmpty(requestObject.getLlCustCode())) {
                commonStockOrCustomerCodeCondition.add(builder.equal(root.get("invAbbr"), requestObject.getLlCustCode()));
            }
            predicates.add(builder.or(commonStockOrCustomerCodeCondition.toArray(new Predicate[commonStockOrCustomerCodeCondition.size()])));
        }

        List<Predicate> conditions = new ArrayList<>();

        if (!isNullorEmpty(requestObject.getPlanningGroup())) {
            conditions.add(builder.equal(root.get("planningGroup"), requestObject.getPlanningGroup()));
        }

        if(!isNullorEmpty(commonPlanningGroup)) {
            conditions.add(builder.equal(root.get("planningGroup"), commonPlanningGroup));
        }

        Predicate andPred = builder.isTrue(builder.literal(true));
        if (!isUsingDeltekInterface) {
            andPred = builder.and(andPred, builder.isNull(root.get("planningGroup")));
        }
        if ("T".equals(requestObject.getMatlAllocProjectValidate()) && requestObject.getProjectId() != null) {
            andPred = builder.and(andPred, builder.or(builder.equal(root.get("projectId"), requestObject.getProjectId()),
                    builder.isNull(root.get("projectId"))));
        }

        if ("T".equals(requestObject.getMatlAllocProjectValidate()) && requestObject.getTaskId() != null) {
            andPred = builder.and(andPred, builder.or(builder.equal(root.get("taskId"), requestObject.getTaskId()),
                    builder.isNull(root.get("taskId"))));
        }

        if( requestObject.getCheckCustomerCode() == true ) {
            if(isNullorEmpty(requestObject.getLlCustCode())) {
                 predicates.add(builder.isNull(root.get("invAbbr")));
            }
            else {
                predicates.add(builder.equal(root.get("invAbbr"), requestObject.getLlCustCode()));
            }
        }


        conditions.add(andPred);
        predicates.add(builder.or(conditions.toArray(new Predicate[conditions.size()])));

        query.select(root).where(predicates.toArray(new Predicate[predicates.size()]));
        List<GLotTransactions> results = session.createQuery(query).list();
        return results;
    }

    public List<SnSpecInstructions> getWorkinstructionListForWorkOrder(String workOrder, Long planNumber, Long planRevision, List<String> businessUnitList) {
        return getWorkinstructionListForWorkOrderSpecific(workOrder, planNumber, planRevision, businessUnitList, null);
    }


    public List<SnSpecInstructions> getWorkinstructionListForWorkOrderSpecific(String workOrder, Long planNumber, Long planRevision, List<String> businessUnitList, Long changeEventNum) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.SN_SPEC_INSTRUCTIONS_PK,\n"
                + "A.SPEC_INST_SN,\n"
                + "A.SPEC_INST_REV,\n"
                + "A.PART_NUMBER,\n"
                + "A.OPERATION_CODE,\n"
                + "A.SPEC_INST_ORDER,\n"
                + "A.SPEC_INST_MTSN,\n"
                + "A.ATTACHMENT_GRP,\n"
                + "A.DATE_MODIFIED,\n"
                + "A.WHO_MODIFIED,\n"
                + "A.R_STATUS,\n"
                + "A.BUSINESS_UNIT,\n"
                + "A.ROUTE_CODE,\n"
                + "A.WORK_ORDER,\n"
                + "A.STEP_ORDER,\n"
                + "A.ATTACHMENT_GRP_VIEWABLE,\n"
                + "A.STEP_ORDER_SUB,\n"
                + "A.PART_REVISION,\n"
                + "A.ROUTE_NUMBER,\n"
                + "EXT.PLAN_NUMBER, \n"
                + "EXT.PLAN_REVISION, \n"
                + "EXT.PLAN_APPROVAL_STATUS,\n"
                + "EXT.APPROVAL_MTSN, \n"
                + "EXT.ATTACH_GRP_APPR,"
                + "A.ROUTING_REVISION,\n"
                + "A.ALTERNATE, \n"
                + "A.CHANGE_EVENT_NUM"
                + " FROM SN_SPEC_INSTRUCTIONS A");
        sql.append("        INNER JOIN ( SELECT SPEC_INST_SN, BUSINESS_UNIT, MAX(SPEC_INST_REV) AS SPEC_INST_REV");
        sql.append("        FROM SN_SPEC_INSTRUCTIONS GROUP BY SPEC_INST_SN, BUSINESS_UNIT) B");
        sql.append("        ON A.SPEC_INST_SN = B.SPEC_INST_SN");
        sql.append("        AND A.SPEC_INST_REV = B.SPEC_INST_REV");
        sql.append("        AND A.BUSINESS_UNIT = B.BUSINESS_UNIT");
        sql.append("        LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT EXT");
        sql.append("        ON A.SPEC_INST_SN = EXT.SPEC_INST_SN");
        sql.append("        AND A.SPEC_INST_REV = EXT.SPEC_INST_REV");
        sql.append("        AND A.BUSINESS_UNIT = EXT.BUSINESS_UNIT");
        sql.append("        WHERE A.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("        AND A.WORK_ORDER = :workOrder");

        if (planNumber != null){
            sql.append("        AND EXT.PLAN_NUMBER = :planNumber");
        }
        if(planRevision != null){
            sql.append("        AND EXT.PLAN_REVISION = :planRevision");
        }
        if(changeEventNum != null && changeEventNum >= 0){
            sql.append("        AND A.CHANGE_EVENT_NUM = :changeEventNum");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnitList", businessUnitList);

        if (planNumber != null){
            query.setParameter("planNumber", planNumber);
        }
        if(planRevision != null){
            query.setParameter("planRevision", planRevision);
        }
        if(changeEventNum != null && changeEventNum >= 0){
            query.setParameter("changeEventNum", changeEventNum);
        }

        List<Object[]> queryResult = query.list();
        List<SnSpecInstructions> specificInstructions = new ArrayList<>();

        for(Object[] item : queryResult) {
            SnSpecInstructions snSpecInstructions = new SnSpecInstructions();
            snSpecInstructions.setSnSpecInstructionsPk(((Number) item[0]).longValue());
            snSpecInstructions.setSpecInstSn(((Number) item[1]).longValue());
            snSpecInstructions.setSpecInstRev(((Number) item[2]).longValue());
            snSpecInstructions.setPartNumber((String) item[3]);
            snSpecInstructions.setOperationCode((String) item[4]);
            snSpecInstructions.setSpecInstOrder( item[5] == null ? null : ((Number) item[5]).longValue());
            snSpecInstructions.setSpecInstMtsn( item[6] == null ? null : ((Number) item[6]).longValue());
            snSpecInstructions.setAttachmentGrp( item[7] == null ? null : ((Number) item[7]).longValue());
            snSpecInstructions.setDateModified((Date) item[8]);
            snSpecInstructions.setWhoModified((String) item[9]);
            snSpecInstructions.setRStatus((String) item[10]);
            snSpecInstructions.setBusinessUnit((String) item[11]);
            snSpecInstructions.setRouteCode((String) item[12]);
            snSpecInstructions.setWorkOrder((String) item[13]);
            snSpecInstructions.setStepOrder( item[14] == null ? null : ((Number) item[14]).longValue());
            snSpecInstructions.setAttachmentGrpViewable( item[15] == null ? null : ((Number) item[15]).longValue());
            snSpecInstructions.setStepOrderSub( item[16] == null ? null : ((Number) item[16]).longValue());
            snSpecInstructions.setPartRevision((String) item[17]);
            snSpecInstructions.setRouteNumber( item[18] == null ? null : ((Number) item[18]).longValue());
            snSpecInstructions.setPlanNumber( item[19] == null ? null : ((Number) item[19]).longValue());
            snSpecInstructions.setPlanRevision( item[20] == null ? null : ((Number) item[20]).longValue());
            snSpecInstructions.setPlanApprovalStatus((String) item[21]);
            snSpecInstructions.setApprovalMtsn( item[22] == null ? null : ((Number) item[22]).longValue());
            snSpecInstructions.setAttachGrpAppr( item[23] == null ? null : ((Number) item[23]).longValue());
            snSpecInstructions.setRoutingRevision((String) item[24]);  // TFS-2506375
            snSpecInstructions.setAlternate((String) item[25]);
            snSpecInstructions.setChangeEventNum( item[26] == null ? null : ((Number) item[26]).longValue());

            specificInstructions.add(snSpecInstructions);
        }

        return specificInstructions;
    }

    public List<SnSpecInstructionsExt> getSpecificInstructionExtByPlan(long planNumber, long planRevision, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getSpecificInstructionExtByPlan(session, planNumber, planRevision, businessUnitList);
    }

    public List<SnSpecInstructionsExt> getSpecificInstructionExtByPlan(Session session, long planNumber, long planRevision, List<String> businessUnitList) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<SnSpecInstructionsExt> response = queryList(SnSpecInstructionsExt.class, conditions, session);
        return response;
    }

    public List<SnSpecInstructionsExt> getSpecInstructionExtByInstSnAndPlan(long planNumber, long planRevision, List<Long> specInstSnList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.IN, "specInstSn", specInstSnList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<SnSpecInstructionsExt> response = queryList(SnSpecInstructionsExt.class, conditions);
        return response;
    }

    public List<SnSpecInstructions> getWorkinstructionListWithWoNA ( String operationCode, String partNumber, String partRevision,
                                                                     String workOrder, Long stepOrder, Long stepOrderSub,
                                                                     List<String> businessUnitList, String routeCode,
                                                                     Long routeNumber, String substPartNumber, String substPartRev,
                                                                     String substWorkOrder) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();
        List<String> partRevList = new ArrayList<>();

        if (!isNullorEmpty(partRevision)) {
            partRevList.add(partRevision);
        }
        partRevList.add(substPartRev);

        List<String> woList = new ArrayList<>();
        if (!isNullorEmpty(workOrder)) {
            woList.add(workOrder);
        }
        woList.add(substWorkOrder);

        List<String> pnList = new ArrayList<>();
        if (!isNullorEmpty(partNumber)) {
            pnList.add(partNumber);
        }
        pnList.add(substPartNumber);

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.IN, "partNumber", pnList));
        conditions.add(new QueryCondition(ConditionType.IN, "partRevision", partRevList));
        conditions.add(new QueryCondition(ConditionType.IN, "workOrder", woList));

        groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "stepOrder", null));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrder", 0L));

        groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
        groupQueryConditionList.get(1).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        groupQueryConditionList.get(1).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "stepOrderSub", null));
        groupQueryConditionList.get(1).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrderSub", 0L));

        if(!isNullorEmpty(routeCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routeCode", routeCode));
        }
        if(routeNumber != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "routeNumber", routeNumber));
        }

        List<SnSpecInstructions> RouteCodeList = queryList(SnSpecInstructions.class, conditions, session, null, groupQueryConditionList);
        return RouteCodeList;
    }

    public List<GWorkOrdersPickList> getGWorkOrdersPickListRecords(SFELowerLevelTransactMaterialGridDataRequestDTO request) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "component", request.getPartNumber()));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", request.getWorkOrder()));
        conditions.add(new QueryCondition(ConditionType.EQ, "llComponentBomConfigId", request.getLlComponentBomConfigId()));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        if(request.getExcludedLocationCodeList().size() > 0) {
            conditions.add(new QueryCondition(ConditionType.IN, "locatorId", request.getExcludedLocationCodeList()));
        }
//        if(!isNull(request.getHostOrganization())) {
//            cr.add(Restrictions.eq("hostOrganization", request.getHostOrganization()));
//        } else {
//            cr.add(Restrictions.isNull("hostOrganization"));
//        }
        if ("T".equals(request.getMatlAllocProjectValidate())&& request.getProjectId() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "projectId", request.getProjectId()));
        }
        if ("T".equals(request.getMatlAllocProjectValidate()) && request.getTaskId() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "taskId", request.getTaskId()));
        }
        if(request.getTransactionId() != null ) {
            conditions.add(new QueryCondition(ConditionType.EQ, "transactionId", request.getTransactionId()));
        }
        if (request.getWarehouse() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "warehouse", request.getWarehouse()));
        }
        if (!isNullorEmpty(request.getPlanningGroup())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planningGroup", request.getPlanningGroup()));
        }

        return queryList(GWorkOrdersPickList.class, conditions, session);
    }
    public boolean saveOrUpdateSpecificInstructionList ( List<SnSpecInstructions> specificInstructions) {
        return saveOrUpdateSpecificInstructionList ( specificInstructions, null);
    }


     public boolean saveOrUpdateSpecificInstructionList ( List<SnSpecInstructions> specificInstructions, Map<String, List<SnTransSpecInstRel>> snTransSpecListToUpdate) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout( 1000 );
            for (SnSpecInstructions specificInstruction: specificInstructions) {
                session.saveOrUpdate( specificInstruction );
                SnSpecInstructionsExt specificInstructionExt = new SnSpecInstructionsExt();
                BeanUtils.copyProperties(specificInstruction, specificInstructionExt);
                session.saveOrUpdate(specificInstructionExt);
                if (!isNull(snTransSpecListToUpdate) && snTransSpecListToUpdate.containsKey(specificInstruction.getWorkOrder())) {
                    for (SnTransSpecInstRel snTransSpecInstRel : snTransSpecListToUpdate.get(specificInstruction.getWorkOrder())) {
                        snTransSpecInstRel.setSnrev(snTransSpecInstRel.getSnrev() + 1);
                        snTransSpecInstRel.setSpecInstSn(specificInstruction.getSpecInstSn());
                        snTransSpecInstRel.setSpecInstRev(specificInstruction.getSpecInstRev());
                        session.saveOrUpdate(snTransSpecInstRel);
                    }
                }
            }

            transaction.commit();
            session.close();
            isSuccess = false;
        } catch ( Exception e ) {
            if ( transaction != null ) {
                transaction.rollback();
            }

            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public List<SfeBatchRecords> getBatchRecordsBySnsn(Session session, long snsn, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(SfeBatchRecords.class, conditions, session);
    }

    public List<SfeBatchRecords> getBatchRecordsBySnsn(long snsn, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getBatchRecordsBySnsn(session, snsn, businessUnitList);
    }

    public SfeBatchRecordsHist getMaxSfeBatchRecordsHistByRevision(long snsn, String businessUnit, String batchNumber) {
        Session session = sessionFactory.getCurrentSession();
        return getMaxSfeBatchRecordsHistByRevision(session, snsn, businessUnit, batchNumber);
    }

    public SfeBatchRecordsHist getMaxSfeBatchRecordsHistByRevision(Session session, long snsn, String businessUnit, String batchNumber) {

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "batchNumber", batchNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));
        List<SfeBatchRecordsHist> sfeBatchRecordsHistList;
        if(session != null) {
            sfeBatchRecordsHistList = queryList(SfeBatchRecordsHist.class, conditions, orders, session, 1);
        } else {
            sfeBatchRecordsHistList = queryList(SfeBatchRecordsHist.class, conditions, orders, 1);
        }
        return (sfeBatchRecordsHistList.isEmpty() || sfeBatchRecordsHistList.get(0) == null ? null: sfeBatchRecordsHistList.get(0));
    }

    public SfeBatchRecords getBatchRecordBySnsnAndBatchNumber(long snsn, String batchNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "batchNumber", batchNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(session, SfeBatchRecords.class, conditions);
    }

    public List<SfeBatchToSerialNums> getSerialNumbersListPerBatch(Session session, long batchRecordPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "sfeBatchRecordsPk", batchRecordPk));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        return queryList(SfeBatchToSerialNums.class, conditions, session);
    }

    public List<SfeBatchToSerialNums> getSerialNumbersListPerBatch(long batchRecordPk) {
        Session session = sessionFactory.getCurrentSession();
        return getSerialNumbersListPerBatch(session, batchRecordPk);
    }

    public List<SfeBatchRecords> getBatchRecordsByPks(List<Long> batchPks) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "sfeBatchRecordsPk", batchPks));
        return queryList(SfeBatchRecords.class, conditions, session);
    }

    // Bug 2676970 (Cause B): bulk variants of getWorkOrderGroupBySnsnAndBu / getBatchRecordBySnsnAndBatchNumber
    // / getSerialNumbersListPerBatch so the callboard batch-record enrichment can fetch everything in three
    // queries (IN-lists) instead of N+1 per displayed operation/group/batch.
    public List<SfeWorkOrderGroups> getWorkOrderGroupsBySnsnList(List<Long> snsnList, List<String> businessUnitList) {
        if (snsnList == null || snsnList.isEmpty()) {
            return new ArrayList<>();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "snsn", snsnList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(SfeWorkOrderGroups.class, conditions);
    }

    public List<SfeBatchRecords> getBatchRecordsBySnsnList(List<Long> snsnList, List<String> businessUnitList) {
        if (snsnList == null || snsnList.isEmpty()) {
            return new ArrayList<>();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "snsn", snsnList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(SfeBatchRecords.class, conditions);
    }

    public List<SfeBatchToSerialNums> getSerialNumbersByBatchPks(List<Long> batchPks) {
        if (batchPks == null || batchPks.isEmpty()) {
            return new ArrayList<>();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "sfeBatchRecordsPk", batchPks));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        return queryList(SfeBatchToSerialNums.class, conditions);
    }

    public void updateOrSaveSfeBatchRecords(Session session, SfeBatchRecords sfeBatchRecord, boolean isNew, List<SfeBatchToSerialNums> relationsToSave, OpTimeLapseBatchRel timeLapsebatchRelToSave) throws  Exception {
        if(isNew) {
            session.save(sfeBatchRecord);
        } else {
            session.update(sfeBatchRecord);
        }
        SfeBatchRecordsHist batchRecordHist = new SfeBatchRecordsHist();
        BeanUtils.copyProperties(sfeBatchRecord, batchRecordHist);
        session.save(batchRecordHist);
        logger.error("1992589 - Saved Batch record in DB. The batch record is " + sfeBatchRecord.toString());
        if(relationsToSave != null && relationsToSave.size() > 0) {
            for(SfeBatchToSerialNums relation : relationsToSave) {
                if(isNew) {
                    relation.setSfeBatchRecordsPk(sfeBatchRecord.getSfeBatchRecordsPk());
                }
                logger.error("1992589 - Batch to Serial Rel record save is started.");
                session.saveOrUpdate(relation);
                logger.error("1992589 - Batch to Serial Rel record save is completed. The record is: " + relation.toString());
            }
        }
        if (timeLapsebatchRelToSave != null) {
            session.saveOrUpdate(timeLapsebatchRelToSave);
        }
    }

    public void updateOrSaveSfeBatchRecords(SfeBatchRecords sfeBatchRecord, boolean isNew, List<SfeBatchToSerialNums> relationsToSave, OpTimeLapseBatchRel timeLapsebatchRelToSave) throws  Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        SfeBatchRecordsHist batchRecordHist = new SfeBatchRecordsHist();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                logger.error("TWJ-8833: the batch record is new and getting saved instead of being updated");
                session.save(sfeBatchRecord);
            } else {
                logger.error("TWJ-8833: the batch record is not new and getting updated");
                session.update(sfeBatchRecord);
            }
            logger.error("TWJ-8833: batchRecord being saved to database. The records is: " + sfeBatchRecord.toString());
            BeanUtils.copyProperties(sfeBatchRecord, batchRecordHist);
            logger.error("TWJ-8833: history record gets populated from saved batch record. The history record is: " + batchRecordHist.toString());
            session.save(batchRecordHist);
            if(relationsToSave != null && relationsToSave.size() > 0) {
                for(SfeBatchToSerialNums relation : relationsToSave) {
                    if(isNew) {
                        relation.setSfeBatchRecordsPk(sfeBatchRecord.getSfeBatchRecordsPk());
                    }
                    logger.error("1992589 - Batch to Serial Rel record save is started from updateOrSaveSfeBatchRecords method.");
                    session.saveOrUpdate(relation);
                    logger.error("1992589 - Batch to Serial Rel record save is completed from updateOrSaveSfeBatchRecords method. The record is " +  relation.toString());
                }
            }
            if (timeLapsebatchRelToSave != null) {
                session.saveOrUpdate(timeLapsebatchRelToSave);
            }
            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error("TWJ-8833: Exception happened while saving batch information: " + e.getMessage());
            logger.error("TWJ-8833: batchRecord: " + sfeBatchRecord.toString());
            logger.error("TWJ-8833: batchHistRecord: " + batchRecordHist.toString());
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
    }

    public OpTimeLapseBatchRel getOpTimeLapseBatchRelByTimeLapseBatch(long operationTimeLapseDataPk, String batchNumber, long snsn) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "operationTimeLapseDataPk", operationTimeLapseDataPk));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "batchNumber", batchNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        return querySingle(session, OpTimeLapseBatchRel.class, conditions);
    }

    public List<SfeBatchWithSerialRelationDTO> getBatchRecordBySerialPkAndSnsn(List<Long> gSerialAssignPkList, long snsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getBatchRecordBySerialPkAndSnsn(session, gSerialAssignPkList, snsn, businessUnit);
    }

    public List<SfeBatchWithSerialRelationDTO> getBatchRecordBySerialPkAndSnsn (Session session, List<Long> gSerialAssignPkList, long snsn, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("Select A.SFE_BATCH_RECORDS_PK," ); //0
        sql.append( " A.BATCH_NUMBER, " );
        sql.append(" A.WHO_MODIFIED, \n");
        sql.append(" A.DATE_MODIFIED, " );
        sql.append(" A.REVISION, " );
        sql.append(" A.QUANTITY, " ); //5
        sql.append( " A.STATUS, " );
        sql.append( " A.BUSINESS_UNIT, " );
        sql.append( " A.SNSN, ");
        sql.append( " B.SFE_BATCH_TO_SERIAL_NUMS_PK, ");
        sql.append(" B.G_SERIAL_ASSIGN_PK "); //10
        sql.append("FROM SFE_BATCH_RECORDS A\n");
        sql.append("JOIN SFE_BATCH_TO_SERIAL_NUMS B \n");
        sql.append("ON A.SFE_BATCH_RECORDS_PK = B.SFE_BATCH_RECORDS_PK\n");
        sql.append("Where B.G_SERIAL_ASSIGN_PK in (:gSerialAssignPkList) \n");
        sql.append("AND A.SNSN = :snsn\n");
        sql.append("AND A.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND B.R_STATUS = 'A' \n");


        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("gSerialAssignPkList", gSerialAssignPkList);
        query.setParameter("snsn", snsn);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResultList = query.list();

        List<SfeBatchWithSerialRelationDTO> batchWithSerialRelationList = new ArrayList<>();

        if(queryResultList != null) {
            for(Object[] queryResponse : queryResultList) {
                SfeBatchWithSerialRelationDTO batchWithSerialRelationDto = new SfeBatchWithSerialRelationDTO();
                batchWithSerialRelationDto.setSfeBatchRecordsPk(queryResponse[0] != null ? ((BigDecimal) queryResponse[0]).longValue() :  0);
                batchWithSerialRelationDto.setBatchNumber((String) queryResponse[1]);
                batchWithSerialRelationDto.setWhoModified((String) queryResponse[2]);
                batchWithSerialRelationDto.setDateModified((Date) queryResponse[3]);
                batchWithSerialRelationDto.setRevision(queryResponse[4] != null ? ((BigDecimal) queryResponse[4]).longValue() :  0);
                batchWithSerialRelationDto.setQuantity(queryResponse[5] != null ? ((BigDecimal) queryResponse[5]).longValue() :  0L);
                batchWithSerialRelationDto.setStatus((String) queryResponse[6]);
                batchWithSerialRelationDto.setBusinessUnit((String) queryResponse[7]);
                batchWithSerialRelationDto.setSnsn(queryResponse[8] != null ? ((BigDecimal) queryResponse[8]).longValue() :  0);
                batchWithSerialRelationDto.setSfeBatchToSerialNumsPk(queryResponse[9] != null ? ((BigDecimal) queryResponse[9]).longValue() :  0);
                batchWithSerialRelationDto.setgSerialAssignPk(queryResponse[10] != null ? ((BigDecimal) queryResponse[10]).longValue() :  0);
                batchWithSerialRelationList.add(batchWithSerialRelationDto);
            }
        }
        return batchWithSerialRelationList;
    }

    public SfeBatchRecords getBatchRecordByBatchNumberAndSnsn(String batchNumber, long snsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getBatchRecordByBatchNumberAndSnsn(session, batchNumber, snsn, businessUnit);
    }

    public SfeBatchRecords getBatchRecordByBatchNumberAndSnsn (Session session, String batchNumber, long snsn, String businessUnit) {
        
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "batchNumber", batchNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(session, SfeBatchRecords.class, conditions);
    }

    public List<ImMaterialAllocation> findMaterialAllocationWithCompletionsSerials(String workOrder, Long stepOrder, Long subStepOrder, String businessUnit,
                                                                                   List<String> serialNums) {
        Session session = sessionFactory.getCurrentSession();
        return findMaterialAllocationWithCompletionsSerials(session, workOrder, stepOrder, subStepOrder, businessUnit, serialNums);
    }

    public List<ImMaterialAllocation> findMaterialAllocationWithCompletionsSerials(Session session, String workOrder, Long stepOrder, Long subStepOrder, String businessUnit,
                                                                                   List<String> serialNums) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append( " SELECT IMA.*\n");
        sql.append( " FROM IM_MATERIAL_ALLOCATION IMA\n");
        sql.append( " JOIN SN_LOWER_LEVEL SLL ON\n");
        sql.append( " IMA.SN_LOWER_LEVEL_PK = SLL.SN_LOWER_LEVEL_PK\n");
        sql.append( " JOIN SN_UPPER_LEVEL SUL ON\n");
        sql.append( " SUL.ULSN = SLL.LL_ULSN\n");
        sql.append( " AND SUL.UL_REV = SLL.UL_REV\n");
        sql.append( " AND SUL.BUSINESS_UNIT = SLL.BUSINESS_UNIT\n");
        sql.append( " JOIN SN_LOWER_LEVEL_EXT SLLE ON\n");
        sql.append( " SLL.SN_LOWER_LEVEL_PK = SLLE.SN_LOWER_LEVEL_PK\n");
        sql.append( " WHERE SUL.WORK_ORDER = :selectedWo\n");
        sql.append( " AND SUL.BUSINESS_UNIT = :businessUnit\n");
        sql.append( " AND SLLE.CURE_STEP_ORDER = :selectedStep\n");
        sql.append( " AND SLLE.CURE_SUB_STEP_ORDER = :selectedSubStep\n");
        sql.append( " AND SUL.R_STATUS = 'A'\n");
        sql.append( " AND SUL.UL_SERIAL_NUMBER IN (:serialNumList)\n");
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("selectedWo", workOrder);
        query.setParameter("selectedStep", stepOrder);
        query.setParameter("selectedSubStep", subStepOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("serialNumList", serialNums);

        query.addEntity(ImMaterialAllocation.class);

        List<ImMaterialAllocation> response = query.list();

        return response;

    }



    public SfeWorkOrderGroups getWorkOrderGroupBySnsnAndGroupNumber(Session session, long snsn, String groupNumber, String businessUnit, String serialNum) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" Select swg.*\n");
        sb.append(" From SFE_WORK_ORDER_GROUPS swg\n");
        sb.append(" WHERE swg.SNSN = :snsn \n");
        sb.append(" AND swg.BUSINESS_UNIT = :businessUnit \n");
        sb.append(" AND swg.GROUP_NUMBER = :groupNumber \n");
        if(serialNum != null) {
            sb.append(" AND (swg.SERIALNUM = :serialNum OR swg.SERIALNUM IS NULL)\n");
        } else {
            sb.append(" AND swg.SERIALNUM is NULL\n");
        }

        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("snsn", snsn);
        query.setParameter("groupNumber", groupNumber);
        query.setParameter("businessUnit", businessUnit);
        if(serialNum != null) {
            query.setParameter("serialNum", serialNum);
        }

        query.addEntity(SfeWorkOrderGroups.class);
        return (SfeWorkOrderGroups) query.uniqueResult();
    }

    public SfeWorkOrderGroups getWorkOrderGroupBySnsnAndGroupNumber(long snsn, String groupNumber, String businessUnit, String serialNum) {
        Session session = sessionFactory.getCurrentSession();
        return getWorkOrderGroupBySnsnAndGroupNumber(session, snsn, groupNumber, businessUnit, serialNum);
    }

    public List<SfeWorkOrderGroups> getWorkOrderGroupBySnsnAndBu(long snsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(SfeWorkOrderGroups.class, conditions);
    }

    public List<SfeWorkOrderGroups> getGroupListBySerials(List<String> serials, String businessUnit, long stepSn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "serialNum", serials));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", stepSn));
        return queryList(SfeWorkOrderGroups.class, conditions);
    }

    public List<SfeWorkOrderGroups> getGroupListByGroupNumberAndBu(String groupNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "groupNumber", groupNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(SfeWorkOrderGroups.class, conditions);
    }

    public void saveOrUpdateSfeWorkOrderGroupsList(List <SfeWorkOrderGroups> sfeWorkOrderGroupsList, boolean isNew) throws  Exception {
        saveOrUpdateSfeWorkOrderGroupsList(sfeWorkOrderGroupsList, isNew, null, null);
    }

    public void saveOrUpdateSfeWorkOrderGroupsList(Session session, List <SfeWorkOrderGroups> sfeWorkOrderGroupsList, boolean isNew,
                                                   List<SfeBatchRecordsDTO> batchRecordsDtos, List<OpTimeLapseBatchRel> timeLapseRelToSave) throws  Exception {
        for (SfeWorkOrderGroups sfeWorkOrderGroup : sfeWorkOrderGroupsList) {
            if (isNew) {
                session.save(sfeWorkOrderGroup);
            } else {
                session.update(sfeWorkOrderGroup);
            }
            SfeWorkOrderGroupsHist workOrderGroupsHistHist = new SfeWorkOrderGroupsHist();
            BeanUtils.copyProperties(sfeWorkOrderGroup, workOrderGroupsHistHist);
            session.save(workOrderGroupsHistHist);
        }
        if (!isNull(batchRecordsDtos) && !batchRecordsDtos.isEmpty()) {
            for (SfeBatchRecordsDTO sfeBatchRecordDto : batchRecordsDtos) {
                SfeBatchRecords sfeBatchRecords = sfeBatchRecordDto.getBatchReocord();
                session.save(sfeBatchRecords);
                sfeBatchRecordDto.getBatchReocord().setSfeBatchRecordsPk(sfeBatchRecords.getSfeBatchRecordsPk());
                SfeBatchRecordsHist batchRecordHist = new SfeBatchRecordsHist();
                BeanUtils.copyProperties(sfeBatchRecords, batchRecordHist);
                session.save(batchRecordHist);
                logger.error("1992589 - Saved Batch record. Snsn: " + sfeBatchRecords.getSnsn() + " Batch Pk: " + sfeBatchRecords.getSfeBatchRecordsPk());
                if(!isNull(sfeBatchRecordDto.getSerialNumbersAssociatedToBatch()) && !sfeBatchRecordDto.getSerialNumbersAssociatedToBatch().isEmpty()) {
                    for(SfeBatchToSerialNums relation : sfeBatchRecordDto.getSerialNumbersAssociatedToBatch()) {
                        relation.setSfeBatchRecordsPk(sfeBatchRecords.getSfeBatchRecordsPk());
                        logger.error("1992589 - Batch to Serial Rel record save is started from updateOrSaveSfeBatchRecords method.");
                        session.save(relation);
                        logger.error("1992589 - Batch to Serial Rel record save is completed from updateOrSaveSfeBatchRecords method. The record is: " + relation.toString());
                    }
                }
            }
        }
        if (!isNull(timeLapseRelToSave) && !timeLapseRelToSave.isEmpty()) {
            for (OpTimeLapseBatchRel timeLapseRel: timeLapseRelToSave) {
                session.save(timeLapseRel);
            }
        }
    }

    public void saveOrUpdateSfeWorkOrderGroupsList(List <SfeWorkOrderGroups> sfeWorkOrderGroupsList, boolean isNew,
                                                   List<SfeBatchRecordsDTO> batchRecordsDtos, List<OpTimeLapseBatchRel> timeLapseRelToSave) throws  Exception {
            Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for (SfeWorkOrderGroups sfeWorkOrderGroup : sfeWorkOrderGroupsList) {
                if (isNew) {
                    session.save(sfeWorkOrderGroup);
                } else {
                    session.update(sfeWorkOrderGroup);
                }
                SfeWorkOrderGroupsHist workOrderGroupsHistHist = new SfeWorkOrderGroupsHist();
                BeanUtils.copyProperties(sfeWorkOrderGroup, workOrderGroupsHistHist);
                session.save(workOrderGroupsHistHist);
            }
            if (!isNull(batchRecordsDtos) && !batchRecordsDtos.isEmpty()) {
                for (SfeBatchRecordsDTO sfeBatchRecordDto : batchRecordsDtos) {
                    SfeBatchRecords sfeBatchRecords = sfeBatchRecordDto.getBatchReocord();
                    session.save(sfeBatchRecords);
                    sfeBatchRecordDto.getBatchReocord().setSfeBatchRecordsPk(sfeBatchRecords.getSfeBatchRecordsPk());
                    SfeBatchRecordsHist batchRecordHist = new SfeBatchRecordsHist();
                    BeanUtils.copyProperties(sfeBatchRecords, batchRecordHist);
                    session.save(batchRecordHist);
                    if(!isNull(sfeBatchRecordDto.getSerialNumbersAssociatedToBatch()) && !sfeBatchRecordDto.getSerialNumbersAssociatedToBatch().isEmpty()) {
                        for(SfeBatchToSerialNums relation : sfeBatchRecordDto.getSerialNumbersAssociatedToBatch()) {
                            relation.setSfeBatchRecordsPk(sfeBatchRecords.getSfeBatchRecordsPk());
                            session.save(relation);
                        }
                    }
                }
            }
            if (!isNull(timeLapseRelToSave) && !timeLapseRelToSave.isEmpty()) {
                for (OpTimeLapseBatchRel timeLapseRel: timeLapseRelToSave) {
                    session.save(timeLapseRel);
                }
            }
            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }

    public List<SnAssetCustomData> getSnAssetCustomDataBySnCustomDataPk(long snCustomDataPk) {
        Session session = sessionFactory.getCurrentSession();
        return getSnAssetCustomDataBySnCustomDataPk(session, snCustomDataPk);
    }

    public List<SnAssetCustomData> getSnAssetCustomDataBySnCustomDataPk(Session session, long snCustomDataPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snCustomDataPk", snCustomDataPk));
        if(session != null) {
            return queryList(SnAssetCustomData.class, conditions, session);
        } else {
            return queryList(SnAssetCustomData.class, conditions);
        }
    }

    public List<SnAssetCustomData> getSnAssetCustomDataListBySnCustomPkList(List<Long> snCustomDataPkList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "snCustomDataPk", snCustomDataPkList));
        return queryList(SnAssetCustomData.class, conditions);
    }

    public List<SnCustomData> getUndefinedAssetCustomDataListBySnCustomPkList(List<Long> snCustomDataPkList) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(1024);
        sb.append(" Select SNCD.* \n");
        sb.append(" From SN_CUSTOM_DATA SNCD \n");
        sb.append(" Join G_UI_ELEMENTS GUE On SNCD.G_UI_ELEMENTS_FK = GUE.G_UI_ELEMENTS_PK \n");
        sb.append(" WHERE SNCD.SN_CUSTOM_DATA_PK In (:snCustomDataPkList) \n");
        sb.append(" AND GUE.ELEMENT_TYPE = :elementType \n");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(SnCustomData.class);

        query.setParameterList("snCustomDataPkList", snCustomDataPkList);
        query.setParameter("elementType", "recordAsset");

        List<SnCustomData> undefinedAssetList = query.getResultList();
        return undefinedAssetList;
    }

    public SnAssetCustomData getSnAssetCustomDataBySnCustomDataPkAndGroupNo(long snCustomDataPk, long groupNo) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snCustomDataPk", snCustomDataPk));
        conditions.add(new QueryCondition(ConditionType.EQ, "groupNo", groupNo));
        return querySingle(SnAssetCustomData.class, conditions);
    }

    public List<SnAssetCustomData> getSnAssetCustomDataBySnCustomDataPkList(List<Long> snCustomDataPkList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "snCustomDataPk", snCustomDataPkList));
        return queryList(SnAssetCustomData.class, conditions);
    }

    public List<SnTransSpecInstRel> getSnTransSpecInstRelForOpStep( String workOrder, String operationCode,
                                                                    long stepOrder, long subStepOrder, String businessUnit) {
        StringBuilder sql = new StringBuilder( 512 );
        sql.append( "SELECT SN_TRANS_SPEC_INST_REL.SN_TRANS_SPEC_INST_REL_PK, \n" +
                "       SN_TRANS_SPEC_INST_REL.SNSN, \n" +
                "       SN_TRANS_SPEC_INST_REL.REVISION, \n" +
                "       SN_TRANS_SPEC_INST_REL.BUSINESS_UNIT, \n" +
                "       SN_TRANS_SPEC_INST_REL.SPEC_INST_SN, \n" +
                "       SN_TRANS_SPEC_INST_REL.SPEC_INST_REV \n" +
                " FROM SN_TRANS_SPEC_INST_REL \n" +
                " WHERE SNSN = (SELECT MIN(STEP_SN)\n " +
                "              FROM G_WORK_ORDER_OPERATION_STEPS " + getNolockString() +
                "                   WHERE WORK_ORDER = :workOrder\n" +
                "                       AND OPERATION_CODE = :operationCode\n" +
                "                       AND STEP_ORDER       = :stepOrder\n" +
                "                       AND STEP_ORDER_SUB   = :subStepOrder\n" +
                "                       AND BUSINESS_UNIT    = :businessUnit)" +
                "   AND BUSINESS_UNIT = :businessUnit" );
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter( "workOrder", workOrder );
        query.setParameter( "operationCode", operationCode );
        query.setParameter( "stepOrder", stepOrder );
        query.setParameter( "subStepOrder", subStepOrder );
        query.setParameter( "businessUnit", businessUnit );

        query.addEntity(SnTransSpecInstRel.class);

        List<SnTransSpecInstRel> result = query.list();
        return result;
    }

    public List<SfeWorkOrderGroups> getAllOpenWoGroupsByBu(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "groupStatus", "O"));
        return queryList(SfeWorkOrderGroups.class, conditions);
    }

    public List<SfeBatchRecordsHist> getBatchRecordsHistoryByBatchPk(long sfeBatchRecordsPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "sfeBatchRecordsPk", sfeBatchRecordsPk));
        return queryList(SfeBatchRecordsHist.class, conditions);
    }

    public List<SnCustomData> getCustomDataListBySnsnAndBatchNumber(long snsn, String batchNumber, String businessUnit) {
        List<QueryCondition>  conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "batchNumber", batchNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(SnCustomData.class, conditions);
    }

    public List<SfeWorkOrderGroupsHist> getGroupRecordsHistByGroupPk(long sfeWorkOrderGroupsPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "sfeWorkOrderGroupsPk", sfeWorkOrderGroupsPk));
        return queryList(SfeWorkOrderGroupsHist.class, conditions);
    }

    public List<SnTransHist> getSnTransHistListForAOpStep(String workOrder, String operationCode, Long stepOrder, Long stepOrderSub, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "operation", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        return queryList(SnTransHist.class, conditions);
    }

    public List<SnCustomData> getCustomDataListBySnsn(long snsn, String businessUnit) {
        List<QueryCondition>  conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snsn", snsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(SnCustomData.class, conditions);
    }

    public List<DataSegmentExportDTO> getDataSegmentExportListing(QueryOptionsDTO qOptions, String businessUnit, List<String> businessUnitList) throws SQLException {
        StringBuilder sql = new StringBuilder(4096);
        getSelectListForDataSegmentExportQuery(sql);

        for(SelectDTO s : qOptions.getSelects()) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        getFromListForDataSegmentExportQuery(sql);


        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }

        sql.append(" WHERE SN_CUSTOM_DATA.BUSINESS_UNIT = :businessUnit ");

        for(String crit : qOptions.getCriteria()) {
            crit = handleAdditionalCriteriaForRecordAssetSegment(crit, sql);
            sql.append(crit);
            sql.append("\n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);

        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }

        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        List<Object[]> queryResponse = query.list();
        List<DataSegmentExportDTO> response = new ArrayList();

        for(Object[] element : queryResponse) {
            DataSegmentExportDTO dataSegmentExportDto = new DataSegmentExportDTO(element);
            response.add(dataSegmentExportDto);
        }

        return response;
    }

    private String handleAdditionalCriteriaForRecordAssetSegment(String crit, StringBuilder sql) {
        if(crit.contains("DUMMY_ASSET_NUM_FIELD")) {
            sql.append("( G_UI_ELEMENTS.ATTRIBUTES LIKE '%assetNumber%') AND\n");
            crit = crit.replace("DUMMY_ASSET_NUM_FIELD", "ASSET_VALUE");
        } else if(crit.contains("DUMMY_ASSET_FAMILY_FIELD")) {
            sql.append("( G_UI_ELEMENTS.ATTRIBUTES LIKE '%assetFamily%') AND\n");
            crit = crit.replace("DUMMY_ASSET_FAMILY_FIELD", "ASSET_VALUE");
        }
        return crit;
    }

    private void getSelectListForDataSegmentExportQuery(StringBuilder sql) {
        sql.append(" SELECT SN_TRANS_HIST.WORK_ORDER, \n"); //0
        sql.append(" SN_TRANS_HIST.PART_NUMBER, \n");
        sql.append(" SN_TRANS_HIST.PART_REV, \n");
        sql.append(" G_WORK_ORDERS.ROUTING_REVISION, \n");
        sql.append(" G_WORK_ORDERS.ALTERNATE, \n"); //4
        sql.append(" SN_TRANS_HIST.STEP_ORDER, \n");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_DESC, \n");
        sql.append(" SN_TRANS_HIST.STEP_ORDER_SUB, \n");
        sql.append(" G_OPERATION.OPERATION_CODE, \n"); //8
        sql.append(" G_OPERATION.OPERATION_DESC, \n");
        sql.append(" SN_CUSTOM_DATA.SN_TRANS_HIST_SNSN, \n");
        sql.append(" SN_TRANS_HIST.SERIALNUM, \n");
        sql.append(" SN_TRANS_HIST.LOT_CODE, \n"); //12
        sql.append(" SN_TRANS_HIST.OPERATOR, \n");
        sql.append(" SN_TRANS_HIST.OPDATETIME, \n");
        sql.append(" SN_TRANS_HIST.WORK_SHIFT, \n");
        sql.append(" G_UI_ELEMENTS.MACHINE_DATA_DEVICE_ID, \n"); //16
        sql.append(" G_UI_ELEMENTS.ELEMENT_TYPE, \n");
        sql.append(" G_UI_ELEMENTS.REVISION, \n");
        sql.append(" G_UI_ELEMENTS.LABEL, \n");
        sql.append(" G_UI_ELEMENTS.ATTRIBUTES, \n"); //20
        sql.append(" SN_CUSTOM_DATA.TEXT_VALUE, \n");
        sql.append(" SN_CUSTOM_DATA.NUMBER_VALUE, \n");
        sql.append(" SN_CUSTOM_DATA.DATE_VALUE, \n");
        sql.append(" SN_CUSTOM_DATA.TEXT_MTSN, \n"); //24
        sql.append(" SN_ASSET_CUSTOM_DATA.ASSET_VALUE,  \n");
        sql.append(" SN_CUSTOM_DATA.BATCH_NUMBER,  \n");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.STEP_SN,  \n");
        sql.append(" SN_CUSTOM_DATA.ELEMENT_ID,  \n"); //28
        sql.append(" SN_CUSTOM_DATA.BUSINESS_UNIT,  \n");
        sql.append(" G_OPERATION.G_OPERATION_PK,\n");
        sql.append(" SN_CUSTOM_DATA.G_UI_ELEMENTS_FK,\n");
        sql.append(" SN_CUSTOM_DATA.SCREEN_NAME, \n"); //32
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION, \n");
        sql.append(" SN_CUSTOM_DATA.START_TIME, \n");
        sql.append(" SN_CUSTOM_DATA.END_TIME, \n");
        sql.append(" SN_CUSTOM_DATA.ELAPSED_TIME, \n"); //36
        sql.append(" G_UI_ELEMENTS.DEFAULT_SEGMENT_LABEL \n"); //37

    }

    private void getFromListForDataSegmentExportQuery(StringBuilder sql) {
        sql.append(" FROM \n");
        sql.append(" 	SN_CUSTOM_DATA SN_CUSTOM_DATA \n");
        sql.append(" JOIN SN_TRANS_HIST ON \n");
        sql.append(" 	SN_CUSTOM_DATA.SN_TRANS_HIST_SNSN = SN_TRANS_HIST.SNSN \n");
        sql.append(" 	AND SN_CUSTOM_DATA.BUSINESS_UNIT = SN_TRANS_HIST.BUSINESS_UNIT \n");
        sql.append(" JOIN G_WORK_ORDERS G_WORK_ORDERS ON \n");
        sql.append(" 	SN_TRANS_HIST.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
        sql.append(" 	AND SN_TRANS_HIST.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
        sql.append(" JOIN G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS "+getNolockString()+" ON \n");
        sql.append(" 	SN_TRANS_HIST.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER \n");
        sql.append(" 	AND SN_TRANS_HIST.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER \n");
        sql.append(" 	AND SN_TRANS_HIST.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB \n");
        sql.append(" 	AND SN_TRANS_HIST.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT \n");
        sql.append("    AND G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN \n ");
        sql.append(" (  SELECT MAX (mxstep.STEP_SN) \n ");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS mxstep "+getNolockString());
        sql.append(" WHERE     mxstep.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n ");
        sql.append(" AND mxstep.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT \n ");
        sql.append(" AND mxstep.AUDIT_TRAIL_REVISION <= G_WORK_ORDERS.AUDIT_TRAIL_REVISION \n ");
        sql.append(" GROUP BY mxstep.GROUP_ID) \n ");
        sql.append(" AND (G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A') \n ");
        sql.append(" JOIN G_OPERATION G_OPERATION ON \n");
        sql.append(" 	G_OPERATION.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE \n");
        sql.append(" 	AND G_OPERATION.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append(" 	AND ((G_OPERATION.PLAN_NUMBER = G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER \n");
        sql.append(" 	AND G_OPERATION.PLAN_REVISION = G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION) \n");
        sql.append(" 	OR (G_OPERATION.PLAN_NUMBER = 0 \n");
        sql.append(" 	AND G_OPERATION.PLAN_REVISION = 0 \n");
        sql.append(" 	AND G_OPERATION.OPERATION_CODE not in ( \n");
        sql.append(" 	SELECT \n");
        sql.append(" 		go3.OPERATION_CODE \n");
        sql.append(" 	FROM \n");
        sql.append(" 		G_OPERATION go3 \n");
        sql.append(" 	WHERE \n");
        sql.append(" 		go3.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE \n");
        sql.append(" 		AND go3.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append(" 		AND go3.PLAN_NUMBER = G_WORK_ORDER_OPERATION_STEPS.PLAN_NUMBER \n");
        sql.append(" 		AND go3.PLAN_REVISION = G_WORK_ORDER_OPERATION_STEPS.PLAN_REVISION))) \n");
        sql.append(" JOIN G_UI_ELEMENTS G_UI_ELEMENTS ON \n");
        sql.append(" 	SN_CUSTOM_DATA.ELEMENT_ID = G_UI_ELEMENTS.ELEMENT_ID \n");
        sql.append(" 	AND ((G_UI_ELEMENTS.REVISION = ( \n");
        sql.append(" 	SELECT \n");
        sql.append(" 		gurte.G_UI_ELEMENTS_REVISION \n");
        sql.append(" 	FROM \n");
        sql.append(" 		G_UI_RECORDS_TO_ELEMENTS gurte \n");
        sql.append(" 	JOIN G_UI_CUSTOM_RECORDS gucr on \n");
        sql.append(" 		gucr.G_UI_CUSTOM_RECORDS_PK = gurte.G_UI_CUSTOM_RECORDS_PK \n");
        sql.append(" 		AND G_UI_ELEMENTS.ELEMENT_ID = gurte.G_UI_ELEMENTS_PK \n");
        sql.append(" 		AND gurte.SCREEN_NAME = 'shopData' \n");
        sql.append(" 	WHERE \n");
        sql.append(" 		gucr.MODULE_NAME = 'SN' \n");
        sql.append(" 		AND gucr.MODULE_FK = G_OPERATION.G_OPERATION_PK \n");
        sql.append(" 		AND gucr.MODULE_REV <= G_OPERATION.REVISION \n");
        sql.append(" 		AND gucr.REVISION = ( \n");
        sql.append(" 		SELECT \n");
        sql.append(" 			MAX(REVISION) \n");
        sql.append(" 		FROM \n");
        sql.append(" 			G_UI_CUSTOM_RECORDS gucr2 \n");
        sql.append(" 			WHERE gucr2.MODULE_NAME = 'SN' \n");
        sql.append(" 			AND gucr2.MODULE_FK = G_OPERATION.G_OPERATION_PK \n");
        sql.append(" 			AND gucr2.MODULE_REV <= G_OPERATION.REVISION ))) \n");
        sql.append(" 	OR (G_UI_ELEMENTS.REVISION in ( \n");
        sql.append(" 	SELECT \n");
        sql.append(" 		gurte.G_UI_ELEMENTS_REVISION \n");
        sql.append(" 	FROM \n");
        sql.append(" 		G_UI_RECORDS_TO_ELEMENTS gurte \n");
        sql.append(" 	JOIN G_UI_CUSTOM_RECORDS gucr on \n");
        sql.append(" 		gucr.G_UI_CUSTOM_RECORDS_PK = gurte.G_UI_CUSTOM_RECORDS_PK \n");
        sql.append(" 		AND G_UI_ELEMENTS.ELEMENT_ID = gurte.G_UI_ELEMENTS_PK \n");
        sql.append(" 		AND gurte.SCREEN_NAME = 'specificInstructions' \n");
        sql.append(" 	JOIN SN_SPEC_INSTRUCTIONS ssi ON \n");
        sql.append(" (ssi.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER OR ssi.WORK_ORDER  = 'N/A') \n");
        sql.append(" AND (ssi.PART_NUMBER = G_WORK_ORDERS.PART_NUMBER OR ssi.PART_NUMBER  = 'N/A') \n");
        sql.append(" 		AND ssi.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE \n");
        sql.append(" 		AND ssi.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT \n");
        sql.append(" 		AND ssi.R_STATUS = 'A' \n");
        sql.append(" AND (ssi.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER OR ssi.STEP_ORDER = 0 OR ssi.STEP_ORDER is NULL) \n");
        sql.append(" AND (ssi.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB OR ssi.STEP_ORDER_SUB = 0 OR ssi.STEP_ORDER_SUB is NULL) \n");
        sql.append(" AND (ssi.PART_REVISION = G_WORK_ORDERS.PART_REVISION  OR ssi.PART_REVISION = 'N/A') \n");
        sql.append(" 	WHERE \n");
        sql.append(" 		gucr.MODULE_NAME = 'SNS' \n");
        sql.append(" 		AND gucr.MODULE_FK = ssi.SN_SPEC_INSTRUCTIONS_PK \n");
        sql.append(" 		AND gucr.MODULE_REV <= ssi.SPEC_INST_REV \n");
        sql.append(" 		AND gucr.REVISION = ( \n");
        sql.append(" 		SELECT \n");
        sql.append(" 			MAX(REVISION) \n");
        sql.append(" 		FROM \n");
        sql.append(" 			G_UI_CUSTOM_RECORDS gucr2  \n");
        sql.append(" 			WHERE gucr2.MODULE_NAME = 'SNS' \n");
        sql.append(" 			AND gucr2.MODULE_FK = ssi.SN_SPEC_INSTRUCTIONS_PK \n");
        sql.append(" 			AND gucr2.MODULE_REV <= ssi.SPEC_INST_REV ) ))) \n");
        sql.append("  LEFT JOIN SN_ASSET_CUSTOM_DATA SN_ASSET_CUSTOM_DATA ON \n");
        sql.append("  SN_ASSET_CUSTOM_DATA.SN_CUSTOM_DATA_PK  = SN_CUSTOM_DATA.SN_CUSTOM_DATA_PK \n");
    }

    public List<DataSegmentSupOverride> getDataSegmentSupOverrideList(long batchPk, long elementId, long elementRevision, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "batchPk", batchPk));
        conditions.add(new QueryCondition(ConditionType.EQ, "elementId", elementId));
        conditions.add(new QueryCondition(ConditionType.EQ, "elementRevision", elementRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(DataSegmentSupOverride.class, conditions);
    }

    public List<SFEWorkOrderDTO> getAllActiveSFEWorkOrder(String sqlCondition, List<String> businessUnitList,
                                                          List<Long> visitedWorkOrders,
                                                          List<Long> visitedSteps,
                                                          List<Long> visitedMaterials,
                                                          boolean hasOperationStepRelatedConditions,
                                                          boolean hasAllocationConditions,
                                                          boolean customElementRequired,
                                                          boolean timeControlledRequired,
                                                          boolean timeLapseRequired,
                                                          QueryOptionsDTO qOptions) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT DISTINCT G_WORK_ORDERS.G_WORK_ORDERS_PK, \n");
        sql.append("        G_WORK_ORDERS.WORK_ORDER, \n");
        sql.append("        G_WORK_ORDERS.PART_NUMBER, \n");
        sql.append("        G_WORK_ORDERS.BUSINESS_UNIT, \n");
        sql.append("        G_WORK_ORDERS.AUDIT_TRAIL_REVISION \n");
        if(hasOperationStepRelatedConditions) {
            sql.append("        , \n");
            sql.append("        G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPER_STEPS_PK, \n");
            sql.append("        G_WORK_ORDER_OPERATION_STEPS.WORK_CENTER, \n");
            sql.append("        G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, \n");
            sql.append("        G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, \n");
            sql.append("        G_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS, \n");
            sql.append("        G_WORK_ORDER_OPERATION_STEPS.STEP_SN, \n");
            sql.append("        G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB, \n");
            sql.append("        G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION, \n");
            sql.append("        G_OPERATION_HIST.G_OPERATION_PK \n");
        }
        if(hasAllocationConditions) {
            sql.append("        , \n");
            sql.append("        IM_MATERIAL_ALLOCATION.IM_MATERIAL_ALLOCATION_PK, \n");
            sql.append("        IM_MATERIAL_ALLOCATION.COOLER_EXPIRATION_DATE, \n");
            sql.append("        IM_MATERIAL_ALLOCATION.REMAINING_COOLER_MINUTES, \n");
            sql.append("        TCM_INVENTORY.INVENTORY_ITEM_NUMBER, \n");
            sql.append("        TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, \n");
            sql.append("        TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE, \n");
            sql.append("        TCM_TRANSACTION.ROOM_TEMP_EXPIRATION \n");
        }

        sql.append("FROM G_WORK_ORDERS \n");
        if(hasOperationStepRelatedConditions) {
            sql.append("LEFT JOIN G_WORK_ORDER_OPERATION_STEPS "+getNolockString());
            sql.append("        ON G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
            sql.append("        AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
            if(visitedSteps != null && !visitedSteps.isEmpty()) {
                sql.append("        AND G_WORK_ORDER_OPERATION_STEPS.G_WORK_ORDER_OPER_STEPS_PK NOT IN (:visitedSteps) \n");
            }
            sql.append("        AND G_WORK_ORDER_OPERATION_STEPS.AUDIT_TRAIL_REVISION = (select MAX(GWOS.AUDIT_TRAIL_REVISION) from G_WORK_ORDER_OPERATION_STEPS GWOS "+getNolockString()+" where   \n");
            sql.append("                GWOS.GROUP_ID = G_WORK_ORDER_OPERATION_STEPS.GROUP_ID\n");
            sql.append("                AND GWOS.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT) \n");
            sql.append("        AND G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A' \n");

            sql.append("LEFT JOIN G_OPERATION_HIST \n");
            sql.append("       ON G_OPERATION_HIST.G_OPERATION_HIST_PK = G_WORK_ORDER_OPERATION_STEPS.G_OPERATION_HIST_PK \n");
        }
        if(hasAllocationConditions) {
            sql.append("LEFT JOIN IM_MATERIAL_ALLOCATION \n");
            sql.append("       ON IM_MATERIAL_ALLOCATION.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
            sql.append("       AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
            sql.append("       AND IM_MATERIAL_ALLOCATION.DATE_CURED IS NULL \n");
            if(visitedMaterials != null && !visitedMaterials.isEmpty()) {
                sql.append("       AND IM_MATERIAL_ALLOCATION.IM_MATERIAL_ALLOCATION_PK NOT IN (:visitedMaterials) \n");
            }
            sql.append("LEFT JOIN TCM_INVENTORY \n");
            sql.append("       ON TCM_INVENTORY.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER \n");
            sql.append("       AND TCM_INVENTORY.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT \n");
            sql.append("LEFT JOIN TCM_TRANSACTION \n");
            sql.append("       ON TCM_TRANSACTION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER \n");
            sql.append("       AND TCM_TRANSACTION.STATUS_TYPE = 'OUT' \n");
            sql.append("       AND TCM_TRANSACTION.R_STATUS = 'A' \n");
            sql.append("       AND TCM_TRANSACTION.TRANSACTION_SN = TCM_INVENTORY.TRANSACTION_SN \n");
            sql.append("       AND TCM_TRANSACTION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT \n");
        }
        sql.append("WHERE G_WORK_ORDERS.WORK_ORDER_STATUS != 'CLS' AND G_WORK_ORDERS.BUSINESS_UNIT IN ( :businessUnitList ) \n");
        if(visitedWorkOrders != null && !visitedWorkOrders.isEmpty()) {
            sql.append(" AND G_WORK_ORDERS.G_WORK_ORDERS_PK NOT IN (:visitedWorkOrders) \n");
        }
        if (sqlCondition != null && !sqlCondition.trim().isEmpty()) {
            sql.append("AND " + sqlCondition);
        }

        if(customElementRequired) {
            sql.append("AND G_OPERATION_HIST.G_OPERATION_PK IS NOT NULL \n");
            sql.append("AND ( \n");
            sql.append("        SELECT count(1) from G_UI_CUSTOM_RECORDS custom \n");
            sql.append("        LEFT JOIN G_UI_RECORDS_TO_ELEMENTS relation ON relation.G_UI_CUSTOM_RECORDS_PK = custom.G_UI_CUSTOM_RECORDS_PK AND relation.SCREEN_NAME = 'shopData' \n");
            sql.append("        LEFT JOIN G_UI_ELEMENTS elements ON relation.G_UI_ELEMENTS_PK = elements.ELEMENT_ID AND relation.G_UI_ELEMENTS_REVISION = elements.REVISION \n");
            sql.append("        WHERE custom.MODULE_NAME = 'SN' \n");
            sql.append("        AND custom.MODULE_FK = G_OPERATION_HIST.G_OPERATION_PK \n");
            sql.append("        AND custom.MODULE_REV = G_OPERATION_HIST.REVISION \n");
            sql.append("        AND custom.REVISION = ( SELECT MAX(max_custom.REVISION) \n");
            sql.append("                                FROM G_UI_CUSTOM_RECORDS max_custom \n");
            sql.append("                                WHERE max_custom.MODULE_NAME = 'SN' \n");
            sql.append("                                AND max_custom.MODULE_FK = custom.MODULE_FK \n");
            sql.append("                                AND max_custom.MODULE_REV = custom.REVISION ) \n");
            sql.append("        AND elements.ELEMENT_TYPE IS NOT NULL \n");
            if(timeControlledRequired) {
                sql.append("        AND elements.ELEMENT_TYPE = 'timeControlled' \n");
            }
            if(timeLapseRequired) {
                sql.append("        AND elements.ELEMENT_TYPE = 'timeLapseEvent' \n");
            }
            sql.append(") > 0 \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);

        if(visitedWorkOrders != null && !visitedWorkOrders.isEmpty()) {
            query.setParameterList("visitedWorkOrders", visitedWorkOrders);
        }
        if(hasOperationStepRelatedConditions && visitedSteps != null && !visitedSteps.isEmpty()) {
            query.setParameterList("visitedSteps", visitedSteps);
        }
        if(hasAllocationConditions && visitedMaterials != null && !visitedMaterials.isEmpty()) {
            query.setParameterList("visitedMaterials", visitedMaterials);
        }
        qOptions.setQueryParameter(query, sql.toString());

        List<Object[]> queryResponse = query.list();

        List<SFEWorkOrderDTO> results = new ArrayList<>();
        for(Object item[] : queryResponse) {
            SFEWorkOrderDTO sfeWorkOrder = new SFEWorkOrderDTO();
            int it = 0;
            sfeWorkOrder.setGWorkOrderPk((item[it] != null) ? ((BigDecimal) item[it]).longValue() : null);
            it++;
            sfeWorkOrder.setWorkOrder((item[it] != null) ? (String)item[it] : null);
            it++;
            sfeWorkOrder.setPartNumber((item[it] != null) ? (String) item[it] : null);
            it++;
            sfeWorkOrder.setBusinessUnit((item[it] != null) ? (String)item[it] : null);
            it++;
            sfeWorkOrder.setAuditTrailRevision((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
            if(hasOperationStepRelatedConditions) {
                it++;
                sfeWorkOrder.setGWorkOrderOperStepsPk((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
                it++;
                sfeWorkOrder.setWorkCenter((item[it] != null) ? (String) item[it] : null);
                it++;
                sfeWorkOrder.setStepOrder((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
                it++;
                sfeWorkOrder.setOperationCode((item[it] != null) ? (String) item[it] : null);
                it++;
                sfeWorkOrder.setOperationStatus((item[it] != null) ? (String) item[it] : null);
                it++;
                sfeWorkOrder.setStepSn((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
                it++;
                sfeWorkOrder.setStepOrderSub((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
                it++;
                sfeWorkOrder.setOpcodeRevision((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
                it++;
                sfeWorkOrder.setGOperationPk((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
            }
            if(hasAllocationConditions) {
                it++;
                sfeWorkOrder.setImMaterialAllocationPk((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
                it++;
                sfeWorkOrder.setCoolerExpirationDate((item[it] != null) ? (Date) item[it] : null);
                it++;
                sfeWorkOrder.setRemainingCoolerMinutes((item[it] != null) ? ((BigDecimal) item[it]).longValue() : null);
                it++;
                sfeWorkOrder.setInventoryItemNumber((item[it] != null) ? (String) item[it] : null);
                it++;
                sfeWorkOrder.setShelfLifeExpirationDate((item[it] != null) ? (Date) item[it] : null);
                it++;
                sfeWorkOrder.setShelfLifeWipExpirationDate((item[it] != null) ? (Date) item[it] : null);
                it++;
                sfeWorkOrder.setRoomTemperatureExpirationDate((item[it] != null) ? (Date) item[it] : null);
            }
            results.add(sfeWorkOrder);
        }

        return results;
    }

    public GItemMasterExt getItemMasterExtAssociatedWithInventory(String inventoryItemNumber, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getItemMasterExtAssociatedWithInventory(session, inventoryItemNumber, businessUnitList);
    }

    public GItemMasterExt getItemMasterExtAssociatedWithInventory(Session session, String inventoryItemNumber, List<String> businessUnitList) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT gime.*\n");
        sql.append(" FROM G_ITEM_MASTER_EXT gime\n");
        sql.append(" JOIN G_ITEM_MASTER gim ON gim.G_ITEM_MASTER_PK  = gime.G_ITEM_MASTER_PK\n");
        sql.append(" JOIN TCM_INVENTORY ti ON gim.PART_NUMBER  = ti.PART_NUMBER\n");
        sql.append(" AND ti.BUSINESS_UNIT in (:businessUnitList)\n");
        sql.append(" WHERE ti.INVENTORY_ITEM_NUMBER = :invItemNumber\n");
        sql.append(" AND gim.BUSINESS_UNIT in (:businessUnitList)\n");
        sql.append(" AND gim.R_STATUS = :rStatus\n");


        NativeQuery query = session.createNativeQuery(sql.toString(), GItemMasterExt.class);

        query.setParameter("invItemNumber", inventoryItemNumber);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("rStatus",  "A");

        List<GItemMasterExt> itemMasterExtList = query.list();

        return !itemMasterExtList.isEmpty() ? itemMasterExtList.get(0) : null;

    }

    public List<ActionItem> getActionItemList(String workOrder, String operationCode, Long stepOrder, Long stepOrderSub,
                                              String businessUnit) throws SQLException {
        return getActionItemList(workOrder, operationCode, stepOrder, stepOrderSub, businessUnit, sessionFactory.getCurrentSession());
    }

    public List<ActionItem> getActionItemList(String workOrder, String operationCode, Long stepOrder, Long stepOrderSub,
                                              String businessUnit, Session session) throws SQLException {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT \n");
        sql.append(" 	a.* \n");
        sql.append(" FROM \n");
        sql.append(" 	ACTION_ITEM a \n");
        sql.append(" INNER JOIN ( \n");
        sql.append(" 	SELECT \n");
        sql.append(" 		ACTION_ITEM_NUMBER, \n");
        sql.append(" 		BUSINESS_UNIT, \n");
        sql.append(" 		MAX(REVISION) REVISION \n");
        sql.append(" 	FROM \n");
        sql.append(" 		ACTION_ITEM \n");
        sql.append(" 	GROUP BY \n");
        sql.append(" 		ACTION_ITEM_NUMBER, \n");
        sql.append(" 		BUSINESS_UNIT \n");
        sql.append(" ) b ON \n");
        sql.append(" 	b.ACTION_ITEM_NUMBER = a.ACTION_ITEM_NUMBER \n");
        sql.append(" 	AND b.BUSINESS_UNIT = a.BUSINESS_UNIT \n");
        sql.append(" 	AND b.REVISION = a.REVISION \n");
        sql.append(" WHERE \n");
        sql.append(" 	a.WORK_ORDER = :workOrder \n");
        if (!isNullorEmpty(operationCode)) {
            sql.append("  AND a.OPERATION_CODE = :operationCode \n");
        }
        if (!isNull(stepOrder)) {
            sql.append("  AND a.STEP_ORDER = :stepOrder \n");
        }
        if (!isNull(stepOrderSub)) {
            sql.append("  AND a.STEP_ORDER_SUB = :stepOrderSub \n");
        }
        sql.append(" 	AND a.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" 	AND a.R_STATUS = 'A' \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(ActionItem.class);
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        if (!isNullorEmpty(operationCode)) {
            query.setParameter("operationCode", operationCode);
        }
        if (!isNull(stepOrder)) {
            query.setParameter("stepOrder", stepOrder);
        }
        if (!isNull(stepOrderSub)) {
            query.setParameter("stepOrderSub", stepOrderSub);
        }
        List<ActionItem> actionItemList = query.getResultList();
        return actionItemList;
    }

    public List<ActionItem> getActionItemHistory(long actionItemNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "actionItemNumber", actionItemNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));
        return queryList(ActionItem.class, conditions, orders);
    }

    public List<String> specInstByWorkOrderAndOperation(HashSet<String> workOrderOperationList, List<String> businessUnitList) throws SQLException {

        List<String> workOrderOperationsWithQuote = new ArrayList<>();
        for (String workOrderOperation : workOrderOperationList) {
            workOrderOperationsWithQuote.add(StringHelper.stringToSQLString(workOrderOperation));
        }
        String lockString = "";
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = " WITH (NOLOCK) ";
        }

        StringBuilder sql = new StringBuilder();
        sql.append("SELECT DISTINCT CONCAT(ssi.WORK_ORDER, CONCAT('@',ssi.OPERATION_CODE)) FROM SN_SPEC_INSTRUCTIONS ssi " + lockString + "\n");
        sql.append("INNER JOIN (SELECT SPEC_INST_SN, BUSINESS_UNIT, MAX(SPEC_INST_REV) as maxSpcInsRev FROM SN_SPEC_INSTRUCTIONS " + lockString + "\n");
        sql.append("GROUP BY  SPEC_INST_SN, BUSINESS_UNIT) mx on mx.BUSINESS_UNIT = ssi.BUSINESS_UNIT and \n");
        sql.append("mx.SPEC_INST_SN = ssi.SPEC_INST_SN and ssi.SPEC_INST_REV = mx.maxSpcInsRev \n");
        sql.append("INNER JOIN G_UI_CUSTOM_RECORDS gucr \n");
        sql.append("ON ssi.SN_SPEC_INSTRUCTIONS_PK  = gucr.MODULE_FK and ssi.SPEC_INST_REV = gucr.MODULE_REV and gucr.MODULE_NAME = 'SNS' \n");
        sql.append("INNER JOIN ( SELECT MODULE_FK, MODULE_NAME, MODULE_REV, MAX(REVISION) maxRev \n");
        sql.append("FROM G_UI_CUSTOM_RECORDS gucr2 " + lockString + "\n");
        sql.append("GROUP BY MODULE_FK, MODULE_NAME, MODULE_REV \n");
        sql.append(") c ON  gucr.MODULE_FK  = c.MODULE_FK AND \n");
        sql.append("gucr.REVISION = c.maxRev AND gucr.MODULE_NAME = c.MODULE_NAME and gucr.MODULE_REV = c.MODULE_REV \n");
        sql.append("INNER JOIN G_UI_RECORDS_TO_ELEMENTS gurte on gurte.G_UI_CUSTOM_RECORDS_PK = gucr.G_UI_CUSTOM_RECORDS_PK and gurte.SCREEN_NAME = 'specificInstructions' \n");
        sql.append("where " + getInClause("CONCAT(ssi.WORK_ORDER, CONCAT('@',ssi.OPERATION_CODE))", workOrderOperationsWithQuote) + " and  ssi.R_STATUS = 'A' and ssi.BUSINESS_UNIT in :businessUnitList");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);
        List<String> result = query.getResultList();

        return result;
    }

    /**
     * Fetches all custom data elements for given operation batches.
     * @param operationList List of operations containing SNSN, business unit, and batch information
     * @return List of SnCustomDataSummary objects containing all custom data
     */
    public List<SnCustomDataSummary> getCustomDataByOperationBatches(List<SFEWorkOrderDTO> operationList) throws SQLException {
        if (operationList == null || operationList.isEmpty()) {
            return new ArrayList<>();
        }

        String lockString = "";
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = " WITH (NOLOCK) ";
        }

        // Build the WHERE clause with OR conditions for each (SNSN, BU, Batch) combination
        StringBuilder whereClause = new StringBuilder();
        whereClause.append("(");

        boolean first = true;
        for (WorkOrderOperationsResponseDTO operation : operationList) {
            if (!first) {
                whereClause.append(" OR ");
            }
            whereClause.append("(scds.SNSN = ").append(operation.getStepSn());
            whereClause.append(" AND scds.BUSINESS_UNIT = ").append(StringHelper.stringToSQLString(operation.getBusinessUnit()));

            // Handle null batch numbers
            if (operation.getBatchNumber() != null && !operation.getBatchNumber().isEmpty()) {
                whereClause.append(" AND scds.BATCH_NUMBER = ").append(StringHelper.stringToSQLString(operation.getBatchNumber()));
            } else {
                whereClause.append(" AND scds.BATCH_NUMBER IS NULL");
            }

            whereClause.append(")");
            first = false;
        }
        whereClause.append(")");

        StringBuilder sql = new StringBuilder();
        sql.append("SELECT scds.* \n");
        sql.append("FROM SN_CUSTOM_DATA_SUMMARY scds ").append(lockString).append("\n");
        sql.append("WHERE ").append(whereClause).append(" \n");
        sql.append("ORDER BY scds.SNSN, scds.BATCH_NUMBER, scds.ELEMENT_ID");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery<SnCustomDataSummary> query = session.createNativeQuery(sql.toString(), SnCustomDataSummary.class);

        return query.getResultList();
    }

    public String addSerialTransactionQuery(Boolean returnJoinedQuery) {
        String lockString = "";
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = " WITH (NOLOCK) ";
        }
        StringBuilder sql = new StringBuilder();
        if(!returnJoinedQuery) {
            // Use ROW_NUMBER() to guarantee exactly one row per WORK_ORDER + BUSINESS_UNIT.
            // The old MAX(OPDATETIME) approach produced duplicates for serialized work orders
            // when multiple serials were processed at the same timestamp.
            // Bug 2676970: scope to :buList so we don't sort the entire SN_TRANS_CURR / SN_TRANS_HIST
            // tables on Qarbon. Downstream joins restrict to the same BUs anyway, so the filter does
            // not change the result set.
            sql.append(",SNTransCurr AS (\n");
            sql.append("SELECT WORK_ORDER, BUSINESS_UNIT, LAST_OPERATION, \n");
            sql.append("STEP_ORDER, \n");
            sql.append("STEP_ORDER_SUB, \n");
            sql.append("NEXT_OPERATION_STEP_ORDER, \n");
            sql.append("NEXT_OPERATION_STEP_ORDER_SUB,  \n");
            sql.append("NEXT_WORK_CENTER,  \n");
            sql.append("NEXT_OPERATION  \n");
            sql.append("FROM (\n");
            sql.append("SELECT WORK_ORDER, BUSINESS_UNIT, LAST_OPERATION, STEP_ORDER, STEP_ORDER_SUB, \n");
            sql.append("NEXT_OPERATION_STEP_ORDER, NEXT_OPERATION_STEP_ORDER_SUB, NEXT_WORK_CENTER, NEXT_OPERATION, \n");
            sql.append("ROW_NUMBER() OVER (PARTITION BY WORK_ORDER, BUSINESS_UNIT ORDER BY OPDATETIME DESC) AS rn \n");
            sql.append("FROM SN_TRANS_CURR " + lockString + "\n");
            sql.append("WHERE BUSINESS_UNIT IN ( :buList ) \n");
            sql.append(") t \n");
            sql.append("WHERE t.rn = 1 \n");
            sql.append(")\n");

            sql.append(",SNTransHist AS ( \n");
            sql.append("SELECT WORK_ORDER, BUSINESS_UNIT, NEXT_OPERATION \n");
            sql.append("FROM (\n");
            sql.append("SELECT WORK_ORDER, BUSINESS_UNIT, NEXT_OPERATION, \n");
            sql.append("ROW_NUMBER() OVER (PARTITION BY WORK_ORDER, BUSINESS_UNIT ORDER BY OPDATETIME DESC) AS rn \n");
            sql.append("FROM SN_TRANS_HIST " + lockString + "\n");
            sql.append("WHERE BUSINESS_UNIT IN ( :buList ) \n");
            sql.append(") t \n");
            sql.append("WHERE t.rn = 1 \n");
            sql.append(") \n");
        } else {
            sql.append("LEFT JOIN SNTransCurr SN_TRANS_CURR ON SN_TRANS_CURR.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND SN_TRANS_CURR.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
            sql.append("LEFT JOIN SNTransHist SN_TRANS_HIST ON SN_TRANS_HIST.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND SN_TRANS_HIST.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
        }

        return sql.toString();
    }

    /**
     * Bug 2676970: appends the four work-order aggregations as correlated OUTER APPLY inline views
     * instead of whole-table GROUP BY / ROW_NUMBER CTEs. Each APPLY is correlated on
     * (WORK_ORDER, BUSINESS_UNIT) so it is evaluated for the driving G_WORK_ORDERS rows and, backed by
     * the covering indexes added in o260612a / m260612a, resolves to an index range scan / top-1 seek
     * rather than scanning G_SERIAL_ASSIGN / NONCONFORM / SN_TRANS_CURR / SN_TRANS_HIST in full.
     *
     * <p>Aliases (sc, onc, SN_TRANS_CURR, SN_TRANS_HIST) and exposed column names are kept identical to
     * the previous CTE joins, so the positional DTO mapping in {@link #mapWorkOrderRowsToDtos} is
     * unchanged. Each APPLY returns 0 or 1 row (scalar aggregate guarded by HAVING COUNT(*) &gt; 0; or
     * top-1 by OPDATETIME), so it preserves both the LEFT-JOIN cardinality and the old NULL-when-no-rows
     * semantics. OUTER APPLY is supported on Oracle 12c+ and SQL Server; only the top-1 syntax differs.
     *
     * <p>NOTE (Bug 2676970 research): verify with DBMS_XPLAN on heavy data that Oracle keeps these as
     * lateral lookups. {@code /*+ NO_MERGE *}{@code /} is applied to discourage the optimizer from
     * decorrelating them back into whole-table hash joins; PUSH_PRED may additionally be needed.
     */
    private void appendSfeWorkOrderAggregationApply(StringBuilder sb) {
        // Path 1 (WO list) needs all four: serial count, open-NC count, and the two latest-row lookups.
        appendSerialCountApply(sb);
        appendOpenNcCountApply(sb);
        appendSnTransApply(sb);
    }

    /**
     * Bug 2676970: correlated SerialCounts lookup (sc.WO_SERIAL_COUNT) over G_SERIAL_ASSIGN, keyed on
     * G_WORK_ORDERS (WORK_ORDER, BUSINESS_UNIT). Shared by paths 1, 2 and 3. HAVING COUNT(*) > 0
     * reproduces the old LEFT JOIN-to-GROUP BY NULL-when-no-rows behaviour.
     */
    private void appendSerialCountApply(StringBuilder sb) {
        boolean mssql = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL);
        String lock = mssql ? " WITH (NOLOCK) " : "";
        String hint = mssql ? "" : "/*+ NO_MERGE */ ";
        sb.append(" OUTER APPLY ( \n");
        sb.append("   SELECT ").append(hint).append("COUNT(DISTINCT sa.SERIALNUM) AS WO_SERIAL_COUNT \n");
        sb.append("   FROM G_SERIAL_ASSIGN sa").append(lock).append("\n");
        sb.append("   WHERE sa.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
        sb.append("     AND sa.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
        sb.append("   HAVING COUNT(*) > 0 \n");
        sb.append(" ) sc \n");
    }

    /**
     * Bug 2676970: correlated work-order-level OpenNcCounts lookup (onc.OPEN_COUNT, selected as
     * OPEN_NC_COUNT) over NONCONFORM, keyed on G_WORK_ORDERS (WORK_ORDER, BUSINESS_UNIT). Used by path 1
     * only — path 2 has its own operation-step {@code onc} (OpenNcCountsStep), so it must NOT also emit
     * this WO-level one (the alias would collide).
     */
    private void appendOpenNcCountApply(StringBuilder sb) {
        boolean mssql = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL);
        String lock = mssql ? " WITH (NOLOCK) " : "";
        String hint = mssql ? "" : "/*+ NO_MERGE */ ";
        sb.append(" OUTER APPLY ( \n");
        sb.append("   SELECT ").append(hint)
          .append("SUM(CASE WHEN nc.NC_STATUS <> 'CLS' AND nc.NC_STATUS <> 'VD' THEN 1 ELSE 0 END) AS OPEN_COUNT \n");
        sb.append("   FROM NONCONFORM nc").append(lock).append("\n");
        sb.append("   WHERE nc.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
        sb.append("     AND nc.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
        sb.append("   HAVING COUNT(*) > 0 \n");
        sb.append(" ) onc \n");
    }

    /**
     * Bug 2676970: correlated latest-row lookups SN_TRANS_CURR (multiple columns) and SN_TRANS_HIST
     * (NEXT_OPERATION) per work order, ORDER BY OPDATETIME DESC top-1, keyed on G_WORK_ORDERS. Shared by
     * paths 1 and 2. Replaces the whole-table ROW_NUMBER() window CTEs from addSerialTransactionQuery.
     */
    private void appendSnTransApply(StringBuilder sb) {
        boolean mssql = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL);
        String lock = mssql ? " WITH (NOLOCK) " : "";
        String hint = mssql ? "" : "/*+ NO_MERGE */ ";

        // SNTransCurr -> latest SN_TRANS_CURR row per work order (ORDER BY OPDATETIME DESC, top 1).
        sb.append(" OUTER APPLY ( \n");
        if (mssql) {
            sb.append("   SELECT TOP 1 stc.LAST_OPERATION, stc.STEP_ORDER, stc.STEP_ORDER_SUB, \n");
            sb.append("          stc.NEXT_OPERATION_STEP_ORDER, stc.NEXT_OPERATION_STEP_ORDER_SUB, \n");
            sb.append("          stc.NEXT_WORK_CENTER, stc.NEXT_OPERATION \n");
            sb.append("   FROM SN_TRANS_CURR stc").append(lock).append("\n");
            sb.append("   WHERE stc.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
            sb.append("     AND stc.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
            sb.append("   ORDER BY stc.OPDATETIME DESC \n");
        } else {
            sb.append("   SELECT ").append(hint).append("stc.LAST_OPERATION, stc.STEP_ORDER, stc.STEP_ORDER_SUB, \n");
            sb.append("          stc.NEXT_OPERATION_STEP_ORDER, stc.NEXT_OPERATION_STEP_ORDER_SUB, \n");
            sb.append("          stc.NEXT_WORK_CENTER, stc.NEXT_OPERATION \n");
            sb.append("   FROM SN_TRANS_CURR stc \n");
            sb.append("   WHERE stc.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
            sb.append("     AND stc.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
            sb.append("   ORDER BY stc.OPDATETIME DESC \n");
            sb.append("   FETCH FIRST 1 ROW ONLY \n");
        }
        sb.append(" ) SN_TRANS_CURR \n");

        // SNTransHist -> latest SN_TRANS_HIST row per work order (NEXT_OPERATION).
        sb.append(" OUTER APPLY ( \n");
        if (mssql) {
            sb.append("   SELECT TOP 1 sth.NEXT_OPERATION \n");
            sb.append("   FROM SN_TRANS_HIST sth").append(lock).append("\n");
            sb.append("   WHERE sth.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
            sb.append("     AND sth.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
            sb.append("   ORDER BY sth.OPDATETIME DESC \n");
        } else {
            sb.append("   SELECT ").append(hint).append("sth.NEXT_OPERATION \n");
            sb.append("   FROM SN_TRANS_HIST sth \n");
            sb.append("   WHERE sth.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER \n");
            sb.append("     AND sth.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT \n");
            sb.append("   ORDER BY sth.OPDATETIME DESC \n");
            sb.append("   FETCH FIRST 1 ROW ONLY \n");
        }
        sb.append(" ) SN_TRANS_HIST \n");
    }

    public List<SFEToolUsage> getSFEToolUSageListForRecord(SFEToolUsageDTO req) throws Exception{
        List<QueryCondition> conditions = new ArrayList<>();
        if (!isNullorEmpty(req.getWorkOrder())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", req.getWorkOrder()));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", req.getOperation()));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", req.getStepOrder()));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", req.getStepOrderSub()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
        if (!isNullorEmpty(req.getPartNumber())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", req.getPartNumber()));
        }
        return queryList(SFEToolUsage.class, conditions);
    }

    /**
     * Saves or updates a custom data summary record. If a record with the same unique key
     * (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID) exists, it updates; otherwise inserts.
     *
     * @param session The Hibernate session
     * @param record The custom data summary record to save or update
     */
    public void saveOrUpdateCustomDataSummaryRecord(Session session, SnCustomDataSummary record) {
        // Query for existing record with same unique key (BUSINESS_UNIT, SNSN, BATCH_NUMBER, ELEMENT_ID)
        String findHql = "FROM SnCustomDataSummary " +
                         "WHERE businessUnit = :businessUnit " +
                         "AND snsn = :snsn " +
                         "AND elementId = :elementId " +
                         "AND (batchNumber = :batchNumber OR (batchNumber IS NULL AND :batchNumber IS NULL))";

        org.hibernate.query.Query<SnCustomDataSummary> findQuery = session.createQuery(findHql, SnCustomDataSummary.class);
        findQuery.setParameter("businessUnit", record.getBusinessUnit());
        findQuery.setParameter("snsn", record.getSnsn());
        findQuery.setParameter("elementId", record.getElementId());
        findQuery.setParameter("batchNumber", record.getBatchNumber());

        SnCustomDataSummary existing = findQuery.uniqueResult();

        // If exists, set PK for merge to update; otherwise merge will insert
        if (existing != null) {
            record.setSnCustomDataSummaryPk(existing.getSnCustomDataSummaryPk());
        }

        // Use merge for both insert and update
        session.merge(record);
    }

    /**
     * Upserts (inserts or updates) a custom data summary entry with batch-aware logic:
     * - If batchNumber is not null, removes NULL batch entries for this snsn and elementId
     * - Delegates to saveOrUpdateCustomDataSummaryRecord for the actual upsert logic
     *
     * @param businessUnit The business unit
     * @param snsn The serial number system number
     * @param batchNumber The batch number (can be null)
     * @param elementId The element ID
     * @param displayName The display name for the element
     * @param elementValue The element value
     * @param dataType The data type of the element
     */
    public void upsertCustomDataSummaryValue(String businessUnit, long snsn, String batchNumber,
                                               String elementId, String displayName, String elementValue, String dataType) {
        Session session = sessionFactory.getCurrentSession();

        // If saving a non-NULL batch, first remove NULL batch entries for this element
        if (batchNumber != null) {
            String deleteNullBatchHql = "DELETE FROM SnCustomDataSummary " +
                                         "WHERE businessUnit = :businessUnit " +
                                         "AND snsn = :snsn " +
                                         "AND elementId = :elementId " +
                                         "AND batchNumber IS NULL";

            session.createQuery(deleteNullBatchHql)
                    .setParameter("businessUnit", businessUnit)
                    .setParameter("snsn", snsn)
                    .setParameter("elementId", elementId)
                    .executeUpdate();
        }

        // Create the record with all fields set
        SnCustomDataSummary record = new SnCustomDataSummary();
        record.setBusinessUnit(businessUnit);
        record.setSnsn(snsn);
        record.setBatchNumber(batchNumber);
        record.setElementId(elementId);
        record.setDisplayName(displayName);
        record.setElementValue(elementValue);
        record.setDataType(dataType);

        // Delegate to core upsert method (which queries and merges)
        saveOrUpdateCustomDataSummaryRecord(session, record);
    }

    /**
     * Deletes all custom data summary records for a given SNSN and business unit.
     * This is used when refreshing custom data summary for an operation step.
     *
     * @param session Hibernate session
     * @param snsn The SNSN (step sequence number) to delete records for
     * @param businessUnit The business unit
     * @return The number of records deleted
     */
    public int deleteCustomDataSummaryBySnsnAndBusinessUnit(Session session, long snsn, String businessUnit) {
        String deleteSql = "DELETE FROM SN_CUSTOM_DATA_SUMMARY " +
                           "WHERE SNSN = :snsn " +
                           "AND BUSINESS_UNIT = :businessUnit";
        return session.createNativeQuery(deleteSql)
                .setParameter("snsn", snsn)
                .setParameter("businessUnit", businessUnit)
                .executeUpdate();
    }

    /**
     * Retrieves G_OPERATION_PK and REVISION from G_OPERATION_HIST for a given G_OPERATION_HIST_PK.
     * This is used to fetch custom element configuration for operation steps.
     *
     * @param session Hibernate session
     * @param gOperationHistPk The G_OPERATION_HIST_PK to query
     * @return Object array containing [G_OPERATION_PK, REVISION], or null if not found
     */
    public Object[] getOperationHistInfo(Session session, Long gOperationHistPk) {
        String sql = "SELECT G_OPERATION_PK, REVISION FROM G_OPERATION_HIST WHERE G_OPERATION_HIST_PK = :gOperationHistPk";
        return (Object[]) session.createNativeQuery(sql)
                .setParameter("gOperationHistPk", gOperationHistPk)
                .uniqueResult();
    }
}

