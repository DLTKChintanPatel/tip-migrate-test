// LINT_TAG FA51BDA04CCC7F6F5A1CD804DB34CBA2C0F7C296BC7B46BED57055DEAF3FD546
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.GAltItem;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterAudit;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GItemMasterExtAudit;
import com.tiptech.tipqadatamodel.domain.GItemMasterIntControl;
import com.tiptech.tipqadatamodel.domain.GItemMasterRelSegment;
import com.tiptech.tipqadatamodel.domain.GPnToOperation;
import com.tiptech.tipqadatamodel.domain.GPnToOperationAudit;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSkipLotHist;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomLowerExt;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnLowerLevelExt;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AuditListResultDTO;
import com.tiptech.tipqadatamodel.dto.ConfigHistReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindPartNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterAuditDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseObject;
import com.tiptech.tipqadatamodel.dto.IpRecMinimalInfoObj;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemMasterRelSegmentDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseWithPickListDTO;
import com.tiptech.tipqadatamodel.dto.PartNumberResponseDTO;
import com.tiptech.tipqadatamodel.dto.Popup75InfoObjDTO;
import com.tiptech.tipqadatamodel.dto.RiRecMinimalInfoObj;
import com.tiptech.tipqadatamodel.dto.TcBOMRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcBOMUpperQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.as9102form1DTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.NoResultException;
import jakarta.persistence.TypedQuery;
import jakarta.persistence.criteria.*;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.HashMap;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static org.springframework.beans.BeanUtils.copyProperties;

@Repository(value = "ItemDAO")
public class ItemDAO extends BaseDAO {

    private static enum ItemMasterListColumns {
        partNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_NUMBER")),
        partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC")),
        businessUnit(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "BUSINESS_UNIT")),
        partIsOnHold(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_IS_ON_HOLD")),
        mslLevel(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MSL_LEVEL")),
        partRevision(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_REVISION")),
        partCriticalityCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_CRITICALITY_CODE")),
        appliesToFracas(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "APPLIES_TO_FRACAS")),
        unitOfMeasure(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "UNIT_OF_MEASURE")),
        commRefNum(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COMM_REF_NUM")),

        classCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "CLASS_CODE")),
        invCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "INV_CODE")),

        partGroup(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_GROUP")),

        factoryCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "FACTORY_CODE")),

        routeCodeSn(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ROUTE_CODE_SN")),

        routeNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ROUTE_NUMBER")),
        // F4 & L4
        partBuyer(Map.of("dbName", "G_ITEM_MASTER", "columnName1" , "PART_BUYER")),

        partPlanner(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_PLANNER")),
        prodGroup(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PROD_GROUP")),

        productSubgroup(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PRODUCT_SUBGROUP")),
        shelfLife(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "SHELF_LIFE" )),

        patternNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PATTERN_NUMBER")),

        classKDefectLimit(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "CLASS_K_DEFECT_LIMIT")),
        excessiveReworkLimit(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "EXCESSIVE_REWORK_LIMIT")),
       // auditperformedByName(Map.of("dbName", "AC_IDS2", "columnName1", "FIRSTNAME", "aliasName1", "F2", "columnName2", "LASTNAME", "aliasName2", "L2")), //F2 &
       excessiveDeliddingLimit(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "EXCESSIVE_DELIDDING_LIMIT")),
        tariffCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TARIFF_CODE")),
        whoModified(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "WHO_MODIFIED")),
        dateModified(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "DATE_MODIFIED")),
        modelNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MODEL_NUMBER")),

     //   endUsePartModelNumberLoginId(Map.of("dbName", "AM_RECORD", "columnName1", "BUSINESS_UNIT")),
        designAuthority(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "DESIGN_AUTHORITY")),
        traceBySerialNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_SERIAL_NUMBER")),
        traceByLotCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_LOT_CODE")),
        traceByDateCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_DATE_CODE")),
        traceByReceiverNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_RECEIVER_NUMBER")),
        traceByHeatCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_HEAT_CODE")),
        traceByTraceCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_TRACE_CODE")),

        traceByWorkOrder(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_WORK_ORDER")),
        traceByUid(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_UID")),
        traceByInventoryItemNumber(Map.of("dbName", "G_ITEM_MASTER_EXT", "columnName1", "TRACE_BY_INVENTORY_ITEM_NUMBER")),

        itemMake(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ITEM_MAKE")),
        itemBuy(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ITEM_BUY")),
        itemCfeGfe(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ITEM_CFE_GFE")),
        inspRequired(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "INSP_REQUIRED")),
        riPlanningRequired(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "RI_PLANNING_REQUIRED")),
        autoGenSerialNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "AUTO_GEN_SERIAL_NUMBER")),
        startingSerialNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "STARTING_SERIAL_NUMBER")),
        lastSerialNumberUsed(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "LAST_SERIAL_NUMBER_USED")),
        serialNumberUniqueness(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "SERIAL_NUMBER_UNIQUENESS")),
        proprietary(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PROPRIETARY")),
        countryCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COUNTRY_CODE")),
        drawingNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "DRAWING_NUMBER")),
        lineReplaceableUnit(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "LINE_REPLACEABLE_UNIT")),
        configurationRequired(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "CONFIGURATION_REQUIRED")),
        prvntWoCloseOpenIp(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PRVNT_WO_CLOSE_OPEN_IP")),
        prvntWoCloseOpenNc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PRVNT_WO_CLOSE_OPEN_NC")),
        prvntWoCloseMissingConfig(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PRVNT_WO_CLOSE_MISSING_CONFIG")),
        prvntWoCloseIncompConfig(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PRVNT_WO_CLOSE_INCOMP_CONFIG")),
        prvntWoCloseDeviceConfig(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PRVNT_WO_CLOSE_DEVICE_CONFIG")),
        prvntWoCloseRoutedQty(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PRVNT_WO_CLOSE_ROUTED_QTY")),
        traceByShelfLife(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_SHELF_LIFE")),
        lifeCycleDuration(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "LIFE_CYCLE_DURATION")),
        timeControlledItem(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TIME_CONTROLLED_ITEM")),
        softwareRequired(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "SOFTWARE_REQUIRED")),
        hazmatControlled(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "HAZMAT_CONTROLLED")),
        msdsNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MSDS_NUMBER")),
        nationalStockNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "NATIONAL_STOCK_NUMBER")),
        softwareType(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "SOFTWARE_TYPE")),
        itemType(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ITEM_TYPE")),
        cotsItem(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COTS_ITEM")),
        promptCustSnInfo(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PROMPT_CUST_SN_INFO")),
        allowQtyGreaterThanOne(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ALLOW_QTY_GREATER_THAN_ONE")),
        manageByAssetNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MANAGE_BY_ASSET_NUMBER")),
        externallyManaged(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "EXTERNALLY_MANAGED")),
        customerReportable(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "CUSTOMER_REPORTABLE")),
        receivingOpportunityCount(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "RECEIVING_OPPORTUNITY_COUNT")),
        suppressMatAllocToHost(Map.of("dbName", "G_ITEM_MASTER_EXT", "columnName1", "SUPPRESS_MAT_ALLOC_TO_HOST")),
        partType(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_TYPE")),
        revision(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "REVISION"));

        private  Map<String, String> itemMasterListColumnIndicator;

        private ItemMasterListColumns( Map<String, String> itemMasterListColumnIndicator) {
            this.itemMasterListColumnIndicator = itemMasterListColumnIndicator;
        }

        public  Map<String, String> getItemMasterListColumnIndicator() {
            return itemMasterListColumnIndicator;
        }

        public static  Map<String, String> getMappedColumn(String key){
            for (ItemMasterListColumns mapper : ItemMasterListColumns.values()) {
                if (mapper.name().equalsIgnoreCase(key)) {
                    return mapper.getItemMasterListColumnIndicator();
                }
            }
            return null;
        }
    }

    final static Logger logger = LogManager.getLogger(ItemDAO.class);
    @Autowired
    PaginationUtilDAO paginationUtilDAO;

    @Transactional
    public List<SnUpperLevel> getSnUpperLevelList(ItemApprovalRequest itemApprovalRequest) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", itemApprovalRequest.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", itemApprovalRequest.getOrderNum()));
        conditions.add(new QueryCondition(ConditionType.IN, "ulSerialNumber", itemApprovalRequest.getSerials()));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus","A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "deviceApproved", "T"));
        return queryList(SnUpperLevel.class, conditions);
    }

    @Transactional
    public List<GItemMasterIntControl> getIntervalControl(String partNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(GItemMasterIntControl.class, conditions);
    }

    @Transactional
    public SnUpperLevel getSnUpperLevel(List<String> businessUnitList, String partNumber, String serialNumber, Boolean includeInactive) throws Exception {
        return getSnUpperLevel(sessionFactory.getCurrentSession(), businessUnitList, partNumber, serialNumber, includeInactive);
    }

    public SnUpperLevel getSnUpperLevel(Session session, List<String> businessUnitList, String partNumber, String serialNumber, Boolean includeInactive) throws Exception {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber",partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulSerialNumber", serialNumber));
        List<String> status = new ArrayList<>();
        status.add("A");
        if(includeInactive) {
            status.add( "D");
        }
        conditions.add(new QueryCondition(ConditionType.IN, "RStatus", status));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "ulRev"));
        List<SnUpperLevel> snUpperLevelList = queryList(SnUpperLevel.class, conditions, orderConditions,session, 1);
        if (snUpperLevelList.isEmpty()) {
            return null;
        }
        return snUpperLevelList.stream()
                .filter(x -> x.getBusinessUnit().equals(businessUnitList.get(0)))
                .findFirst().orElse(snUpperLevelList.get(0));
    }

    @Transactional
    public SnUpperLevel getSnUpperLevel(String businessUnit, String partNumber, String serialNumber,
                                        String traceBySerialNumber, String workOrder, String substWorkOrder,
                                        Boolean aIsSerialized, String ulLotCode, String inventoryItemNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        boolean isSerialized = aIsSerialized != null && aIsSerialized;// linter forced a change. used to be: isNull(aIsSerialized) ? false : aIsSerialized;
        if (isSerialized) {
            if (!StringUtils.isEmpty(serialNumber)) {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulSerialNumber", serialNumber));
            } else {
                if ("T".equals(traceBySerialNumber)) {
                    conditions.add(new QueryCondition(ConditionType.NULL, "ulSerialNumber", null));
                } else {
                    if ("F".equals(traceBySerialNumber)) {
                        if (!StringUtils.isEmpty(workOrder)) {
                            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
                        } else if (!StringUtils.isEmpty(substWorkOrder)) {
                            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", substWorkOrder));
                            orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ulSerialNumber"));
                        }
                    }
                }
            }
        } else {
            if (ulLotCode != null) {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulLotCode", ulLotCode));
                orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ulLotCode"));
            }
        }
        if (!isNullorEmpty(inventoryItemNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ulPartNumber"));
        SnUpperLevel snUpperLevel = null;
        List<SnUpperLevel> snUpperLevelList = queryList(SnUpperLevel.class, conditions, orderConditions);
        if (!snUpperLevelList.isEmpty()) {
            snUpperLevel = snUpperLevelList.get(0); //Return first record in list.
            if (snUpperLevelList.size() > 1) {
                logger.debug("getSnUpperLevel found " + snUpperLevelList.size() + " upper level records.");
            }
        } else {
            logger.debug("getSnUpperLevel found no matching upper level SN records.");
        }
        return snUpperLevel;
    }

    //For part replacement - njp
    @Transactional
    public SnUpperLevel getPnBySnUpperLevel(String businessUnit, String serialNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulSerialNumber", serialNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return querySingle(SnUpperLevel.class, conditions);
    }

    @Transactional
    public SnLowerLevel getPnBySnLowerLevel(String businessUnit, String serialNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "llSerialNumber", serialNumber));
        return querySingle(SnLowerLevel.class, conditions);
    }

    @Transactional
    public SnUpperLevel getSnUpperLevelDrillUp(String businessUnit, String partNumber, String serialNumber, String traceBySerialNumber, String workOrder, String substWorkOrder, String ulLotCode) {
        StringBuilder sb = new StringBuilder(2048);
//        sb.append("SELECT SN_UPPER_LEVEL.ULSN, SN_UPPER_LEVEL.UL_REV, SN_UPPER_LEVEL.UL_SERIAL_NUMBER, SN_UPPER_LEVEL.UL_PART_NUMBER, ");
//        sb.append(" SN_UPPER_LEVEL.UL_OPERATION, SN_UPPER_LEVEL.IS_CONFIG_COMPLETE, SN_UPPER_LEVEL.DEVICE_APPROVED, SN_UPPER_LEVEL.WHO_MODIFIED, ");
//        sb.append(" SN_UPPER_LEVEL.UL_CONFIG_MTSN, SN_UPPER_LEVEL.ATTACHMENT_GRP ");
        sb.append("SELECT SN_UPPER_LEVEL.* ");
        sb.append(" FROM SN_UPPER_LEVEL, SN_LOWER_LEVEL ");
        sb.append(" WHERE (SN_UPPER_LEVEL.BUSINESS_UNIT =:BUSINESS_UNIT) ");
        sb.append(" AND (SN_UPPER_LEVEL.R_STATUS = 'A') ");
        sb.append(" AND (SN_UPPER_LEVEL.ULSN = SN_LOWER_LEVEL.LL_ULSN) ");
        sb.append(" AND (SN_UPPER_LEVEL.UL_REV = SN_LOWER_LEVEL.UL_REV) ");
        sb.append(" AND (SN_UPPER_LEVEL.BUSINESS_UNIT = SN_LOWER_LEVEL.BUSINESS_UNIT) ");
        sb.append(" AND (SN_LOWER_LEVEL.LL_PART_NUMBER = :PART_NUMBER) ");

        boolean snAdded = false;
        boolean workOrderAdded = false;
        boolean lotCodeAdded = false;

        if (!StringUtils.isEmpty(serialNumber)) {
            sb.append(" AND (SN_LOWER_LEVEL.LL_SERIAL_NUMBER = :SERIAL_NUMBER) ");
            snAdded = true;
        } else {
            if ("F".equals(traceBySerialNumber)) {
//                sb.append(" AND (UL_SERIAL_NUMBER IS NULL) ");
            }
            if ("T".equals(traceBySerialNumber) && !substWorkOrder.equals(workOrder)) {
                sb.append(" AND (SN_LOWER_LEVEL.WORK_ORDER = :WORK_ORDER) ");
                workOrderAdded = true;
            }
            if (ulLotCode != null) {
                sb.append(" AND (SN_LOWER_LEVEL.LOT_CODE = :ulLotCode) ");
                lotCodeAdded = true;
            }
        }
        sb.append("ORDER BY UL_PART_NUMBER, UL_SERIAL_NUMBER");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(SnUpperLevel.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("PART_NUMBER", partNumber);
        if (snAdded) {
            query.setParameter("SERIAL_NUMBER", serialNumber);
        }
        if (workOrderAdded) {
            query.setParameter("WORK_ORDER", workOrder);
        }
        if (lotCodeAdded) {
            query.setParameter("ulLotCode", ulLotCode);
        }
        SnUpperLevel snUpperLevel = null;
        List<SnUpperLevel> snUpperLevelList = query.list();
        if (!snUpperLevelList.isEmpty()) {
            snUpperLevel = snUpperLevelList.get(0); //Return first record in list.
            if (snUpperLevelList.size() > 1) {
                logger.debug("Drill up found " + snUpperLevelList.size() + " upper level records.");
            }
        } else {
            logger.debug("Drill up found no matching upper level SN records.");
        }

        return snUpperLevel;
    }

    @Transactional
    public SnUpperLevel getSnUpperLevel(String businessUnit, Long ulsn, BigDecimal ulRev) {
        return getSnUpperLevel(sessionFactory.getCurrentSession(), businessUnit, ulsn, ulRev);
    }

    public SnUpperLevel getSnUpperLevel(Session session, String businessUnit, Long ulsn, BigDecimal ulRev) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulsn", ulsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev",ulRev));
        return querySingle(session, SnUpperLevel.class, conditions);
    }

    @Transactional
    public SnUpperLevel getSnUpperLevelForApi( String workOrder, String partNumber, String serialNumber, String inventoryItemNumber, String lotCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(serialNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ulSerialNumber", serialNumber));
        }
        if(!isNullorEmpty(lotCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ulLotCode", lotCode));
        }
        if(!isNullorEmpty(inventoryItemNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        }
        List<SnUpperLevel> snUpperLevel = queryList(SnUpperLevel.class, conditions);
        if(snUpperLevel.isEmpty()) {
            return null;
        } else {
            return snUpperLevel.get(0);
        }
    }

    @Transactional
    public List<SnUpperLevel> getSnUpperLevel( ConfigHistReportRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", req.getWorkOrder()));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(req.getSerialNumber())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ulSerialNumber", req.getSerialNumber()));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", req.getPartNumber()));
        if("byTrace".equals(req.getReportType())){
            if(!isNullorEmpty(req.getHeatCode())) {
                conditions.add(new QueryCondition(ConditionType.EQ, "heatCode", req.getHeatCode()));
            }
            if(!isNullorEmpty(req.getTraceCode())) {
                conditions.add(new QueryCondition(ConditionType.EQ, "traceCode", req.getTraceCode()));
            }
            if(!isNullorEmpty(req.getLotCode())) {
                conditions.add(new QueryCondition(ConditionType.EQ, "lotCode", req.getLotCode()));
            }
            if(!isNullorEmpty(req.getDateCode())) {
                conditions.add(new QueryCondition(ConditionType.EQ, "dateCode", req.getDateCode()));
            }
        }
        List<SnUpperLevel> snUpperLevel = queryList(SnUpperLevel.class, conditions);
        return snUpperLevel;
    }

    @Transactional
    public List<SnUpperLevel> getSnUpperLevel(String workOrder, String ulPartRev, String ulPartNumber, BigDecimal ulRev, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartRev", ulPartRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", ulPartNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", ulRev));
        List<SnUpperLevel> snUpperLevel = queryList(SnUpperLevel.class, conditions);
        return snUpperLevel;
    }

    @Transactional
    public SnUpperLevel getSnUpperLevel(String businessUnit, Long ulsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulsn", ulsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus","A"));
        SnUpperLevel snUpperLevel = querySingle(SnUpperLevel.class, conditions);
        return snUpperLevel;
    }

    private StringBuilder getLowerLevelResponseSelect() {
        return getLowerLevelResponseSelect(false);
    }


    private StringBuilder getLowerLevelResponseSelect(Boolean getPickListItems) {
        StringBuilder sb = new StringBuilder(512);
        sb.append(" SELECT SN_LOWER_LEVEL.LL_ULSN, SN_LOWER_LEVEL.LL_SERIAL_NUMBER, SN_LOWER_LEVEL.LL_PART_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL.LL_CUST_CODE, SN_LOWER_LEVEL.LLSN, SN_LOWER_LEVEL.LL_PART_REVISION, ");
        sb.append(" SN_LOWER_LEVEL.UL_REV, SN_LOWER_LEVEL.RISN, SN_LOWER_LEVEL.LL_CUST_MTSN, SN_LOWER_LEVEL.LL_REF_DESIGNATOR, ");
        sb.append(" SN_LOWER_LEVEL.BUSINESS_UNIT, SN_LOWER_LEVEL.LL_ORDER, SN_LOWER_LEVEL.ATTACHMENT_GRP, SN_LOWER_LEVEL.LOT_CODE, ");
        sb.append(" SN_LOWER_LEVEL.DATE_CODE, SN_LOWER_LEVEL.RECEIVER_NUMBER, SN_LOWER_LEVEL.TRACE_BY_SERIAL_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL.TRACE_BY_LOT_CODE, SN_LOWER_LEVEL.TRACE_BY_DATE_CODE, SN_LOWER_LEVEL.TRACE_BY_RECEIVER_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL.HEAT_CODE, SN_LOWER_LEVEL.TRACE_CODE, SN_LOWER_LEVEL.TRACE_BY_HEAT_CODE, ");
        sb.append(" SN_LOWER_LEVEL.TRACE_BY_TRACE_CODE, SN_LOWER_LEVEL.UID_CONFIRMED, SN_LOWER_LEVEL.DATE_CONFIRMED, ");
        sb.append(" SN_LOWER_LEVEL.WHO_CONFIRMED, SN_LOWER_LEVEL.STORED_UID, SN_LOWER_LEVEL.LL_QUANTITY, ");
        sb.append(" SN_LOWER_LEVEL.LL_QTY_TYPE, SN_LOWER_LEVEL.LL_COMPONENT_FIND_NUMBER, SN_LOWER_LEVEL.LL_COMPONENT_LN_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL.LL_COMPONENT_TYPE, SN_LOWER_LEVEL.LL_MAKE_BUY, SN_LOWER_LEVEL.LL_EFFECT_START_DATE, ");
        sb.append(" SN_LOWER_LEVEL.LL_EFFECT_END_DATE, SN_LOWER_LEVEL.LL_COMPONENT_RELEASE, ");
        sb.append(" SN_LOWER_LEVEL.LL_COMPONENT_RELEASE_DATE, SN_LOWER_LEVEL.LL_COMPONENT_BOM_CONFIG_ID, ");
        sb.append(" SN_LOWER_LEVEL.TRACE_BY_UID, SN_LOWER_LEVEL.RAW_UID, SN_LOWER_LEVEL.CONCATENATED_UID, ");
        sb.append(" SN_LOWER_LEVEL.TRACE_BY_WORK_ORDER, SN_LOWER_LEVEL.WORK_ORDER, SN_LOWER_LEVEL.LL_DESIGN_REVISION, ");
        sb.append(" SN_LOWER_LEVEL.ALLOW_REV_DIFFERENCE, SN_LOWER_LEVEL.TRACE_BY_SHELF_LIFE, ");
        sb.append(" SN_LOWER_LEVEL.LIFE_CYCLE_DURATION, SN_LOWER_LEVEL.TIME_CONTROLLED_ITEM, SN_LOWER_LEVEL.SOFTWARE_REQUIRED, ");
        sb.append(" SN_LOWER_LEVEL.ITEM_TYPE, SN_LOWER_LEVEL.SOFTWARE_TYPE, SN_LOWER_LEVEL.SOFTWARE_CSC_NAME, ");
        sb.append(" SN_LOWER_LEVEL.SOFTWARE_VERSION, SN_LOWER_LEVEL.REMOVED_LL_SERIAL_NUMBER, SN_LOWER_LEVEL.BUILD_COMMENT, ");
        sb.append(" SN_LOWER_LEVEL.LINE_REPLACEABLE_UNIT, SN_LOWER_LEVEL.COMPONENT_ID, SN_LOWER_LEVEL.COMPONENT_REV, ");
        sb.append(" SN_LOWER_LEVEL.WHO_MODIFIED, SN_LOWER_LEVEL.DATE_MODIFIED, SN_LOWER_LEVEL.QA_CONFIRMED, ");
        sb.append(" SN_LOWER_LEVEL.DATE_QA_CONFIRMED, SN_LOWER_LEVEL.WHO_QA_CONFIRMED, SN_LOWER_LEVEL.DRAWING_REV, ");
        sb.append(" SN_LOWER_LEVEL.DRAWING_NUMBER, SN_LOWER_LEVEL.SUPPLIER, SN_LOWER_LEVEL.FAI_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL.CUSTOMER_REPORTABLE, SN_LOWER_LEVEL.LL_PART_PLANNER, SN_LOWER_LEVEL.PHANTOM_NEXT_ASSEMBLY, ");
        sb.append(" SN_LOWER_LEVEL.ECP_NUMBER, SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK, G_ITEM_MASTER.PART_DESC, SN_LOWER_LEVEL.TOTAL_QUANTITY, ");
        sb.append(" SN_LOWER_LEVEL_EXT.CONTAINER, ");
        sb.append(" SN_LOWER_LEVEL_EXT.INVENTORY_ITEM_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL_EXT.TRACE_BY_INVENTORY_ITEM_NUMBER, ");
        sb.append(" SN_LOWER_LEVEL_EXT.SHELF_LIFE_EXPIRATION, ");
        sb.append(" SN_LOWER_LEVEL_EXT.SHELF_LIFE_WIP_EXPIRATION, ");
        sb.append(" G_ITEM_MASTER.PART_CRITICALITY_CODE, G_ITEM_MASTER.EXTERNALLY_MANAGED, ");
        sb.append(" SN_LOWER_LEVEL.STEP_ORDER, SN_LOWER_LEVEL.STEP_ORDER_SUB, ");
        sb.append( "G_ITEM_MASTER_EXT.TCM_OVER_CONSUMPTION_VLD, \n" );
        sb.append( "G_ITEM_MASTER_EXT.TEMPERATURE_CONTROLLED_ITEM, \n" );
        sb.append(" G_WORK_ORDER_PICK_LIST_2.TOTAL_ISSUED_QUANTITY, ");
        sb.append(" SN_LOWER_LEVEL.ISSUED_QUANTITY, ");
        sb.append(" G_ITEM_MASTER_EXT.SUPPRESS_MAT_ALLOC_TO_HOST, ");
        sb.append(" SN_LOWER_LEVEL_EXT.CURE_STEP_ORDER, ");
        sb.append(" SN_LOWER_LEVEL_EXT.CURE_SUB_STEP_ORDER, ");
        sb.append(" SN_LOWER_LEVEL.LL_SUPPLY_TYPE, ");
        sb.append(" G_ITEM_MASTER_EXT.TREAT_INVENTORY_AS_SINGLE_ITEM ");
        if (getPickListItems) {
            sb.append(", G_WORK_ORDERS_PICK_LIST.SERIAL_NUMBER, ");
            sb.append(" G_WORK_ORDERS_PICK_LIST.BATCH_LOT_CODE, ");
            sb.append(" G_WORK_ORDERS_PICK_LIST.DATE_CODE AS PICK_LIST_DATE_CODE, ");
            sb.append(" G_WORK_ORDERS_PICK_LIST.HEAT_CODE AS PICK_LIST_HEAT_CODE ");
        }
        sb.append(" FROM SN_LOWER_LEVEL  ");
        sb.append(" LEFT JOIN SN_LOWER_LEVEL_EXT ");
        sb.append("        ON (SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL_EXT.SN_LOWER_LEVEL_PK)  ");
        sb.append(" LEFT JOIN G_ITEM_MASTER ");
        sb.append("        ON (SN_LOWER_LEVEL.LL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)  ");
        sb.append("        AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST))   ");
        sb.append(" LEFT JOIN G_ITEM_MASTER_EXT ");
        sb.append("        ON (SN_LOWER_LEVEL.LL_PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER)  ");
        sb.append("        AND (G_ITEM_MASTER_EXT.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST))   ");
        sb.append(" LEFT JOIN (SELECT BUSINESS_UNIT, LL_COMPONENT_BOM_CONFIG_ID, WORK_ORDER, SUM(QTY_ISSUED) TOTAL_ISSUED_QUANTITY FROM G_WORK_ORDERS_PICK_LIST"
                                + " WHERE R_STATUS = 'A' "
                                + " GROUP BY LL_COMPONENT_BOM_CONFIG_ID, BUSINESS_UNIT, WORK_ORDER) G_WORK_ORDER_PICK_LIST_2 ");
        sb.append("        ON (SN_LOWER_LEVEL.LL_COMPONENT_BOM_CONFIG_ID = G_WORK_ORDER_PICK_LIST_2.LL_COMPONENT_BOM_CONFIG_ID)  ");
        sb.append("        AND (G_WORK_ORDER_PICK_LIST_2.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST) ");
        sb.append(" AND SN_LOWER_LEVEL.WORK_ORDER = G_WORK_ORDER_PICK_LIST_2.WORK_ORDER)   ");
        if (getPickListItems) {
            sb.append(" LEFT JOIN G_WORK_ORDERS_PICK_LIST ");
            sb.append("        ON (SN_LOWER_LEVEL.WORK_ORDER = G_WORK_ORDERS_PICK_LIST.WORK_ORDER  ");
            sb.append("        AND G_WORK_ORDERS_PICK_LIST.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST)   ");
            sb.append("        AND G_WORK_ORDERS_PICK_LIST.R_STATUS = 'A'   ");
            sb.append("        AND G_WORK_ORDERS_PICK_LIST.COMPONENT = SN_LOWER_LEVEL.LL_PART_NUMBER   ");
            sb.append("        AND (SN_LOWER_LEVEL.LL_COMPONENT_BOM_CONFIG_ID IS NULL OR  ");
            sb.append("             SN_LOWER_LEVEL.LL_COMPONENT_BOM_CONFIG_ID = G_WORK_ORDERS_PICK_LIST.LL_COMPONENT_BOM_CONFIG_ID))   ");
        }
        return sb;
    }

    @Transactional
    public List<LowerLevelResponseDTO> getSnLowerAudit(String businessUnit, Long ulsn, String partNumber, List<String> businessUnitList ) {
        StringBuilder sb = getLowerLevelResponseSelect();

        sb.append(" WHERE SN_LOWER_LEVEL.LL_ULSN = :ulsn  ");
        sb.append("   AND SN_LOWER_LEVEL.BUSINESS_UNIT = :bu ");
        sb.append("   AND SN_LOWER_LEVEL.LL_PART_NUMBER = :part ");
        sb.append(" ORDER BY SN_LOWER_LEVEL.UL_REV DESC ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("bu", businessUnit);
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnitList);
        query.setParameter("ulsn", ulsn);
        query.setParameter("part", partNumber);

        //Execute query and get lowerLevelResponseDTO:
        List<Object[]> queryResponseList = query.list();
        List<LowerLevelResponseDTO> lowerLevelResponseDTO = new ArrayList();
        //Convert query lowerLevelResponseDTO to return type:
        for (Object[] queryResponse : queryResponseList) {
            lowerLevelResponseDTO.add(new LowerLevelResponseDTO(queryResponse));
        }
        return lowerLevelResponseDTO;
    }

    @Transactional
    public List<LowerLevelResponseDTO> getTraceableConfigurationLowerLevelAuditTrail(String businessUnit, Long ulsn, BigDecimal ulRev, List<String> businessUnits) {
        StringBuilder sb = getLowerLevelResponseSelect();

        sb.append(" WHERE SN_LOWER_LEVEL.LL_ULSN = :LL_ULSN  ");
        sb.append("   AND SN_LOWER_LEVEL.UL_REV = :UL_REV ");
        sb.append("   AND SN_LOWER_LEVEL.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sb.append(" ORDER BY SN_LOWER_LEVEL.LL_ORDER ASC ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnits);
        query.setParameter("LL_ULSN", ulsn);
        query.setParameter("UL_REV", ulRev);

        //Execute query and get lowerLevelResponseDTO:
        List<Object[]> queryResponseList = query.list();
        List<LowerLevelResponseDTO> lowerLevelResponseDTO = new ArrayList();
        //Convert query lowerLevelResponseDTO to return type:
        for (Object[] queryResponse : queryResponseList) {
            lowerLevelResponseDTO.add(new LowerLevelResponseDTO(queryResponse));
        }
        return lowerLevelResponseDTO;
    }

    @Transactional
    public List<LowerLevelResponseDTO> getSnLowerLevel(String businessUnit, Long ulsn, BigDecimal ulRev, List<String> businessUnitList, Long stepOrder) {
        return getSnLowerLevel(sessionFactory.getCurrentSession(), businessUnit, ulsn, ulRev, businessUnitList, stepOrder);
    }

    public List<LowerLevelResponseDTO> getSnLowerLevel(Session session, String businessUnit, Long ulsn, BigDecimal ulRev, List<String> businessUnitList, Long stepOrder) {
        NativeQuery query = prepareSnLowerLevelGetQuery(session, businessUnit, ulsn, ulRev, businessUnitList,
                stepOrder, false);
        //Execute query and get lowerLevelResponseDTO:
        List<Object[]> queryResponseList = query.list();
        List<LowerLevelResponseDTO> lowerLevelResponseDTO = new ArrayList();
        //Convert query lowerLevelResponseDTO to return type:
        for (Object[] queryResponse : queryResponseList) {
            lowerLevelResponseDTO.add(new LowerLevelResponseDTO(queryResponse));
        }
        return lowerLevelResponseDTO;
    }

    @Transactional
    public List<as9102form1DTO> getSnLowerLevelAs9102(String businessUnit, Long ulsn, BigDecimal ulRev, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getSnLowerLevelAs9102(session, businessUnit, ulsn, ulRev, buList);
    }

    public List<as9102form1DTO> getSnLowerLevelAs9102(Session session, String busUnit, Long ulsn, BigDecimal ulRev, List<String> buList) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("SELECT LL_PART_NUMBER, PART_DESC, G_ITEM_MASTER.PART_TYPE, LL_PART_REVISION \n");
        sb.append("FROM SN_LOWER_LEVEL \n");
        sb.append("LEFT JOIN G_ITEM_MASTER ON SN_LOWER_LEVEL.LL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");

        sb.append(" WHERE SN_LOWER_LEVEL.LL_ULSN = :ulsn  ");
        sb.append("   AND SN_LOWER_LEVEL.UL_REV = :ulRev ");
        sb.append("   AND SN_LOWER_LEVEL.BUSINESS_UNIT = :busUnit ");
        sb.append(" ORDER BY SN_LOWER_LEVEL.LL_ORDER ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("busUnit", busUnit);
        query.setParameterList("buList", buList);
        query.setParameter("ulsn", ulsn);
        query.setParameter("ulRev", ulRev);

        //Execute query and get as9102form1DTO:
        List<Object[]> queryResultList = query.list();

        List<as9102form1DTO> response = new ArrayList<>(queryResultList.size());

        for (Object[] item : queryResultList) {
            as9102form1DTO dto = new as9102form1DTO();

            dto.setPartNumber((String) item[0]);
            dto.setPartDesc((String) item[1]);
            dto.setSerialNum((String) item[2]);
            dto.setPartRevision((String) item[3]);

            response.add(dto);
        }

        return response;
    }

    @Transactional
    public SnSetup getSnSetup(String businessUnit) {
//        StringBuilder sb = new StringBuilder(200);
//        sb.append("SELECT * ");
//        sb.append("from SN_SETUP  ");
//        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
//        sb.append("and SNSETUP_SN = (select Max(SNSETUP_SN)  ");
//        sb.append("        	      from SN_SETUP  ");
//        sb.append("		     where BUSINESS_UNIT = :BUSINESS_UNIT) ");
//
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery query = session.createNativeQuery(sb.toString());
//        query.addEntity(SnSetup.class);
//        query.setParameter("BUSINESS_UNIT", businessUnit);
//        SnSetup snSetup = (SnSetup) query.uniqueResult();
//        return snSetup;
        // DDD: added hibernate query to get SN_SETUP_EXT data in the POJO class object. If this fails talk to DDD
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnSetup> criteria = builder.createQuery(SnSetup.class);
        Root<SnSetup> root = criteria.from(SnSetup.class);

        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<SnSetup> subRoot = subquery.from(SnSetup.class);
        subquery.select(builder.max(subRoot.get("snsetupSn"))).where(builder.equal(subRoot.get("businessUnit"), businessUnit));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("snsetupSn"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SnSetup result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    @Transactional
    public GItemMaster getItemMasterWithMatchingWorkOrder(String workOrder, List<String> businessUnits) {
        StringBuilder sb = new StringBuilder(256);
        sb.append("select gim.* ");
        sb.append("from G_ITEM_MASTER gim ");
        sb.append("where gim.BUSINESS_UNIT in :BUSINESS_UNITS ");
        sb.append("and gim.PART_NUMBER = (select PART_NUMBER  ");
        sb.append("		        from G_WORK_ORDERS  gwo");
        sb.append("		        where gwo.WORK_ORDER = :WORK_ORDER  ");
        sb.append("			  and gwo.BUSINESS_UNIT in :BUSINESS_UNITS) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(GItemMaster.class);
        query.setParameterList("BUSINESS_UNITS", businessUnits);
        query.setParameter("WORK_ORDER", workOrder);

        GItemMaster gItemMaster = (GItemMaster) query.uniqueResult();
        return gItemMaster;
    }

    @Transactional
    public void saveOrUpdateItemMasterWithAudit(GItemMaster gItemMaster, GItemMasterExt gItemMasterExt) {
        Session session = sessionFactory.getCurrentSession();
        saveOrUpdateItemMasterWithAudit(gItemMaster, gItemMasterExt, session);
    }

    public void saveOrUpdateItemMasterWithAudit(GItemMaster gItemMaster, GItemMasterExt gItemMasterExt, Session session) {
        if (session == null || gItemMaster == null) {
            throw new IllegalArgumentException("Required object is null");
        } else if (gItemMasterExt == null) {
            gItemMasterExt = getItemMasterExt(gItemMaster.getPartNumber(), gItemMaster.getBusinessUnit(), session);
        }

        if (gItemMaster.getGItemMasterPk() == 0) {
            gItemMaster.setRevision(1);
            session.persist(gItemMaster);
            gItemMasterExt.setgItemMasterPk(gItemMaster.getGItemMasterPk());
            session.persist(gItemMasterExt);
        } else {
            gItemMaster.setRevision(gItemMaster.getRevision() + 1);
            session.merge(gItemMaster);
            session.merge(gItemMasterExt);
        }

        GItemMasterAudit gItemMasterAudit = new GItemMasterAudit();
        copyProperties(gItemMaster, gItemMasterAudit);
        session.persist(gItemMasterAudit);

        GItemMasterExtAudit gItemMasterExtAudit = new GItemMasterExtAudit();
        copyProperties(gItemMasterExt, gItemMasterExtAudit);
        gItemMasterExtAudit.setGItemMasterAuditPk(gItemMasterAudit.getGItemMasterAuditPk());
        session.persist(gItemMasterExtAudit);
    }

    @Transactional
    public GItemMaster getItemMaster(String partNumber, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getItemMaster( partNumber, businessUnits, session);
    }

    public GItemMaster getItemMaster(String partNumber, List<String> businessUnits, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus","A"));
        return querySingle(session, GItemMaster.class, conditions);
    }

    @Transactional
    public GItemMaster getItemMasterAll(String partNumber, String rStatus, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getItemMaster( partNumber, rStatus, businessUnits, session);
    }

    public GItemMaster getItemMaster(String partNumber, String rStatus, List<String> businessUnits, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        if(!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus","A"));
        }

        GItemMaster gItemMaster = querySingle(session, GItemMaster.class, conditions);
        return gItemMaster;
    }

    @Transactional
    public GItemMasterExt getItemMasterExt(String partNumber, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getItemMasterExt( partNumber, businessUnits, session);
    }

    public GItemMasterExt getItemMasterExt(String partNumber, List<String> businessUnits, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits, "gItemMasterExtId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber, "gItemMasterExtId"));
        List<GItemMasterExt> gItemMasterExtList = queryList(GItemMasterExt.class, conditions, session);
        if (gItemMasterExtList.isEmpty()) {
            return null;
        }
        return gItemMasterExtList.stream()
                .filter(x -> x.getBusinessUnit().equals(businessUnits.get(0)))
                .findFirst().orElse(gItemMasterExtList.get(0));
    }

    @Transactional
    public GItemMasterExt getItemMasterExt(String partNumber, String bu) {
        Session session = sessionFactory.getCurrentSession();
        return getItemMasterExt( partNumber, bu, session);
    }

    public GItemMasterExt getItemMasterExt(String partNumber, String bu, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", bu, "gItemMasterExtId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber, "gItemMasterExtId"));
        return querySingle(session, GItemMasterExt.class, conditions);
    }

    @Transactional
    public GItemMaster getPartFamily(String partFamily, List<String> buList) {

        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT * FROM G_ITEM_MASTER ");
        sql.append("WHERE BUSINESS_UNIT IN ( :buList ) ");
        sql.append("AND PART_FAMILY = PART_NUMBER ");
        sql.append("AND PART_FAMILY = :partFamily ");
        sql.append("AND R_STATUS = 'A' ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), GItemMaster.class);
        query.setParameterList("buList", buList);
        query.setParameter("partFamily", partFamily);
        List<GItemMaster> result = query.list();

        GItemMaster response = null;
        if (result != null && !result.isEmpty()) {
            response = result.get(0);
        }

        return response;
    }

    @Transactional
    public GItemMaster getItemMaster(String partNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        GItemMaster gItemMaster = querySingle(GItemMaster.class, conditions);
        return gItemMaster;
    }

    @Transactional
    public GAltItem getAtlItem(String businessUnit, String partNumber, long altPartSeqNo) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAltItem> criteria = builder.createQuery(GAltItem.class);
        Root<GAltItem> root = criteria.from(GAltItem.class);

        criteria.select(root).where(
                builder.equal(root.get("partNumber"), partNumber),
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("altPartSeqNo"), altPartSeqNo)
        );

        GAltItem response = new GAltItem();
        try{
            response = session.createQuery(criteria).getSingleResult();
        }
        catch (NoResultException e){

        }
        return response;
    }

    @Transactional
    public List<GAltItem> getAtlItem(String partNumber, String mfgPartNumber, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "mfgPartNumber", mfgPartNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<GAltItem> gAtlItem = queryList(GAltItem.class, conditions);
        return gAtlItem;
    }

    @Transactional
    public List<GAltItem> getAltItemListRestrictedSupplier(Map<String, Set<String>> supplierSiteCodeMap, List<String> businessUnits, String partNumber, String preferredPart,
                                                           String supplier, String supplierPartNumber, String supplierPartRev, String manufacturer, String mfgPartNumber, String mfgPartRev, boolean activeBySiteCode){
        StringBuilder queryStr = new StringBuilder();
        queryStr.append(" SELECT DISTINCT ");
        queryStr.append(getAltItemColumnList("ALT"));
        queryStr.append(" FROM G_ALT_ITEM ALT ");
        queryStr.append(utilDAO.joinWihPoLineOnPartNumber("ALT"));
        queryStr.append(" WHERE 1 = 1 ");
        queryStr.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "RI_PO", "SUPPLIER", "SITE_CODE", activeBySiteCode));
        queryStr.append(" AND ALT.BUSINESS_UNIT IN (:businessUnits) ");
        queryStr.append(" AND ALT.R_STATUS = 'A' ");
        if(!isNullorEmpty(partNumber)) {
            if(partNumber.contains("%") || partNumber.contains("_")) {
                queryStr.append(" AND ALT.PART_NUMBER LIKE :partNumber ");
            }else{
                queryStr.append(" AND ALT.PART_NUMBER = :partNumber ");
            }
        }
        if(!isNullorEmpty(preferredPart)) {
            if(preferredPart.contains("%") || preferredPart.contains("_")) {
                queryStr.append(" AND ALT.PREFERRED_PART LIKE :preferredPart ");
            }else{
                queryStr.append(" AND ALT.PREFERRED_PART = :preferredPart ");
            }
        }
        if(!isNullorEmpty(supplier)) {
            if(supplier.contains("%") || supplier.contains("_")) {
                queryStr.append(" AND ALT.SUPPLIER LIKE :supplier ");
            }else{
                queryStr.append(" AND ALT.SUPPLIER = :supplier ");
            }
        }
        if(!isNullorEmpty(supplierPartNumber)) {
            if(supplierPartNumber.contains("%") || supplierPartNumber.contains("_")) {
                queryStr.append(" AND ALT.SUPPLIER_PART_NUMBER LIKE :supplierPartNumber ");
            } else {
                queryStr.append(" AND ALT.SUPPLIER_PART_NUMBER = :supplierPartNumber ");
            }
        }
        if(!isNullorEmpty(supplierPartRev)) {
            if(supplierPartRev.contains("%") || supplierPartRev.contains("_")){
                queryStr.append(" AND ALT.SUPPLIER_PART_REV LIKE :supplierPartRev ");
            }else{
                queryStr.append(" AND ALT.SUPPLIER_PART_REV = :supplierPartRev ");
            }
        }
        if(!isNullorEmpty(manufacturer)) {
            if(manufacturer.contains("%") || manufacturer.contains("_")){
                queryStr.append(" AND ALT.MANUFACTURER LIKE :manufacturer ");
            }else{
                queryStr.append(" AND ALT.MANUFACTURER = :manufacturer ");
            }
        }
        if(!isNullorEmpty(mfgPartNumber)) {
            if(mfgPartNumber.contains("%") || mfgPartNumber.contains("_")){
                queryStr.append(" AND ALT.MFG_PART_NUMBER LIKE :mfgPartNumber ");
            }else{
                queryStr.append(" AND ALT.MFG_PART_NUMBER = :mfgPartNumber ");
            }
        }
        if(!isNullorEmpty(mfgPartRev)) {
            if(mfgPartRev.contains("%") || mfgPartRev.contains("_")){
                queryStr.append(" AND ALT.MFG_PART_REV LIKE :mfgPartRev ");
            }else{
                queryStr.append(" AND ALT.MFG_PART_REV = :mfgPartRev ");
            }
        }
        queryStr.append(" ORDER BY ALT.PART_NUMBER ASC");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(queryStr.toString());
        query.setParameterList("businessUnits", businessUnits);
        if(!isNullorEmpty(partNumber)){
            query.setParameter("partNumber", partNumber);
        }
        if(!isNullorEmpty(preferredPart)){
            query.setParameter("preferredPart", preferredPart);
        }
        if(!isNullorEmpty(supplier)){
            query.setParameter("supplier", supplier);
        }
        if(!isNullorEmpty(supplierPartNumber)){
            query.setParameter("supplierPartNumber", supplierPartNumber);
        }
        if(!isNullorEmpty(supplierPartRev)){
            query.setParameter("supplierPartRev", supplierPartRev);
        }
        if(!isNullorEmpty(manufacturer)){
            query.setParameter("manufacturer", manufacturer);
        }
        if(!isNullorEmpty(mfgPartNumber)){
            query.setParameter("mfgPartNumber", mfgPartNumber);
        }
        if(!isNullorEmpty(mfgPartRev)){
            query.setParameter("mfgPartRev", mfgPartRev);
        }

        List<Object[] > gAtlItemQueryRes = query.list();
        List<GAltItem> gAltItemList = new ArrayList<>();
        for(Object[] gAltIte: gAtlItemQueryRes) {
            gAltItemList.add(getAltItemObject(gAltIte));
        }
        return gAltItemList;
    }


    public StringBuilder getAltItemColumnList(String tablePrefix) {
        StringBuilder sb = new StringBuilder();
        sb.append(tablePrefix + ".PART_NUMBER, ");
        sb.append(tablePrefix + ".ALT_PART_SEQ_NO, ");
        sb.append(tablePrefix + ".BUSINESS_UNIT, ");
        sb.append(tablePrefix + ".R_STATUS, ");
        sb.append(tablePrefix + ".PREFERRED_PART, ");
        sb.append(tablePrefix + ".SUPPLIER, ");
        sb.append(tablePrefix + ".SUPPLIER_PART_NUMBER, ");
        sb.append(tablePrefix + ".SUPPLIER_PART_REV, ");
        sb.append(tablePrefix + ".MANUFACTURER, ");
        sb.append(tablePrefix + ".MFG_PART_NUMBER, ");
        sb.append(tablePrefix + ".MFG_PART_REV, ");
        sb.append(tablePrefix + ".HOST_ORGANIZATION, ");
        sb.append(tablePrefix + ".HOST_LAST_IMPORT_DATE, ");
        sb.append(tablePrefix + ".WHO_MODIFIED, ");
        sb.append(tablePrefix + ".DATE_MODIFIED, ");
        sb.append(tablePrefix + ".HOST_MRP_TYPE, ");
        sb.append(tablePrefix + ".G_ALT_ITEM_PK ");
        return sb;
    }

    GAltItem getAltItemObject(Object[] altItem) {
        GAltItem gAltItem = new GAltItem();
        int index = 0;
        gAltItem.setPartNumber((String) altItem[index++]);
        gAltItem.setAltPartSeqNo( altItem[index] == null ? null : utilDAO.convertBigDecimalToLong((BigDecimal) altItem[index]));
        index++;
        gAltItem.setBusinessUnit((String) altItem[index++]);
        gAltItem.setRStatus((String) altItem[index++]);
        gAltItem.setPreferredPart((String) altItem[index++]);
        gAltItem.setSupplier((String) altItem[index++]);
        gAltItem.setSupplierPartNumber((String) altItem[index++]);
        gAltItem.setSupplierPartRev((String) altItem[index++]);
        gAltItem.setManufacturer((String) altItem[index++]);
        gAltItem.setMfgPartNumber((String) altItem[index++]);
        gAltItem.setMfgPartRev((String) altItem[index++]);
        gAltItem.setHostOrganization((String) altItem[index++]);
        gAltItem.setHostLastImportDate((Date) altItem[index++]);
        gAltItem.setWhoModified((String) altItem[index++]);
        gAltItem.setDateModified((Date) altItem[index++]);
        gAltItem.setHostMrpType((String) altItem[index++]);
        gAltItem.setGAltItemPk(utilDAO.convertBigDecimalToLong((BigDecimal) altItem[index++]));

        return gAltItem;
    }

    @Transactional
    public List<GAltItem> getAltItemList(List<String> businessUnits, String partNumber, String preferredPart, String supplier, String supplierPartNumber, String supplierPartRev, String manufacturer, String mfgPartNumber, String mfgPartRev){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(partNumber)){
           if(partNumber.contains("%") || partNumber.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "partNumber", partNumber));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
           }
        }
        if(!isNullorEmpty(preferredPart)){
           if(preferredPart.contains("%") || preferredPart.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "preferredPart", preferredPart));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "preferredPart", preferredPart));
           }
        }
        if(!isNullorEmpty(supplier)){
           if(supplier.contains("%") || supplier.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "supplier", supplier));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
           }
        }
        if(!isNullorEmpty(supplierPartNumber)){
           if(supplierPartNumber.contains("%") || supplierPartNumber.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "supplierPartNumber", supplierPartNumber));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "supplierPartNumber", supplierPartNumber));
           }
        }
        if(!isNullorEmpty(supplierPartRev)){
           if(supplierPartRev.contains("%") || supplierPartRev.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "supplierPartRev", supplierPartRev));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "supplierPartRev", supplierPartRev));
           }
        }
        if(!isNullorEmpty(manufacturer)){
           if(manufacturer.contains("%") || manufacturer.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "manufacturer", manufacturer));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "manufacturer", manufacturer));
           }
        }
        if(!isNullorEmpty(mfgPartNumber)){
           if(mfgPartNumber.contains("%") || mfgPartNumber.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "mfgPartNumber", mfgPartNumber));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "mfgPartNumber", mfgPartNumber));
           }
        }
        if(!isNullorEmpty(mfgPartRev)){
           if(mfgPartRev.contains("%") || mfgPartRev.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "mfgPartRev", mfgPartRev));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "mfgPartRev", mfgPartRev));
           }
        }
        List<OrderCondition> orderConditions = new ArrayList<>();
        List<GAltItem> gAtlItem = queryList(GAltItem.class, conditions, orderConditions);
        return gAtlItem;
    }

    @Transactional
    public BigDecimal getSnUpperLevelSumUlQuantity(String workOrder, String businessUnit) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT SUM(UL_QUANTITY)  ");
        sb.append("from SN_UPPER_LEVEL  ");
        sb.append("where (WORK_ORDER = :WORK_ORDER)  ");
        sb.append("and ((UL_SERIAL_NUMBER IS NULL) or (UL_SERIAL_NUMBER = '')) ");
        sb.append("and (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("and (R_STATUS = 'A') ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
//        BigDecimal configCount = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
//        BigDecimal configCount = new BigDecimal(result.toString());
        BigDecimal configCount = new BigDecimal(((result == null) ? "0" : result.toString()));
        return configCount;
    }

    @Transactional
    public BigDecimal getSnUpperLevelConfigCount(String workOrder, String businessUnit, String scrapOperation, String isConfigComplete, String deviceApproved) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT count(*)  ");
        sb.append("from SN_UPPER_LEVEL  ");
        sb.append("where (WORK_ORDER = :WORK_ORDER)  ");
        sb.append("and ((UL_SERIAL_NUMBER IS NULL) or (UL_SERIAL_NUMBER = ''))  ");
        sb.append("and (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("and (R_STATUS = 'A') ");
        sb.append("and UL_OPERATION <> :SCRAP_OPERATION ");
        if (isConfigComplete.length() > 0) {
            sb.append("and (IS_CONFIG_COMPLETE = '" + isConfigComplete + "') ");
        }

        if (deviceApproved.length() > 0) {
            sb.append("and (DEVICE_APPROVED = '" + deviceApproved + "') ");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("SCRAP_OPERATION", scrapOperation);
//        BigDecimal configCount = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
        BigDecimal configCount = new BigDecimal(result.toString());
        return configCount;
    }

    @Transactional
    public BigDecimal getSnUpperLevelConfigScrapCount(String workOrder, String businessUnit, String ulPartNumber, String scrapOperation, String isConfigComplete, String deviceApproved) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT count(*) ");
        sb.append("from SN_UPPER_LEVEL  ");
        sb.append("where BUSINESS_UNIT = :BUSINESS_UNIT  ");
        sb.append("and (R_STATUS = 'A')  ");
        sb.append("and (UL_PART_NUMBER = :UL_PART_NUMBER)  ");
        sb.append("and UL_SERIAL_NUMBER in (SELECT SERIALNUM  ");
        sb.append("    from G_SERIAL_ASSIGN  ");
        sb.append("    where BUSINESS_UNIT = :BUSINESS_UNIT  ");
        sb.append("    and WORK_ORDER = :WORK_ORDER)  ");
        sb.append("and UL_SERIAL_NUMBER not in (Select SERIALNUM  ");
        sb.append("    from SN_TRANS_HIST  ");
        sb.append("    where BUSINESS_UNIT = :BUSINESS_UNIT  ");
        sb.append("    and OPERATION = :SCRAP_OPERATION ");
        sb.append("    and SERIALNUM IS NOT NULL) ");

        if (isConfigComplete.length() > 0) {
            sb.append("and (IS_CONFIG_COMPLETE = '" + isConfigComplete + "') ");
        }

        if (deviceApproved.length() > 0) {
            sb.append("and (DEVICE_APPROVED = '" + deviceApproved + "') ");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("UL_PART_NUMBER", ulPartNumber);
        query.setParameter("SCRAP_OPERATION", scrapOperation);
//        BigDecimal configCount = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
        BigDecimal configCount = new BigDecimal(result.toString());
        return configCount;
    }

    @Transactional
    public List<GWorkOrdersPickList> getPickListValues( String workOrder, String llPartNumber, String llComponentBomConfigID, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getPickListValues(session, workOrder,llPartNumber, llComponentBomConfigID, businessUnits);
    }

    public List<GWorkOrdersPickList> getPickListValues( Session session, String workOrder, String llPartNumber, String llComponentBomConfigID, List<String> businessUnits) {
        logger.debug("workOrder: " + workOrder);
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupConditionsList = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "component", llPartNumber));
        if(!isNullorEmpty(llComponentBomConfigID)) {
            GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
            groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "hostMrpType", EnumTypes.MRP_TYPE.DELTEK.getValue()));
            groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "llComponentBomConfigId", llComponentBomConfigID));
            groupConditionsList.add(groupQueryCondition);
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<GWorkOrdersPickList> gWorkOrdersPickListList = queryList(GWorkOrdersPickList.class, conditions, session, null, groupConditionsList);
        return gWorkOrdersPickListList;
    }

    @Transactional
    public List<SnUpperLevel> getLevels(String businessUnit, String serialNumber, Long ulsn, String partNumber) {
        StringBuilder sb = new StringBuilder(200);
        sb.append(" SELECT U.* ");
        sb.append(" FROM SN_UPPER_LEVEL U, SN_LOWER_LEVEL L ");
        sb.append(" WHERE (L.LL_SERIAL_NUMBER = :llSerialNumber) ");
        sb.append("   AND (U.ULSN = L.LL_ULSN) ");
        sb.append("   AND (U.UL_REV = L.UL_REV) ");
        sb.append("   AND (U.BUSINESS_UNIT = L.BUSINESS_UNIT) ");
        sb.append("   AND (U.ULSN <> :ulsn) ");
        sb.append("   AND (U.BUSINESS_UNIT = :businessUnit) ");
        sb.append("   AND (U.R_STATUS = 'A') ");
        if (StringUtils.isNotBlank(partNumber)) {
            sb.append(" AND (L.LL_PART_NUMBER = :llPartNumber) ");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(SnUpperLevel.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("llSerialNumber", serialNumber);
        query.setParameter("ulsn", ulsn);
        if (StringUtils.isNotBlank(partNumber)) {
            query.setParameter("llPartNumber", partNumber);
        }

        List<SnUpperLevel> snUpperLevelList = query.list();
        return snUpperLevelList;
    }

    public BigDecimal getUlLlDupCount(String serialNumber, String businessUnit, String partNumber, long ulsn) {
        return getUlLlDupCount(serialNumber, List.of(businessUnit), partNumber, ulsn);
    }

    @Transactional
    public BigDecimal getUlLlDupCount(String serialNumber, List<String> buList, String partNumber, long ulsn) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT COUNT(*) AS QTY ");
        sb.append(" FROM SN_UPPER_LEVEL U, SN_LOWER_LEVEL L  ");
        sb.append(" WHERE (LL_SERIAL_NUMBER = :llSerialNumber) ");
        sb.append("  AND (U.ULSN = L.LL_ULSN)  ");
        sb.append("  AND (U.UL_REV = L.UL_REV)  ");
        sb.append("  AND (U.BUSINESS_UNIT = L.BUSINESS_UNIT)  ");
        sb.append("  AND (U.BUSINESS_UNIT IN (:buList))  ");
        sb.append("  AND (U.R_STATUS = 'A')  ");
        sb.append("  AND (LL_PART_NUMBER = :llPartNumber) ");
        sb.append("  AND (U.ULSN <> :ulsn) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("llSerialNumber", serialNumber);
        query.setParameter("buList", buList);
        query.setParameter("llPartNumber", partNumber);
        query.setParameter("ulsn", ulsn);
//        BigDecimal dupCount = (BigDecimal) query.uniqueResult();
        Object result = (Number) query.uniqueResult();
        BigDecimal dupCount = new BigDecimal(result.toString());
        return dupCount;
    }


    @Transactional
    public void saveSnUpperLevel(SnUpperLevel snUpperLevel) throws Exception {

        if (snUpperLevel.getUlsn() == 0) {
            ZNextId zNextIdSnUpperLevel = getNext("SN_UPPER_LEVEL", snUpperLevel.getBusinessUnit(), "ULSN");
            snUpperLevel.setUlsn(zNextIdSnUpperLevel.getNextId());
        }

        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(snUpperLevel);
            tx.commit();
        } catch (IllegalArgumentException e) {
            if (tx != null) {
                tx.rollback();
            }
            throw new Exception(e);
        } finally {
            session.close();
        }
    }

    @Transactional
    public void saveSnLowerLevel(SnLowerLevel snLowerLevel) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            saveSnLowerLevel(session, snLowerLevel);
            tx.commit();
        } catch (IllegalArgumentException e) {
            if (tx != null) {
                tx.rollback();
            }
            throw new Exception(e);
        } finally {
            session.close();
        }
    }

    @Transactional
    public void saveSnLowerLevel(Session session, SnLowerLevel snLowerLevel) throws Exception {

        if (snLowerLevel.getLlsn() == 0) {
            ZNextId zNextIdSnUpperLevel = getNext("SN_LOWER_LEVEL", snLowerLevel.getBusinessUnit(), "LLSN");
            snLowerLevel.setLlsn(zNextIdSnUpperLevel.getNextId());
        }

        if(snLowerLevel.getComponentId() == 0) {
            ZNextId zNextIdSnUpperLevel = getNext("SN_LOWER_LEVEL", snLowerLevel.getBusinessUnit(), "COMPONENT_ID");
            snLowerLevel.setComponentId(zNextIdSnUpperLevel.getNextId());
            snLowerLevel.setComponentRev(1);
        }
        session.saveOrUpdate(snLowerLevel);
    }

    @Transactional
    public Boolean isPhantomPart(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
        sql.append("SELECT ITEM_TYPE FROM G_ITEM_MASTER ");
        sql.append("where PART_NUMBER = :PART_NUMBER and BUSINESS_UNIT = :BUSINESS_UNIT ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("PART_NUMBER", partNumber);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        Object[] o = (Object[]) query.uniqueResult();
        return ((o != null) && ("P".equals((String) o[1])));
    }

    @Transactional
    public List<Object[]> getRecordsToChangePart(String businessUnit, String ulPartNumber, String ulSerialNumber, String llPartNumber, String llSerialNumber) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
//        sql.append("Select SN_UPPER_LEVEL.UL_SERIAL_NUMBER, SN_UPPER_LEVEL.UL_PART_NUMBER, SN_LOWER_LEVEL.LL_PART_NUMBER, SN_LOWER_LEVEL.LL_SERIAL_NUMBER, SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK from SN_LOWER_LEVEL INNER JOIN SN_UPPER_LEVEL ON SN_LOWER_LEVEL.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT ");
//        sql.append("WHERE SN_UPPER_LEVEL.UL_SERIAL_NUMBER =  :ulSerialNumber ");
//        sql.append("AND SN_UPPER_LEVEL.UL_PART_NUMBER = :ulPartNumber ");
//        sql.append("AND SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit ");
//        sql.append("AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
//        sql.append("AND SN_LOWER_LEVEL.LL_SERIAL_NUMBER = :llSerialNumber ");
//        sql.append("AND SN_LOWER_LEVEL.LL_PART_NUMBER = :llPartNumber ");

        sql.append("with THIS(COMPUTEDLEVEL, BUSINESS_UNIT, UL_PART_NUMBER, UL_SERIAL_NUMBER, SN_UPPER_LEVEL_PK, LL_PART_NUMBER, LL_SERIAL_NUMBER,  SN_LOWER_LEVEL_PK ) \n"
                + "as\n"
                + "(\n"
                + "select \n"
                + "0, \n"
                + "UL.BUSINESS_UNIT,      \n"
                + "UL.UL_PART_NUMBER, \n"
                + "UL.UL_SERIAL_NUMBER, \n"
                + "UL.SN_UPPER_LEVEL_PK, \n"
                + "LL.LL_PART_NUMBER, \n"
                + "LL.LL_SERIAL_NUMBER, \n"
                + "LL.SN_LOWER_LEVEL_PK\n"
                + "from            \n"
                + "SN_UPPER_LEVEL as UL full outer join\n"
                + "SN_LOWER_LEVEL as LL on UL.ULSN = LL.LL_ULSN \n"
                + "and UL.ULSN = LL.LL_ULSN \n"
                + "and UL.UL_REV = LL.UL_REV \n"
                + "and UL.BUSINESS_UNIT = LL.BUSINESS_UNIT\n"
                + "where UL.R_STATUS = 'A'\n"
                + "and UL.BUSINESS_UNIT = :businessUnit     \n"
                + //BU
                "and LL.LL_PART_NUMBER = :llPartNumber    \n"
                + //Lower level part number
                "and LL.LL_SERIAL_NUMBER = :llSerialNumber \n"
                + //Lower level serial number
                "\n"
                + "union all\n"
                + "\n"
                + "select  \n"
                + "COMPUTEDLEVEL + 1,  \n"
                + "LL.BUSINESS_UNIT,\n"
                + "UL.UL_PART_NUMBER, \n"
                + "UL.UL_SERIAL_NUMBER, \n"
                + "UL.SN_UPPER_LEVEL_PK, \n"
                + "LL.LL_PART_NUMBER, \n"
                + "LL.LL_SERIAL_NUMBER, \n"
                + "LL.SN_LOWER_LEVEL_PK\n"
                + "from            \n"
                + "SN_UPPER_LEVEL as UL   join\n"
                + "SN_LOWER_LEVEL as LL on UL.ULSN = LL.LL_ULSN \n"
                + "and  UL.UL_REV = LL.UL_REV \n"
                + "and  UL.BUSINESS_UNIT = LL.BUSINESS_UNIT\n"
                + "join  THIS as YUP on  YUP.UL_PART_NUMBER  = LL.LL_PART_NUMBER \n"
                + "and YUP.UL_SERIAL_NUMBER = LL.LL_SERIAL_NUMBER\n"
                + "and YUP.BUSINESS_UNIT = LL.BUSINESS_UNIT\n"
                + ")\n"
                + "\n"
                + "select  \n"
                + "* \n"
                + "from \n"
                + "THIS \n"
                + "where COMPUTEDLEVEL = (select max(COMPUTEDLEVEL) from THIS)");

        NativeQuery query = session.createNativeQuery(sql.toString());
//        query.setParameter("ulSerialNumber", ulSerialNumber);
//        query.setParameter("ulPartNumber", ulPartNumber);
        query.setParameter("llSerialNumber", llSerialNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("llPartNumber", llPartNumber);

        List<Object[]> queryResult = query.list();
        return queryResult;
    }

    @Transactional
    public Boolean updateRecordsToChangePart(String businessUnit, String ulPartNumber, String ulSerialNumber, String llPartNumber, String llSerialNumber, String llPk, String newllPartNumber, String newllSerialNumber) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
        sql.append("UPDATE SN_LOWER_LEVEL ");
        sql.append("SET SN_LOWER_LEVEL.LL_SERIAL_NUMBER = :newllSerialNumber, SN_LOWER_LEVEL.LL_PART_NUMBER = :newllPartNumber ");
        sql.append("WHERE SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK = :llPk ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("newllSerialNumber", newllSerialNumber);
        query.setParameter("newllPartNumber", newllPartNumber);
        BigDecimal key = new BigDecimal(llPk);
        query.setParameter("llPk", key);

        int isSucess = query.executeUpdate();
        return (isSucess > 0);
    }

    @Transactional
    public PartNumberResponseDTO getPartNumByPO(List<String> businessUnitList, String poNumber, long poLine, long releaseNum, String supplierNumber){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
        sql.append("SELECT RI.PO_NUMBER, RI.PO_LINE, RI.BUSINESS_UNIT, RI.PART_NUMBER, RI.MFG_PART_NUMBER, GI.PART_DESC, GI.COMM_REF_NUM, GI.PART_REVISION, GI.MSL_LEVEL, GI.PART_BUYER, GI.TRACE_BY_HEAT_CODE, GI.TRACE_BY_DATE_CODE, GI.TRACE_BY_LOT_CODE, GI.TRACE_BY_SERIAL_NUMBER, GI.MODEL_NUMBER, GI.PART_CRITICALITY_CODE, RI.SUPPLIER, RI.SITE_CODE  ");
        sql.append("FROM RI_PO_LINE_ITEM RI ");
        sql.append("LEFT JOIN G_ITEM_MASTER GI ON RI.PART_NUMBER = GI.PART_NUMBER AND GI.BUSINESS_UNIT IN (:businessUnitList) AND GI.R_STATUS = :rStatus ");
        sql.append("WHERE RI.PO_NUMBER = :poNumber ");
        sql.append("AND RI.PO_LINE = :poLine ");
        sql.append("AND RI.RELEASE_NUM = :releaseNum ");
//        sql.append("AND RI.SUPPLIER = :supplierNumber ");
        sql.append("AND RI.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append("AND RI.R_STATUS = :rStatus ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("poNumber", poNumber);
        query.setParameter("poLine", poLine);
        query.setParameter("releaseNum", releaseNum);
//        query.setParameter("supplierNumber", supplierNumber);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("rStatus", 'A');
        Object[] queryResult = (Object[]) query.uniqueResult();

        PartNumberResponseDTO response = null;
        if(queryResult != null){
            response = new PartNumberResponseDTO();
            response.setPoNumber((String)queryResult[0]);
            response.setPoLine((queryResult[1] != null)?((BigDecimal)queryResult[1]).longValueExact() : 0);
            response.setBusinessUnit((String)queryResult[2]);
            response.setPartNumber((String)queryResult[3]);
            response.setMfgPartNumber((String)queryResult[4]);
            response.setPartDesc((String)queryResult[5]);
            response.setCommRefNum((String)queryResult[6]);
            response.setPartRevision((String)queryResult[7]);
            response.setMslLevel((String)queryResult[8]);
            response.setPartBuyer((queryResult[9] != null)? (String)queryResult[9]: null);
            response.setTraceByHeatCode((String)queryResult[10]);
            response.setTraceByDateCode((String)queryResult[11]);
            response.setTraceByLotCode((String)queryResult[12]);
            response.setTraceBySerialNumber((String)queryResult[13]);
            response.setModelNumber((String)queryResult[14]);
            response.setPartCriticalityCode((String)queryResult[15]);
            response.setSupplier((String)queryResult[16]);
            response.setSiteCode((String)queryResult[17]);
        }
        return response;
    }

    @Transactional
    public GItemMasterPartInfoResponseDTO getPartInfo(GItemMasterPartInfoRequestDTO request) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT PART_DESC, COMM_REF_NUM  ");
        sb.append("from G_ITEM_MASTER  ");
        sb.append("where (PART_NUMBER = :PART_NUMBER)  ");
        sb.append("and R_STATUS = 'A' ");
        sb.append("and (BUSINESS_UNIT in (:BUSINESS_UNIT, :MBU))  ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("PART_NUMBER", request.getPartNumber());
        query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
        query.setParameter("MBU", request.getMasterBusinessUnit());

        Object[] queryResult = (Object[]) query.uniqueResult();
        GItemMasterPartInfoResponseDTO result = null;
        if(queryResult != null){
            result = new GItemMasterPartInfoResponseDTO();
            result.setPartNumberDescription((String)queryResult[0]);
            result.setCommodityCode((String)queryResult[1]);
        }
        return result;
    }

    @Transactional
    public Map<Long, List<GItemMaster>> findPartNumberList(List<String> buList, FindPartNumberRequestDTO request, Map<String, Set<String>> supplierSiteCodeMap, boolean activeBySiteCode, Map<String, String>loadOptions, Boolean exportingData, String loginId) {
        return findPartNumberList(buList, request, supplierSiteCodeMap, sessionFactory.getCurrentSession(), activeBySiteCode, loadOptions, exportingData, loginId);
    }

    public Map<Long, List<GItemMaster>> findPartNumberList(List<String> buList, FindPartNumberRequestDTO request,
                                                             Map<String, Set<String>> supplierSiteCodeMap, Session session, boolean activeBySiteCode, Map<String, String>loadOptions, Boolean exportingData, String loginId) {
        String partNumber = request.getPartNumber();
        List<String> partWithSuppRel = null;
        boolean supplierRestricted = false;
        Long skipRows = 0L;
        Long takeRows =  0L;
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }
        String sortSelector = "";
        String sortOrder = "";
        Long totalCount = 0L;
        String filterString = "";
        String lockString = "";
        String currentDate = "";

        if(loadOptions.containsKey("sort")){
            Pair<String, String> sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
            sortSelector = sortOptions.getLeft();
            sortOrder = sortOptions.getRight();
        }

        if(loadOptions.containsKey("filter")){
            String filterOptions = loadOptions.get("filter");
            Map<String, Map<String,String>> result = ItemDAO.ItemMasterListCoulmns.toMap();
            filterString = paginationUtilDAO.getFilterString(filterOptions, result);
            filterString = filterString.replaceAll("G_ITEM_MASTER", "PN");
        }
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        }else{
            currentDate = "SYSDATE";
        }
        if(!isNull(supplierSiteCodeMap) && supplierSiteCodeMap.keySet().size() > 0) {
            partWithSuppRel = getPartNumberListHavingRelWithSupplier(buList, supplierSiteCodeMap, activeBySiteCode);
            if(isNull(partWithSuppRel) || partWithSuppRel.isEmpty()) {
                return new HashMap();
            }
            supplierRestricted = true;
        }
        if(request.isIsTypeAhead()){
            partNumber = partNumber + "%";  //When using with auto complete text box
        }
        String commodityCode = request.getCommodityCode();
        String partGroup = request.getPartGroup();
        String routeCode = request.getRouteCode();
        String altMfgPart = request.getAltMfgPart();

        StringBuilder sql = new StringBuilder(2048);
        sql.append("With  ");
        CteQueryResponseDTO businessUnitsCTE = paginationUtilDAO.getBusinessUnitsCTE("BusinessUnits", lockString);
        sql.append(businessUnitsCTE.getQueryString() + ",");
        CteQueryResponseDTO LoginCountryCodesCTE = paginationUtilDAO.getCountryCodeByLoginIdCTE("CountryCodesByLoginId", lockString);
        sql.append(LoginCountryCodesCTE.getQueryString() + ",");
        CteQueryResponseDTO securityGroupInfoCTE = paginationUtilDAO.getSecurityGroupInfoCTE("SecurityGroupInfo", lockString, businessUnitsCTE.getCteName());
        sql.append(securityGroupInfoCTE.getQueryString() + ",");
        CteQueryResponseDTO exportControlActiveCTE = paginationUtilDAO.getExportControlActiveCTE("ExportControlActive", lockString);
        sql.append(exportControlActiveCTE.getQueryString() + ",");
        CteQueryResponseDTO exportLicensesCTE = paginationUtilDAO.getExportLicensesCTE("ExportLicenses", lockString, currentDate, businessUnitsCTE.getCteName());
        sql.append(exportLicensesCTE.getQueryString() + ",");

        sql.append("FinalResults AS (");
        sql.append("SELECT \n");
        sql.append(getItemMasterSelects());
        sql.append("G_ITEM_MASTER_EXT.PLANNING_APPROVAL_TYPE,\n");                      //92
        sql.append("G_ITEM_MASTER_EXT.TRACE_BY_INVENTORY_ITEM_NUMBER,\n");              //93
        sql.append("G_ITEM_MASTER_EXT.MANUFACTURING_PLAN_REQUIRED,\n");                 //94
        sql.append("G_ITEM_MASTER_EXT.INTERVAL_CONTROLLED_ITEM,\n");                    //95
        sql.append("G_ITEM_MASTER_EXT.AVAILABLE_FOR_MTBF_REPORTING,\n");                //96
        sql.append("       CASE \n" +
                "            WHEN COUNTRY_CODE IS NULL OR COUNTRY_CODE = '' THEN 0 \n" +  //97
                "            ELSE 1 \n" +
                "           END AS HAS_COUNTRY_CODE,\n");
        sql.append("       CASE \n" +
                "            WHEN  UPPER(PN.ITEM_BUY)  = 'T' THEN 1 \n" +                  //98
                "            ELSE 0 \n" +
                "          END AS itemBuyBoolean,\n");
        sql.append("       CASE \n" +
                "            WHEN  UPPER(PN.ITEM_MAKE)  = 'T' THEN 1 \n" +                 //99
                "            ELSE 0 \n" +
                "          END AS itemMakeBoolean,\n");
        sql.append("       CASE \n" +
                "            WHEN  UPPER(PN.INSP_REQUIRED)  = 'T' THEN 1 \n" +             //100
                "            ELSE 0 \n" +
                "          END AS inspRequired,\n");
        sql.append("       CASE \n" +
                "            WHEN  UPPER(PN.RI_PLANNING_REQUIRED)  = 'T' THEN 1 \n" +      //101
                "            ELSE 0 \n" +
                "          END AS riPlanningRequired,\n");
        sql.append("       CASE \n" +
                "            WHEN  (PN.ITEM_TYPE)  = 'E' THEN 'Engineering' \n"+            //102
                "          END AS itemTypeFullName\n");
        sql.append("FROM G_ITEM_MASTER PN "+lockString+" \n");
        sql.append("LEFT JOIN  G_ITEM_MASTER_EXT "+lockString+" ON PN.PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER AND PN.BUSINESS_UNIT = G_ITEM_MASTER_EXT.BUSINESS_UNIT\n");
        sql.append("CROSS APPLY ExportControlActive ECA "+lockString+"");
        sql.append("WHERE \n");
        sql.append("    PN.BUSINESS_UNIT IN (:buList)\n");

        if(!isNullorEmpty(partNumber)){
            if(partNumber.contains("%") || partNumber.contains("_")){
                sql.append("    AND PART_NUMBER LIKE :partNumber \n");
            }else{
                sql.append("    AND PART_NUMBER = :partNumber \n");
            }
        }
        if(!isNullorEmpty(request.getPartDesc())){
            if(request.getPartDesc().contains("%") || request.getPartDesc().contains("_")){
                sql.append("    AND PART_DESC LIKE :partDesc \n");
            }else{
                sql.append("    AND PART_DESC = :partDesc \n");
            }
        }
        if(!isNullorEmpty(commodityCode)){
            if(commodityCode.contains("%") || commodityCode.contains("_")){
                sql.append("    AND COMM_REF_NUM LIKE :commRefNum \n");
            }else{
                sql.append("    AND COMM_REF_NUM = :commRefNum \n");
            }
        }
        if(!isNullorEmpty(partGroup)){
            if(partGroup.contains("%") || partGroup.contains("_")){
                sql.append("    AND PART_GROUP LIKE :partGroup \n");
            }else{
                sql.append("    AND PART_GROUP = :partGroup \n");
            }
        }
        if(!isNullorEmpty(routeCode) ){
            if(routeCode.contains("%") || routeCode.contains("_")){
                sql.append("    AND ROUTE_CODE_SN LIKE :routeCode \n");
            }else{
                sql.append("    AND ROUTE_CODE_SN = :routeCode \n");
            }
        }
        if(!isNullorEmpty(request.getItemMake()) ){
            sql.append("    AND ITEM_MAKE = :itemMake \n");
        }
        if(!isNullorEmpty(request.getItemBuy()) ){
            sql.append("    AND ITEM_BUY = :itemBuy \n");
        }
        if(!isNullorEmpty(request.getInspRequired()) ){
            sql.append("    AND INSP_REQUIRED = :inspRequired \n");
        }
        if(!isNullorEmpty(request.getRiPlanningRequired()) ){
            sql.append("    AND RI_PLANNING_REQUIRED = :riPlanningRequired \n");
        }
        if(!isNullorEmpty(request.getItemType())){
            sql.append("    AND ITEM_TYPE = :itemType \n");
        }
        if(supplierRestricted) {
            sql.append("    AND PART_NUMBER IN :pnlist \n");
        }
        if(!isNullorEmpty(altMfgPart)){
            sql.append("    AND PART_NUMBER IN ( \n");
            sql.append("        SELECT PART_NUMBER \n");
            sql.append("        FROM G_ALT_ITEM \n");
            sql.append("        WHERE \n");
            sql.append("            BUSINESS_UNIT IN :buList \n");
            sql.append("            AND R_STATUS = :rStatus \n");
            if(altMfgPart.contains("%") || altMfgPart.contains("_")){
                sql.append("            AND MFG_PART_NUMBER LIKE :altMfgPart \n");
            }else{
                sql.append("            AND MFG_PART_NUMBER = :altMfgPart \n");
            }
            sql.append("        GROUP BY PART_NUMBER ) \n");
        }
        if ( StringUtils.isNotEmpty( request.getPartFamily() ) ) {
            sql.append("    AND PART_FAMILY = :partFamily \n");
        }
        if ( StringUtils.isNotEmpty( request.getSerialNumberUniqueness() ) ) {
            sql.append("    AND SERIAL_NUMBER_UNIQUENESS = :serialNumberUniqueness \n");
        }
        if (!isNullorEmpty(request.getTraceBySerialNumber() )) {
            sql.append("    AND TRACE_BY_SERIAL_NUMBER = :traceBySerialNumber \n");
        }

        if ( StringUtils.isNotEmpty( request.getIntervalControlledItem() ) ) {
            sql.append("    AND G_ITEM_MASTER_EXT.INTERVAL_CONTROLLED_ITEM = :intervalControlledItem \n");
        }
        if (!isNullorEmpty(request.getAvailableForMtbf() )) {
            sql.append("    AND G_ITEM_MASTER_EXT.AVAILABLE_FOR_MTBF_REPORTING = :availableForMtbf \n");
        }

        sql.append("    AND R_STATUS = :rStatus \n");
        if(!filterString.isEmpty()){
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }

        sql.append("    -- Apply export control and proprietary logic\n" +
                "AND (\n" +
                "    -- If export control is inactive or null, check proprietary status\n" +
                "    CASE \n" +
                "        WHEN NOT EXISTS (SELECT 1 FROM ExportControlActive) THEN \n" +
                "            CASE \n" +
                "                -- Check proprietary status\n" +
                "                WHEN PN.PROPRIETARY = 'T' THEN\n" +
                "                    -- Check if user is allowed to view proprietary attachments\n" +
                "                    CASE \n" +
                "                        WHEN EXISTS (\n" +
                "                            SELECT 1 \n" +
                "                            FROM SecurityGroupInfo "+lockString+" \n" +
                "                            WHERE ALLOW_PROPRIETARY_ATTACHMENTS = 'T'\n" +
                "                        ) THEN 0 -- Not restricted if allowed\n" +
                "                        ELSE 1 -- Restricted if not allowed\n" +
                "                    END\n" +
                "                ELSE 0 -- Not restricted if not proprietary\n" +
                "            END\n" +
                "        ELSE 0 -- If export control is active, no restriction applied in this part\n" +
                "    END = 0 -- Only allow if part is not restricted\n" +
                ")\n" +
                "    AND (\n" +
                "        CASE\n" +
                "            -- Check if export control is active\n" +
                "            WHEN ECA.ACTIVATE_EXPORT_CONTROL = 1 THEN\n" +
                "                CASE\n" +
                "                    -- Item Master has Country Code\n" +
                "                    WHEN (PN.COUNTRY_CODE IS NOT NULL AND PN.COUNTRY_CODE != '') THEN\n" +
                "                        CASE\n" +
                "\t                        \n" +
                "                            -- Login ID / Country Match\n" +
                "\t                               WHEN PN.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+") THEN\n" +
                "\t\t                                CASE\n" +
                "\t\t\t                                \n" +
                "\t\t\t                             --Item Master is Proprietary    \n" +
                "\t\t                                 WHEN PN.PROPRIETARY ='T' THEN\n" +
                "                        \t\t\t\t\tCASE\n" +
                "\t\t                                    -- Export License Relation exists\n" +
                "\t\t\t\t                                    WHEN EXISTS (\n" +
                "\t\t\t\t                                        SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL "+lockString+"\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+"))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = PN.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = PN.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )\n" +
                "\t\t\t\t                                    ) THEN 1 -- Show Part\n" +
                "\t\t\t\t                                    ELSE 0 -- Do Not Show Part\n" +
                "\t\t\t\t                                \tEND\n" +
                "\t\t\t\t                             ELSE 1 -- Show Part\n" +
                "\t\t\t\t                             END\n" +
                "\t\t                            -- Login ID / Country Do Not Match, Do Not Show Part\n" +
                "\t\t                             ELSE \n" +
                "\t\t                             \tCASE \n" +
                "\t\t                             \t\t WHEN EXISTS (\n" +
                "\t\t\t\t                                         SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL "+lockString+"\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+"))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = PN.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = PN.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )\n" +
                "\t\t\t\t                                    ) THEN 1 -- Show Part\n" +
                "\t\t\t\t                              ELSE 0 -- Do Not Show Part\n" +
                "\t\t                             \tEND\t\n" +
                "\t\t                          END\n" +
                "                    -- Item Master does not have Country Code\n" +
                "                    ELSE\n" +
                "                        CASE\n" +
                "                            -- Item Master Proprietary / Restricted = On\n" +
                "                            WHEN PN.PROPRIETARY = 'T' THEN\n" +
                "                                CASE\n" +
                "                                    -- Security Group Proprietary On\n" +
                "                                    WHEN EXISTS (  SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL "+lockString+"\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+"))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = PN.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = PN.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )) THEN 1 -- Show Part\n" +
                "                                    ELSE 0 -- Do Not Show Part\n" +
                "                                END\n" +
                "                            ELSE 1 -- Show Part\n" +
                "                        END\n" +
                "                END\n" +
                "            -- Export control is not active\n" +
                "            ELSE\n" +
                "                CASE\n" +
                "                    -- Item Master Proprietary / Restricted = On\n" +
                "                    WHEN PN.PROPRIETARY = 'T' THEN\n" +
                "                        CASE\n" +
                "                            -- Security Group Proprietary On\n" +
                "                            WHEN EXISTS (SELECT 1 FROM SecurityGroupInfo "+lockString+" WHERE ALLOW_PROPRIETARY_ATTACHMENTS = 1) THEN 1 -- Show Part\n" +
                "                            ELSE 0 -- Do Not Show Part\n" +
                "                        END\n" +
                "                    ELSE 1 -- Show Part\n" +
                "                END\n" +
                "        END\n" +
                "    ) = 1 -- Only show rows where the part is not restricted\n" +
                "),");

        sql.append("CountCTE AS (\n" +
                "    SELECT COUNT(*) AS totalCount\n" +
                "    FROM FinalResults "+lockString+"\n" +
                "),\n");

        //-- PaginatedResults: This CTE selects all columns from FinalResults
        //-- It's used as the base for our paginated output
        sql.append("PaginatedResults AS (\n" +
                "    SELECT *\n" +
                "    FROM FinalResults "+lockString+"\n" +
                ")");

        //-- Main SELECT statement: This combines the paginated results with the total count
        sql.append("SELECT \n" +
                "    PR.*,  -- Select all columns from PaginatedResults\n" +
                "    CC.TotalCount  -- Add the TotalCount column to each row\n" +
                "FROM \n" +
                "    PaginatedResults PR "+lockString+"\n" +
                "CROSS JOIN \n" +
                "    CountCTE CC "+lockString+"\n" +
                "    -- CROSS JOIN adds TotalCount to each row of PaginatedResults\n");

        if(StringUtils.isEmpty(sortSelector)) {
            sql.append("ORDER BY PART_NUMBER ASC \n");
        } else {
            Map<String, String> columnInfo = ItemMasterListCoulmns.getMappedColumn(sortSelector);
            sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, "PR"));
        }

        if(exportingData != null && !exportingData) {
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", buList);
        if(!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        if(!isNullorEmpty(request.getPartDesc())) {
            query.setParameter("partDesc", request.getPartDesc());
        }
        if(!isNullorEmpty(commodityCode)) {
            query.setParameter("commRefNum", commodityCode);
        }
        if(!isNullorEmpty(partGroup)) {
            query.setParameter("partGroup", partGroup);
        }
        if(!isNullorEmpty(routeCode)) {
            query.setParameter("routeCode", routeCode);
        }
        if(!isNullorEmpty(request.getItemMake())) {
            query.setParameter("itemMake", request.getItemMake());
        }
        if(!isNullorEmpty(request.getItemBuy())) {
            query.setParameter("itemBuy", request.getItemBuy());
        }
        if(!isNullorEmpty(request.getInspRequired())) {
            query.setParameter("inspRequired", request.getInspRequired());
        }
        if(!isNullorEmpty(request.getRiPlanningRequired())) {
            query.setParameter("riPlanningRequired", request.getRiPlanningRequired());
        }
        if(!isNullorEmpty(request.getItemType())) {
            query.setParameter("itemType", request.getItemType());
        }
        if(!isNull(partWithSuppRel)) {
            query.setParameter("pnlist", partWithSuppRel);
        }
        query.setParameter("rStatus", "A");
        if(!isNull(altMfgPart)) {
            query.setParameter("altMfgPart", altMfgPart);
        }
        if(!isNullorEmpty(request.getPartFamily())) {
            query.setParameter("partFamily", request.getPartFamily());
        }
        if(!isNull(request.getSerialNumberUniqueness())) {
            query.setParameter("serialNumberUniqueness", request.getSerialNumberUniqueness());
        }
        if(!isNull(request.getSerialNumberUniqueness())) {
            query.setParameter("serialNumberUniqueness", request.getSerialNumberUniqueness());
        }
        if(!isNull(request.getTraceBySerialNumber())) {
            query.setParameter("traceBySerialNumber", request.getTraceBySerialNumber());
        }
        if ( !isNullorEmpty( request.getIntervalControlledItem() ) ) {
            query.setParameter("intervalControlledItem", request.getIntervalControlledItem());
        }
        if (!isNullorEmpty(request.getAvailableForMtbf() )) {
            query.setParameter("availableForMtbf", request.getAvailableForMtbf());
        }
        query.setParameter("loginId", loginId);
        if(exportingData != null && !exportingData) {
            query.setParameter("skipRows", skipRows);
            if(takeRows != null && takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }
        List<Object[]>resultList = query.list();
        List<GItemMaster> gItemMasters = populateValue(resultList);
        Map<Long, List<GItemMaster>> resultMap = new HashMap<>();
        totalCount = gItemMasters.size() > 0 ? gItemMasters.get(0).getTotalCount() : 0;
        resultMap.put(totalCount, gItemMasters);
        return resultMap;
    }

    public  List<GItemMaster> populateValue(List<Object[]>resultList) {
        List<GItemMaster> itemMasterList = new ArrayList<>();
        for (Object item[] : resultList) {
            GItemMaster itemMaster = new GItemMaster();
            itemMaster.setAllowDupLlForAQty((String) item[0]);
            if (!isNull(item[1])) {
                itemMaster.setAllowDupLlForQty(((Number) item[1]).longValue());
            }
            itemMaster.setAllowQtyGreaterThanOne((String) item[2]);
            itemMaster.setAllowSnSpecialChars((String) item[3]);
            itemMaster.setAppliesToFracas((String) item[4]);
            itemMaster.setAutoGenSerialNumber((String) item[5]);
            itemMaster.setBusinessUnit((String) item[6]);
            itemMaster.setClassCode((String) item[7]);
            if (!isNull(item[8])) {
                itemMaster.setClassKDefectLimit(((Number) item[8]).longValue());
            }
            itemMaster.setCommRefNum((String) item[9]);

            itemMaster.setConfigurationRequired((String) item[10]);
            itemMaster.setCotsItem((String) item[11]);
            itemMaster.setCountryCode((String) item[12]);
            itemMaster.setCustomerReportable((String) item[13]);
            itemMaster.setDateModified((Date) item[14]);
            itemMaster.setDesignAuthority((String) item[15]);
            itemMaster.setDfltLocationAccept((String) item[16]);
            itemMaster.setDrawingNumber((String) item[17]);
            itemMaster.setEndingSerialNumber((String) item[18]);
            if (!isNull(item[19])) {
                itemMaster.setExcessiveDeliddingLimit(((Number) item[19]).longValue());
            }

            if (!isNull(item[20])) {
                itemMaster.setExcessiveReworkLimit(((Number) item[20]).longValue());
            }
            itemMaster.setExternallyManaged((String) item[21]);
            itemMaster.setFactoryCode((String) item[22]);
            if (!isNull(item[23])) {
                itemMaster.setGItemMasterPk(((Number) item[23]).longValue());
            }
            itemMaster.setHazmatControlled((String) item[24]);
            itemMaster.setHostLastImportDate((Date) item[25]);
            itemMaster.setHostMrpType((String) item[26]);
            itemMaster.setHostOrganization((String) item[27]);
            itemMaster.setInspRequired((String) item[28]);
            itemMaster.setInvCode((String) item[29]);

            itemMaster.setItemBuy((String) item[30]);
            itemMaster.setItemCfeGfe((String) item[31]);
            itemMaster.setItemMake((String) item[32]);
            itemMaster.setItemType((String) item[33]);
            itemMaster.setLastSerialNumberUsed((String) item[34]);
            if (!isNull(item[35])) {
                itemMaster.setLifeCycleDuration(((Number) item[35]).longValue());
            }
            itemMaster.setLineReplaceableUnit((String) item[36]);
            itemMaster.setManageByAssetNumber((String) item[37]);
            itemMaster.setModelNumber((String) item[38]);
            itemMaster.setMsdsNumber((String) item[39]);

            itemMaster.setMslLevel((String) item[40]);
            itemMaster.setNationalStockNumber((String) item[41]);
            itemMaster.setPartBuyer((String) item[42]);
            itemMaster.setPartCriticalityCode((String) item[43]);
            itemMaster.setPartDesc((String) item[44]);
            itemMaster.setPartDesc2((String) item[45]);
            itemMaster.setPartFamily((String) item[46]);
            itemMaster.setPartGroup((String) item[47]);
            itemMaster.setPartIsOnHold((String) item[48]);
            itemMaster.setPartNumber((String) item[49]);

            itemMaster.setPartPlanner((String) item[50]);
            itemMaster.setPartRevision((String) item[51]);
            itemMaster.setPartStdCost((BigDecimal) item[52]);
            itemMaster.setPartType((String) item[53]);
            itemMaster.setPatternNumber((String) item[54]);
            itemMaster.setPrimaryLocation((String) item[55]);
            itemMaster.setProdGroup((String) item[56]);
            itemMaster.setProductSubgroup((String) item[57]);
            itemMaster.setPromptCustSnInfo((String) item[58]);
            itemMaster.setProprietary((String) item[59]);

            itemMaster.setPrvntWoCloseDeviceConfig((String) item[60]);
            itemMaster.setPrvntWoCloseIncompConfig((String) item[61]);
            itemMaster.setPrvntWoCloseMissingConfig((String) item[62]);
            itemMaster.setPrvntWoCloseOpenIp((String) item[63]);
            itemMaster.setPrvntWoCloseOpenNc((String) item[64]);
            itemMaster.setPrvntWoCloseRoutedQty((String) item[65]);
            itemMaster.setRStatus((String) item[66]);
            if (!isNull(item[67])) {
                itemMaster.setReceivingOpportunityCount(((Number) item[67]).longValue());
            }
            itemMaster.setReleased((String) item[68]);
            if (!isNull(item[69])) {
                itemMaster.setRevision(((Number) item[69]).longValue());
            }

            itemMaster.setRiPlanningRequired((String) item[70]);
            itemMaster.setRouteCodeSn((String) item[71]);
            if (!isNull(item[72])) {
                itemMaster.setRouteNumber(((Number) item[72]).longValue());
            }
            if (!isNull(item[73])) {
                itemMaster.setRoutingSequenceId(((Number) item[73]).longValue());
            }
            itemMaster.setSerialNumberUniqueness((String) item[74]);
            if (!isNull(item[75])) {
                itemMaster.setShelfLife(((Number) item[75]).longValue());
            }
            itemMaster.setSoftwareRequired((String) item[76]);
            itemMaster.setSoftwareType((String) item[77]);
            itemMaster.setStartingSerialNumber((String) item[78]);
            itemMaster.setTariffCode((String) item[79]);

            itemMaster.setTimeControlledItem((String) item[80]);
            itemMaster.setTraceByDateCode((String) item[81]);
            itemMaster.setTraceByHeatCode((String) item[82]);
            itemMaster.setTraceByLotCode((String) item[83]);
            itemMaster.setTraceByReceiverNumber((String) item[84]);
            itemMaster.setTraceBySerialNumber((String) item[85]);
            itemMaster.setTraceByShelfLife((String) item[86]);
            itemMaster.setTraceByTraceCode((String) item[87]);
            itemMaster.setTraceByUid((String) item[88]);
            itemMaster.setTraceByWorkOrder((String) item[89]);
            itemMaster.setUnitOfMeasure((String) item[90]);
            itemMaster.setWhoModified((String) item[91]);

            itemMaster.setPlanningApprovalType((String) item[92]);
            itemMaster.setTraceByInventoryItemNumber((String) item[93]);
            itemMaster.setManufacturingPlanRequired((String) item[94]);
            itemMaster.setIntervalControlledItem((String) item[95]);
            itemMaster.setAvailableForMtbfReporting((String) item[96]);
            itemMaster.setItemBuyBoolean((Integer) item[98] == 1 ? true : false);
            itemMaster.setItemMakeBoolean((Integer) item[99] == 1 ? true : false);
            itemMaster.setInspRequiredBoolean((Integer) item[100] == 1 ? true : false);
            itemMaster.setRiPlanningRequiredBoolean((Integer) item[101] == 1 ? true : false);
            itemMaster.setItemTypeFullName((String) item[102]);
            if (!isNull(item[103])) {
                itemMaster.setTotalCount(((Number) item[103]).longValue());
            }

            itemMasterList.add(itemMaster);
        }
        return itemMasterList;
    }


    public String getItemMasterSelects() {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("PN.ALLOW_DUP_LL_FOR_A_QTY,\n");       //0
        sql.append("PN.ALLOW_DUP_LL_FOR_QTY,\n");         //1
        sql.append("PN.ALLOW_QTY_GREATER_THAN_ONE,\n");   //2
        sql.append("PN.ALLOW_SN_SPECIAL_CHARS,\n");       //3
        sql.append("PN.APPLIES_TO_FRACAS,\n");            //4
        sql.append("PN.AUTO_GEN_SERIAL_NUMBER,\n");       //5
        sql.append("PN.BUSINESS_UNIT,\n");                //6
        sql.append("PN.CLASS_CODE,\n");                  //7
        sql.append("PN.CLASS_K_DEFECT_LIMIT,\n");         //8
        sql.append("PN.COMM_REF_NUM,\n");                 //9

        sql.append("PN.CONFIGURATION_REQUIRED,\n");       //10
        sql.append("PN.COTS_ITEM,\n");                    //11
        sql.append("PN.COUNTRY_CODE,\n");                 //12
        sql.append("PN.CUSTOMER_REPORTABLE,\n");          //13
        sql.append("PN.DATE_MODIFIED,\n");                //14
        sql.append("PN.DESIGN_AUTHORITY,\n");             //15
        sql.append("PN.DFLT_LOCATION_ACCEPT,\n");         //16
        sql.append("PN.DRAWING_NUMBER,\n");               //17
        sql.append("PN.ENDING_SERIAL_NUMBER,\n");         //18
        sql.append("PN.EXCESSIVE_DELIDDING_LIMIT,\n");    //19

        sql.append("PN.EXCESSIVE_REWORK_LIMIT,\n");       //20
        sql.append("PN.EXTERNALLY_MANAGED,\n");           //21
        sql.append("PN.FACTORY_CODE,\n");                 //22
        sql.append("PN.G_ITEM_MASTER_PK,\n");             //23
        sql.append("PN.HAZMAT_CONTROLLED,\n");            //24
        sql.append("PN.HOST_LAST_IMPORT_DATE,\n");        //25
        sql.append("PN.HOST_MRP_TYPE,\n");                //26
        sql.append("PN.HOST_ORGANIZATION,\n");            //27
        sql.append("PN.INSP_REQUIRED,\n");                //28
        sql.append("PN.INV_CODE,\n");                     //29

        sql.append("PN.ITEM_BUY,\n");                     //30
        sql.append("PN.ITEM_CFE_GFE,\n");                 //31
        sql.append("PN.ITEM_MAKE,\n");                    //32
        sql.append("PN.ITEM_TYPE,\n");                    //33
        sql.append("PN.LAST_SERIAL_NUMBER_USED,\n");      //34
        sql.append("PN.LIFE_CYCLE_DURATION,\n");          //35
        sql.append("PN.LINE_REPLACEABLE_UNIT,\n");        //36
        sql.append("PN.MANAGE_BY_ASSET_NUMBER,\n");       //37
        sql.append("PN.MODEL_NUMBER,\n");                 //38
        sql.append("PN.MSDS_NUMBER,\n");                  //39

        sql.append("PN.MSL_LEVEL,\n");                    //40
        sql.append("PN.NATIONAL_STOCK_NUMBER,\n");        //41
        sql.append("PN.PART_BUYER,\n");                   //42
        sql.append("PN.PART_CRITICALITY_CODE,\n");        //43
        sql.append("PN.PART_DESC,\n");                    //44
        sql.append("PN.PART_DESC2,\n");                   //45
        sql.append("PN.PART_FAMILY,\n");                  //46
        sql.append("PN.PART_GROUP,\n");                   //47
        sql.append("PN.PART_IS_ON_HOLD,\n");              //48
        sql.append("PN.PART_NUMBER,\n");                  //49

        sql.append("PN.PART_PLANNER,\n");                 //50
        sql.append("PN.PART_REVISION,\n");                //51
        sql.append("PN.PART_STD_COST,\n");                //52
        sql.append("PN.PART_TYPE,\n");                    //53
        sql.append("PN.PATTERN_NUMBER,\n");               //54
        sql.append("PN.PRIMARY_LOCATION,\n");             //55
        sql.append("PN.PROD_GROUP,\n");                   //56
        sql.append("PN.PRODUCT_SUBGROUP,\n");             //57
        sql.append("PN.PROMPT_CUST_SN_INFO,\n");          //58
        sql.append("PN.PROPRIETARY,\n");                  //59

        sql.append("PN.PRVNT_WO_CLOSE_DEVICE_CONFIG,\n"); //60
        sql.append("PN.PRVNT_WO_CLOSE_INCOMP_CONFIG,\n"); //61
        sql.append("PN.PRVNT_WO_CLOSE_MISSING_CONFIG,\n");//62
        sql.append("PN.PRVNT_WO_CLOSE_OPEN_IP,\n");       //63
        sql.append("PN.PRVNT_WO_CLOSE_OPEN_NC,\n");       //64
        sql.append("PN.PRVNT_WO_CLOSE_ROUTED_QTY,\n");    //65
        sql.append("PN.R_STATUS,\n");                     //66
        sql.append("PN.RECEIVING_OPPORTUNITY_COUNT,\n");  //67
        sql.append("PN.RELEASED,\n");                     //68
        sql.append("PN.REVISION,\n");                     //69

        sql.append("PN.RI_PLANNING_REQUIRED,\n");         //70
        sql.append("PN.ROUTE_CODE_SN,\n");                //71
        sql.append("PN.ROUTE_NUMBER,\n");                 //72
        sql.append("PN.ROUTING_SEQUENCE_ID,\n");          //73
        sql.append("PN.SERIAL_NUMBER_UNIQUENESS,\n");     //74
        sql.append("PN.SHELF_LIFE,\n");                   //75
        sql.append("PN.SOFTWARE_REQUIRED,\n");            //76
        sql.append("PN.SOFTWARE_TYPE,\n");                //77
        sql.append("PN.STARTING_SERIAL_NUMBER,\n");       //78
        sql.append("PN.TARIFF_CODE,\n");                  //79

        sql.append("PN.TIME_CONTROLLED_ITEM,\n");         //80
        sql.append("PN.TRACE_BY_DATE_CODE,\n");           //81
        sql.append("PN.TRACE_BY_HEAT_CODE,\n");           //82
        sql.append("PN.TRACE_BY_LOT_CODE,\n");            //83
        sql.append("PN.TRACE_BY_RECEIVER_NUMBER,\n");     //84
        sql.append("PN.TRACE_BY_SERIAL_NUMBER,\n");       //85
        sql.append("PN.TRACE_BY_SHELF_LIFE,\n");          //86
        sql.append("PN.TRACE_BY_TRACE_CODE,\n");          //87
        sql.append("PN.TRACE_BY_UID,\n");                 //88
        sql.append("PN.TRACE_BY_WORK_ORDER,\n");          //89
        sql.append("PN.UNIT_OF_MEASURE,\n");              //90
        sql.append("PN.WHO_MODIFIED,\n");                 //91

        return sql.toString();
    }

    public String parseFilterOptionsToSqlString2 (JsonNode filterOptions){

        if (filterOptions.isArray() && filterOptions.size() == 3 && filterOptions.get(1).isTextual() &&  paginationUtilDAO.isComparisonOperator(filterOptions.get(1).asText())) {
            StringBuilder dbColumnInfo = new StringBuilder();
            StringBuilder dbColumnInfo1 = new StringBuilder();
            StringBuilder baseResultInfo = new StringBuilder();
            String column = filterOptions.get(0).asText();
            String operator = filterOptions.get(1).asText();
            String value = "";
            String[] splitValue = null;

            Map<String, String> mappedColumn = ItemMasterListCoulmns.getMappedColumn(column);


            if(mappedColumn.containsKey("dbName") && mappedColumn.get("dbName").startsWith("AC_IDS")){

                dbColumnInfo.append("CONCAT(COALESCE("+mappedColumn.get("dbName")+"."+mappedColumn.get("columnName1")+", ''), ' ',COALESCE("+mappedColumn.get("dbName")+"."+mappedColumn.get("columnName2")+", ''))");
            }else if(mappedColumn.containsKey("dbName") && mappedColumn.containsKey("columnName1") && !mappedColumn.containsKey("columnName2")) {
                dbColumnInfo.append(mappedColumn.get("dbName"));
                dbColumnInfo.append(".");
                dbColumnInfo.append(mappedColumn.get("columnName1"));
            }

            // Handle numbers and strings
            if (filterOptions.get(2).isNumber()) {
                if("contains".equals(operator)){
                    value = "'%" + filterOptions.get(2).asText() + "%'";
                }else{
                    value = filterOptions.get(2).asText();
                }
            } else {
                if("contains".equals(operator)){
                    value = "'%" + filterOptions.get(2).asText() + "%'";
                }else{
                    value = "'" + filterOptions.get(2).asText() + "'";
                }
            }

            if ("contains".equals(operator)) {
                baseResultInfo.append(dbColumnInfo + " " + "LIKE" + " " + value);
            }else{
                baseResultInfo.append(dbColumnInfo + " " + operator + " " + value);
            }

            return baseResultInfo.toString();
        }
        StringBuilder filterString = new StringBuilder();

        for (int i = 0; i < filterOptions.size(); i++) {
            JsonNode element = filterOptions.get(i);

            if (element.isTextual() && paginationUtilDAO.isLogicalOperator(element.asText())) {
                // Logical operator (and/or)
                filterString.append(" ").append(element.asText().toUpperCase()).append(" ");
            } else if (element.isArray()) {
                // Recursively handle nested arrays
                filterString.append("(").append(parseFilterOptionsToSqlString(element)).append(")");
            }
        }

        return filterString.toString();
    }


    public static enum ItemMasterListCoulmns {
        partNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_NUMBER")),
        partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC")),
        commRefNum(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COMM_REF_NUM")),
        classCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "AMCLASS_CODESN")),
        invCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "INV_CODE")),
        partBuyer(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_BUYER")),
        partCriticalityCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_CRITICALITY_CODE")),
        partPlanner(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_PLANNER")),
        prodGroup(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "V_NAMEPROD_GROUP")),
        rStatus(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "R_STATUS")),
        routCodeSn(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ROUTE_CODE_SN")),
        shelfLife(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "shelfLife")),
        snPatternNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PATTERN_NUMBER")),
        tarrifCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TARIFF_CODE")),
        partGroup(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_GROUP")),
        partRevision(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_REVISION")), // F4
        itemMake(Map.of("dbName", "G_ITEM_MASTER", "columnName1" , "ITEM_MAKE")),
        itemBuy(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ITEM_BUY")), // F1 & L1
        inspRequired(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "INSP_REQUIRED")),
        riPlanningRequired(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "RI_PLANNING_REQUIRED")),
        itemType(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ITEM_TYPE")), // F3 & L3
        customerReportable(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "CUSTOMER_REPORTABLE")),
        businessUnit(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "BUSINESS_UNIT"));

        private  Map<String, String> itemMasterlistColumnIndicator;
        private  Map<String, String> columnDetails;

        private ItemMasterListCoulmns( Map<String, String> auditlistColumnIndicator) {
            this.itemMasterlistColumnIndicator = auditlistColumnIndicator;
            this.columnDetails = auditlistColumnIndicator;
        }

        public  Map<String, String> getItemMasterlistColumnIndicator() {
            return itemMasterlistColumnIndicator;
        }

        public static  Map<String, String> getMappedColumn(String key){
            for (ItemDAO.ItemMasterListCoulmns mapper : ItemDAO.ItemMasterListCoulmns.values()) {
                if (mapper.name().equalsIgnoreCase(key)) {
                    return mapper.getItemMasterlistColumnIndicator();
                }
            }
            return null;
        }


//        ItemMasterListCoulmns(Map<String, String> columnDetails) {
//            this.columnDetails = columnDetails;
//        }

        public Map<String, String> getColumnDetails() {
            return columnDetails;
        }

        public static Map<String, Map<String, String>> toMap() {
            return Arrays.stream(values())
                    .collect(Collectors.toMap(
                            Enum::name,
                            ItemMasterListCoulmns::getColumnDetails // Directly use columnDetails
                    ));
        }
    }

//    private static boolean isComparisonOperator(String operator) {
//        return operator.equals("=") || operator.equals("<") || operator.equals(">") || operator.equals("<=") || operator.equals(">=") || operator.equals("<>") || operator.equals("contains");
//    }
//
//    private static boolean isLogicalOperator(String operator) {
//        return operator.equalsIgnoreCase("and") || operator.equalsIgnoreCase("or");
//    }

    @Transactional
    public List<String> getPartNumberListHavingRelWithSupplier(List<String> businessUnits, Map< String, Set<String>> supplierSiteCodeMap, boolean activeBySiteCode) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT DISTINCT PART_NUMBER  ");
        sb.append(" FROM RI_PO_LINE_ITEM  ");
        sb.append(" WHERE ");
        sb.append(" (BUSINESS_UNIT IN (:businessUnits))  ");
        sb.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "RI_PO_LINE_ITEM", "SUPPLIER", "SITE_CODE", activeBySiteCode));
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnits", businessUnits);

        List<String> partList =  query.list();

        return partList;
    }


    @Transactional
    public List<RiMaster> getRiMaster(String partNumber, String supplier, List<String> businessUnits, String SiteCode, boolean manageSupplierBySiteCode) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(manageSupplierBySiteCode){
            conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", SiteCode));
        }
        List<RiMaster> response = queryList(RiMaster.class, conditions);
        return response;
    }

    public void updateRiMaster(RiMaster riMaster) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            RiSkipLotHist riSkipLotHist = new RiSkipLotHist();
            copyProperties(riMaster, riSkipLotHist);
            riSkipLotHist.setWhoModified(riMaster.getSkipWhoMod());
            riSkipLotHist.setDateModified(riMaster.getSkipDateMod());
            riSkipLotHist.setRevision(riMaster.getSkipRev());
            session.saveOrUpdate(riMaster);
            session.save(riSkipLotHist);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }

    @Transactional
    public List<Long> getIp(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit) {
        return getIp(pn, sn, lotCode, heatCode, dateCode, businessUnit, null);
    }

    @Transactional
    public List<Long> getIp(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit, String workOrder) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT i.ipsn  \n");
        sb.append("FROM ip_record i LEFT JOIN ip_transact ism  \n");
        sb.append("ON i.ipsn = ism.ipsn  \n");
        sb.append("AND i.business_unit = ism.business_unit  \n");
        sb.append("WHERE i.business_unit = :businessUnit  \n");

        sb.append("AND i.part_number = :pn  \n");
        if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append("AND ism.serial_num = :sn  \n");
        } else {
            if (StringUtils.isNotEmpty(lotCode)) {
                sb.append("AND ism.lot_code = :lotCode  \n");
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                sb.append("AND ism.heat_code = :heatCode  \n");
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                sb.append("AND ism.date_code = :dateCode  \n");
            }
            if (StringUtils.isNotEmpty(workOrder)) {
                sb.append("AND i.work_order = :workOrder  \n");
            }
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);

        query.setParameter("pn", pn);
        if ( StringUtils.isNotEmpty( sn ) ) {
          query.setParameter("sn", sn);
        } else {
            if (StringUtils.isNotEmpty(lotCode)) {
                query.setParameter("lotCode", lotCode);
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                query.setParameter("heatCode", heatCode);
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                query.setParameter("dateCode", dateCode);
            }
            if (StringUtils.isNotEmpty(workOrder)) {
                query.setParameter("workOrder", workOrder);
            }
        }

        List<BigDecimal> resultTemp =  (query.getResultList());
        List<Long> result = new ArrayList<>();
        for(BigDecimal result1: resultTemp){
            result.add((result1).longValue());
        }

        return result;
    }

    @Transactional
    public List<IpRecMinimalInfoObj> getIpBasicInfoList(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit){
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT i.ipsn, i.business_unit, i.insp_status  \n");
        sb.append("FROM ip_record i, ip_transact ism  \n");
        sb.append("WHERE i.business_unit = :businessUnit  \n");
        sb.append("AND i.business_unit = ism.business_unit  \n");
        sb.append("AND i.ipsn = ism.ipsn  \n");

        sb.append("AND i.part_number = :pn  \n");
        if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append("AND ism.serial_num = :sn  \n");
        } else {
            if (StringUtils.isNotEmpty(lotCode)) {
                sb.append("AND ism.lot_code = :lotCode  \n");
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                sb.append("AND ism.heat_code = :heatCode  \n");
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                sb.append("AND ism.date_code = :dateCode  \n");
            }
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);

        query.setParameter("pn", pn);
        if ( StringUtils.isNotEmpty( sn ) ) {
          query.setParameter("sn", sn);
        } else {
            if (StringUtils.isNotEmpty(lotCode)) {
                query.setParameter("lotCode", lotCode);
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                query.setParameter("heatCode", heatCode);
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                query.setParameter("dateCode", dateCode);
            }
        }

       List<Object[]> resultTemp =  query.list();
        List<IpRecMinimalInfoObj> ipInfoList = new ArrayList<>();
        for(Object[] result1: resultTemp){
            ipInfoList.add(new IpRecMinimalInfoObj(result1));
        }
        return ipInfoList;
    }

    @Transactional
    public List<Long> getNc(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit, String workOrder) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT n.ncsn  \n");
        sb.append("FROM nonconform n LEFT JOIN nc_serial_master nsm  \n");
        sb.append("ON n.ncsn = nsm.ncsn  \n");
        sb.append("AND n.business_unit = nsm.business_unit  \n");
        sb.append("WHERE n.business_unit = :businessUnit  \n");

        sb.append("AND n.nc_pn = :pn  \n");
        if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append("AND nsm.sn = :sn  \n");
        } else if ( StringUtils.isNotEmpty( lotCode ) ) {
          sb.append("AND nsm.lot_code = :lotCode  \n");
        }
        if ( StringUtils.isNotEmpty( heatCode ) ) {
          sb.append("AND nsm.heat_code = :heatCode  \n");
        }
        if ( StringUtils.isNotEmpty( dateCode ) ) {
          sb.append("AND nsm.date_code = :dateCode  \n");
        }
        if (StringUtils.isNotEmpty(workOrder)) {
            sb.append("AND n.work_order = :workOrder  \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);

        query.setParameter("pn", pn);
        if ( StringUtils.isNotEmpty( sn ) ) {
          query.setParameter("sn", sn);
        } else if ( StringUtils.isNotEmpty( lotCode ) ) {
          query.setParameter("lotCode", lotCode);
        }
        if ( StringUtils.isNotEmpty( heatCode ) ) {
          query.setParameter("heatCode", heatCode);
        }
        if ( StringUtils.isNotEmpty( dateCode ) ) {
          query.setParameter("dateCode", dateCode);
        }
        if (StringUtils.isNotEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }

        List<BigDecimal> resultTemp =  (query.getResultList());
        List<Long> result = new ArrayList<>();
        for(BigDecimal result1: resultTemp){
            result.add((result1).longValue());
        }
        return result;
    }

    @Transactional
    public List<Long> getRi(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit, GBusinessUnit buObject, String workOrder, String receiverNumber) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT r.risn  \n");
        sb.append("FROM ri_record r LEFT JOIN ri_transact rsm  \n");
        sb.append("ON r.receiver_num = rsm.receiver_num  \n");
        sb.append("AND r.business_unit = rsm.business_unit  \n");
        sb.append("WHERE r.business_unit = :businessUnit  \n");

        sb.append("AND r.part_number = :pn  \n");
        if(StringUtils.isNotEmpty(receiverNumber)) {
            sb.append("AND r.receiver_num = :receiverNumber ");
        } else if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append("AND rsm.beginning_sn = :sn  \n");
        } else {
            if (buObject != null && StringUtils.isNotEmpty(buObject.getReceiverAsLotCode()) && buObject.getReceiverAsLotCode().equals("T") && StringUtils.isNotEmpty(lotCode)) {
                sb.append("AND r.receiver_num like :lotCode ");
            } else if (StringUtils.isNotEmpty(lotCode)) {
                sb.append("AND rsm.lot_code = :lotCode  \n");
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                sb.append("AND rsm.heat_code = :heatCode  \n");
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                sb.append("AND rsm.date_code = :dateCode  \n");
            }
            if (StringUtils.isNotEmpty(workOrder)) {
                sb.append("AND r.work_order = :workOrder  \n");
            }
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);

        query.setParameter("pn", pn);
        if(StringUtils.isNotEmpty(receiverNumber)) {
            query.setParameter("receiverNumber", receiverNumber);
        } else if ( StringUtils.isNotEmpty( sn ) ) {
          query.setParameter("sn", sn);
        } else {
            if (buObject != null && StringUtils.isNotEmpty(buObject.getReceiverAsLotCode()) && buObject.getReceiverAsLotCode().equals("T") && StringUtils.isNotEmpty(lotCode)) {
                query.setParameter("lotCode", lotCode + "%");
            } else if (StringUtils.isNotEmpty(lotCode)) {
                query.setParameter("lotCode", lotCode);
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                query.setParameter("heatCode", heatCode);
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                query.setParameter("dateCode", dateCode);
            }
            if (StringUtils.isNotEmpty(workOrder)) {
                query.setParameter("workOrder", workOrder);
            }
        }

        List<BigDecimal> resultTemp =  (query.getResultList());
        List<Long> result = new ArrayList<>();
        for(BigDecimal result1: resultTemp){
            result.add((result1).longValue());
        }

        return result;
    }

    @Transactional
    public List<RiRecMinimalInfoObj> getRiBasicInfoList(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit){
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT r.risn, r.business_unit, r.receiver_num, r.insp_status  \n");
        sb.append("FROM ri_record r, ri_transact rsm  \n");
        sb.append("WHERE r.business_unit = :businessUnit  \n");
        sb.append("AND r.business_unit = rsm.business_unit  \n");
        sb.append("AND r.receiver_num = rsm.receiver_num  \n");

        sb.append("AND r.part_number = :pn  \n");
        if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append("AND rsm.beginning_sn = :sn  \n");
        } else {
            if (StringUtils.isNotEmpty(lotCode)) {
                sb.append("AND rsm.lot_code = :lotCode  \n");
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                sb.append("AND rsm.heat_code = :heatCode  \n");
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                sb.append("AND rsm.date_code = :dateCode  \n");
            }
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);

        query.setParameter("pn", pn);
        if ( StringUtils.isNotEmpty( sn ) ) {
          query.setParameter("sn", sn);
        } else {
            if (StringUtils.isNotEmpty(lotCode)) {
                query.setParameter("lotCode", lotCode);
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                query.setParameter("heatCode", heatCode);
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                query.setParameter("dateCode", dateCode);
            }
        }

        List<Object[]> resultTemp =  query.list();
        List<RiRecMinimalInfoObj> riInfoList = new ArrayList<>();
        for(Object[] result1: resultTemp){
            riInfoList.add(new RiRecMinimalInfoObj(result1));
        }
        return riInfoList;
    }

    @Transactional
    public List<Long> getTiAllowingOpCodeMethodSOnly(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit, String workOrder) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT SN.SNSN  \n");
        sb.append("FROM SN_TRANS_HIST SN  \n");
        sb.append("JOIN G_OPERATION OP \n");
        sb.append("ON SN.OPERATION = OP.OPERATION_CODE \n");
        sb.append("AND SN.OPCODE_REVISION = OP.REVISION\n");
        sb.append("AND SN.BUSINESS_UNIT = OP.BUSINESS_UNIT \n");
        sb.append("WHERE SN.business_unit = :businessUnit  \n");

        sb.append("AND SN.part_number = :pn  \n");
        sb.append(" AND OP.LAUNCH_EXTERNAL_TYPE = :operationMethod \n");
        if ( StringUtils.isNotEmpty( sn ) ) {
            sb.append("AND SN.serialnum = :sn  \n");
        } else {
            if (StringUtils.isNotEmpty(lotCode)) {
                sb.append("AND SN.lot_code = :lotCode  \n");
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                sb.append("AND SN.heat_code = :heatCode  \n");
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                sb.append("AND SN.date_code = :dateCode  \n");
            }
            if (StringUtils.isNotEmpty(workOrder)) {
                sb.append("AND SN.work_order = :workOrder  \n");
            }
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);

        query.setParameter("pn", pn);
        if ( StringUtils.isNotEmpty( sn ) ) {
            query.setParameter("sn", sn);
        } else {
            if (StringUtils.isNotEmpty(lotCode)) {
                query.setParameter("lotCode", lotCode);
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                query.setParameter("heatCode", heatCode);
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                query.setParameter("dateCode", dateCode);
            }
            if (StringUtils.isNotEmpty(workOrder)) {
                query.setParameter("workOrder", workOrder);
            }
        }
        query.setParameter("operationMethod", "S");

        List<BigDecimal> resultTemp =  (query.getResultList());
        List<Long> result = new ArrayList<>();
        for(BigDecimal result1: resultTemp){
            result.add((result1).longValue());
        }

        return result;
    }

    @Transactional
    public List<Long> getTi(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit, String workOrder) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT t.snsn  \n");
        sb.append("FROM sn_trans_hist t  \n");
        sb.append("WHERE t.business_unit = :businessUnit  \n");

        sb.append("AND t.part_number = :pn  \n");
        if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append("AND t.serialnum = :sn  \n");
        } else {
            if (StringUtils.isNotEmpty(lotCode)) {
                sb.append("AND t.lot_code = :lotCode  \n");
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                sb.append("AND t.heat_code = :heatCode  \n");
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                sb.append("AND t.date_code = :dateCode  \n");
            }
            if (StringUtils.isNotEmpty(workOrder)) {
                sb.append("AND t.work_order = :workOrder  \n");
            }
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);

        query.setParameter("pn", pn);
        if ( StringUtils.isNotEmpty( sn ) ) {
          query.setParameter("sn", sn);
        } else {
            if (StringUtils.isNotEmpty(lotCode)) {
                query.setParameter("lotCode", lotCode);
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                query.setParameter("heatCode", heatCode);
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                query.setParameter("dateCode", dateCode);
            }
            if (StringUtils.isNotEmpty(workOrder)) {
                query.setParameter("workOrder", workOrder);
            }
        }

        List<BigDecimal> resultTemp =  (query.getResultList());
        List<Long> result = new ArrayList<>();
        for(BigDecimal result1: resultTemp){
            result.add((result1).longValue());
        }

        return result;
    }

    @Transactional
    public List<SnBomUpper> getBomUpperLevelList(String partNumber,String workOrder, String businessUnit) {

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(partNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", partNumber));
        }
        if(!isNullorEmpty(workOrder)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        }
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ulPartRev"));
        
        List<SnBomUpper> snBomUpper = queryList(SnBomUpper.class, conditions, orderConditions);
        return snBomUpper;
    }

    @Transactional
    public List<SnBomUpper> getBomUpperLevelList(String partNumber,String workOrder, String partRev, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(partNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", partNumber));
        }
        if(!isNullorEmpty(workOrder)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        }
        if(!isNullorEmpty(partRev)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ulPartRev", partRev));
        }
        
        List<SnBomUpper> snBomUpper = queryList(SnBomUpper.class, conditions);
        return snBomUpper;
    }

    @Transactional
    public SnBomUpper getsnBomUpperLevel(String partNumber,String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnBomUpper> criteria = builder.createQuery(SnBomUpper.class);
        Root<SnBomUpper> root = criteria.from(SnBomUpper.class);

        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<SnBomUpper> subRoot = subquery.from(SnBomUpper.class);

        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        subPredicates.add(builder.equal(subRoot.get("ulPartNumber"), partNumber));
        subPredicates.add(builder.equal(subRoot.get("workOrder"), workOrder));
        subPredicates.add(builder.equal(subRoot.get("RStatus"), "A"));
        subquery.select(builder.max(subRoot.get("bomRevision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("ulPartNumber"), partNumber));
        predicates.add(builder.equal(root.get("workOrder"), workOrder));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        predicates.add(builder.equal(root.get("bomRevision"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SnBomUpper snBomUpper = session.createQuery(criteria).uniqueResult();
 
        return snBomUpper;
    }

    @Transactional
    public SnBomUpper getsnBomUpperLevel(String partNumber,String workOrder, String ulPartRev, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnBomUpper> criteria = builder.createQuery(SnBomUpper.class);
        Root<SnBomUpper> root = criteria.from(SnBomUpper.class);

        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<SnBomUpper> subRoot = subquery.from(SnBomUpper.class);

        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
        subPredicates.add(builder.equal(subRoot.get("ulPartNumber"), partNumber));
        subPredicates.add(builder.equal(subRoot.get("workOrder"), workOrder));
        subPredicates.add(builder.equal(subRoot.get("ulPartRev"), ulPartRev));
        subPredicates.add(builder.equal(subRoot.get("RStatus"), "A"));
        subquery.select(builder.max(subRoot.get("bomRevision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("ulPartNumber"), partNumber));
        predicates.add(builder.equal(root.get("workOrder"), workOrder));
        predicates.add(builder.equal(root.get("ulPartRev"), ulPartRev));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        predicates.add(builder.equal(root.get("bomRevision"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SnBomUpper snBomUpper = session.createQuery(criteria).uniqueResult();
 
        return snBomUpper;
    }

    @Transactional
    public SnBomUpper getSnBomUpperLatestModified(String partNumber, String workOrder, String ulPartRev, List<String> businessUnits) {
        StringBuilder sql = new StringBuilder(1000);
        sql.append(" SELECT up.ULSN, up.UL_PART_NUMBER, up.DATE_MODIFIED, \n " +
                " up.WHO_MODIFIED, up.R_STATUS, up.BOM_REVISION, \n " +
                " up.BUSINESS_UNIT, up.ATTACHMENT_GRP, up.UL_BOM_MTSN, \n " +
                " up.UL_PART_REV, up.WORK_ORDER, up.UL_REV, \n " +
                " up.BOM_CONFIG_ID, up.LINE_REPLACEABLE_UNIT, up.CUSTOMER_REPORTABLE, \n " +
                " up.UL_PART_PLANNER, up.SN_BOM_UPPER_PK, up.HOST_ORGANIZATION, \n " +
                " up.ALTERNATE,  up.HOST_MRP_TYPE, up.HOST_LAST_IMPORT_DATE \n " +
                " FROM SN_BOM_UPPER up \n " +
                " WHERE 1 = 1 \n " +
                " AND up.BOM_REVISION = (SELECT MAX(BOM_REVISION) FROM SN_BOM_UPPER up2 WHERE up2.ULSN = up.ULSN AND up2.BUSINESS_UNIT = up.BUSINESS_UNIT)" +
                " AND up.BUSINESS_UNIT IN :businessUnits \n" +
                " AND up.R_STATUS = 'A' \n ");
        if (!isNullorEmpty(partNumber)) {
            sql.append(" AND up.UL_PART_NUMBER = :partNumber \n");
        }
        if (!isNullorEmpty(ulPartRev)) {
            sql.append(" AND up.UL_PART_REV = :ulPartRev \n");
        }
        if (!isNullorEmpty(workOrder)) {
            sql.append(" AND up.WORK_ORDER = :workOrder \n");
        }
        sql.append(" ORDER BY up.BOM_REVISION DESC, up.DATE_MODIFIED DESC \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnits", businessUnits);
        if (!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        if (!isNullorEmpty(ulPartRev)) {
            query.setParameter("ulPartRev", ulPartRev);
        }
        if (!isNullorEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }

        List<Object[]> resultList = query.list();
        if (resultList.isEmpty()) {
            return null;
        }

        SnBomUpper snBomUpper = populateSnBomUpperFromQueryResponseObject(resultList.get(0));
        return snBomUpper;
    }

    private SnBomUpper populateSnBomUpperFromQueryResponseObject(Object[] queryResult) {
        SnBomUpper snBomUpper = new SnBomUpper();
        int index = 0;
        snBomUpper.setUlsn(queryResult[index] != null ? ((BigDecimal) queryResult[index]).longValue() : 0L);
        index++;
        snBomUpper.setUlPartNumber((String) queryResult[index++]);
        snBomUpper.setDateModified(queryResult[index] != null ? (Date) queryResult[index] : null);
        index++;
        snBomUpper.setWhoModified((String) queryResult[index++]);
        snBomUpper.setRStatus(String.valueOf(queryResult[index++]));
        snBomUpper.setBomRevision(queryResult[index] != null ? ((BigDecimal) queryResult[index]).longValue() : 1L);
        index++;
        snBomUpper.setBusinessUnit((String) queryResult[index++]);
        snBomUpper.setAttachmentGrp(queryResult[index] != null ? ((BigDecimal) queryResult[index]).longValue() : 0L);
        index++;
        snBomUpper.setUlBomMtsn(queryResult[index] != null ? ((BigDecimal) queryResult[index]).longValue() : 0L);
        index++;
        snBomUpper.setUlPartRev((String) queryResult[index++]);
        snBomUpper.setWorkOrder((String) queryResult[index++]);
        snBomUpper.setUlRev(queryResult[index] != null ? new BigDecimal(queryResult[index].toString()) : null);
        index++;
        snBomUpper.setBomConfigId((String) queryResult[index++]);
        snBomUpper.setLineReplaceableUnit((String) queryResult[index++]);
        snBomUpper.setCustomerReportable((String) queryResult[index++]);
        snBomUpper.setUlPartPlanner((String) queryResult[index++]);
        snBomUpper.setSnBomUpperPk(queryResult[index] != null ? ((BigDecimal) queryResult[index]).longValue() : 0L);
        index++;
        snBomUpper.setHostOrganization((String) queryResult[index++]);
        snBomUpper.setAlternate((String) queryResult[index++]);
        snBomUpper.setHostMrpType((String) queryResult[index++]);
        snBomUpper.setHostLastImportDate(queryResult[index] != null ? (Date) queryResult[index] : null);
        return snBomUpper;
    }

    @Transactional
    public List<SnBomLower> getsnBomLowerList(String businessUnit, Long llUlsn, BigDecimal ulRev) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "llUlsn", llUlsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", ulRev));
        return queryList(SnBomLower.class, conditions);
    }

    public List<SnBomLower> getsnBomLowerList(Session session, String businessUnit, Long llUlsn, BigDecimal ulRev) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "llUlsn", llUlsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", ulRev));
        return queryList(SnBomLower.class, conditions, session);
    }

    @Transactional
    public List<SnBomLower> getsnBomLower(String ulPartNumber, String llPartNumber, String workOrder, String businessUnit, String llComponentBomConfigId) {
        List<SnBomLower> result = new ArrayList<>();
        SnBomUpper snBomUpper = getsnBomUpperLevel(ulPartNumber, workOrder, businessUnit);
        if (!isNull(snBomUpper)) {
            List<QueryCondition> conditions = new ArrayList<>();
            if (!isNullorEmpty(llComponentBomConfigId)) {
                conditions.add(new QueryCondition(ConditionType.EQ, "llComponentBomConfigId", llComponentBomConfigId));
            }
            conditions.add(new QueryCondition(ConditionType.EQ, "llUlsn", snBomUpper.getUlsn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", snBomUpper.getUlRev()));
            conditions.add(new QueryCondition(ConditionType.EQ, "llPartNumber",llPartNumber));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit",businessUnit));
            result = queryList(SnBomLower.class, conditions);
        }

        return result;
    }

    public void insertSnUpperLevel(SnUpperLevel snUpperLevel) throws Exception  {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.saveOrUpdate(snUpperLevel);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    @Transactional
    public void updateSnUpperLevel(SnUpperLevel snUpperLevel) throws Exception  {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.update(snUpperLevel);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    @Transactional
    public void insertSnLowerLevel(SnLowerLevel snLowerLevel) throws Exception  {

        ZNextId zNext = getNext("SN_LOWER_LEVEL", snLowerLevel.getBusinessUnit(), "LLSN");
        snLowerLevel.setLlsn(zNext.getNextId());

        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.save(snLowerLevel);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    @Transactional
    public List<GFracasIdentifier> getGFracasIdentifierList(List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "fracasIdentifier"));
        return queryList(GFracasIdentifier.class, conditions, orderConditions);
    }

    @Transactional
    public List<GWarehouse> getGWarehouseList(List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "warehouse"));
        return queryList(GWarehouse.class, conditions, orderConditions);
    }

    public int getGItemMasterExtFields(StringBuilder sql) {
        int cnt = 0;
        sql.append("G_ITEM_MASTER_EXT.SHELF_LIFE_WARNING_DAYS, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.SHELF_LIFE_DAYS_WIP, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.TEMPERATURE_CONTROLLED_ITEM, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.ROOM_LIFE_MINUTES, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.ROOM_LIFE_WARNING_MINUTES, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.MINIMUM_WARMUP_MINUTES, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.REQUALIFICATION_LIMIT, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.CURE_TYPE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.PLANNING_APPROVAL_TYPE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.MANUFACTURING_PLAN_REQUIRED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.TRACE_BY_INVENTORY_ITEM_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.COOLER_LIFE_MINUTES, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.COOLER_LIFE_WARNING_MINUTES, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.TCM_OVER_CONSUMPTION_VLD, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.SEND_BUYER_MAT_OVER_CONS_NOTIF, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.REQUIRE_MANUFACTURE_DATE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.WARN_DAYS_PAST_MANUFACTURE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.SUPPRESS_MAT_ALLOC_TO_HOST, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.LIFE_LIMIT_DAYS, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.TREAT_INVENTORY_AS_SINGLE_ITEM, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.INTERVAL_CONTROLLED_ITEM, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.AVAILABLE_FOR_MTBF_REPORTING, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.MAT_HANDLING_LIFE_MINUTES, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.MAT_HANDLING_LIFE_WARN_MINUTES, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.AUTO_GEN_SN_WORK_ORDER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.WO_SN_SUFF_PATTERN, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.SHELF_LIFE_CALC_DATE_TYPE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.STORAGE_LIFE_DAYS, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.HANDLING_LIFE_MINUTES, \n");
        cnt++;
        sql.append("G_ITEM_MASTER_EXT.HANDLING_LIFE_WARNING_MINUTES \n");
        cnt++;
        return cnt;
    }

    public int getGItemMasterFields(StringBuilder sql) {
        int cnt = 0;
        sql.append("G_ITEM_MASTER.PART_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_DESC, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.COMM_REF_NUM, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_DESC2, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_STD_COST, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.CLASS_CODE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.INV_CODE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_BUYER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_PLANNER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.R_STATUS, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PROD_GROUP, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ROUTE_CODE_SN, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.SHELF_LIFE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PATTERN_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TARIFF_CODE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_GROUP, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PRIMARY_LOCATION, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.FACTORY_CODE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_REVISION, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.BUSINESS_UNIT, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TRACE_BY_SERIAL_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TRACE_BY_LOT_CODE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TRACE_BY_DATE_CODE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TRACE_BY_RECEIVER_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.WHO_MODIFIED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.DATE_MODIFIED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.UNIT_OF_MEASURE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.MODEL_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ITEM_MAKE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ITEM_BUY, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.INSP_REQUIRED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.RI_PLANNING_REQUIRED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.DESIGN_AUTHORITY, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.APPLIES_TO_FRACAS, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TRACE_BY_HEAT_CODE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TRACE_BY_TRACE_CODE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.AUTO_GEN_SERIAL_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.STARTING_SERIAL_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.LAST_SERIAL_NUMBER_USED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.SERIAL_NUMBER_UNIQUENESS, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_FAMILY, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_CRITICALITY_CODE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ITEM_CFE_GFE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PROPRIETARY, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.CLASS_K_DEFECT_LIMIT, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.COUNTRY_CODE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TRACE_BY_UID, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.DRAWING_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TRACE_BY_WORK_ORDER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.CONFIGURATION_REQUIRED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.EXCESSIVE_REWORK_LIMIT, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.EXCESSIVE_DELIDDING_LIMIT, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PRVNT_WO_CLOSE_OPEN_IP, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PRVNT_WO_CLOSE_OPEN_NC, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PRVNT_WO_CLOSE_MISSING_CONFIG, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PRVNT_WO_CLOSE_INCOMP_CONFIG, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PRVNT_WO_CLOSE_DEVICE_CONFIG, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PRVNT_WO_CLOSE_ROUTED_QTY, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ENDING_SERIAL_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TRACE_BY_SHELF_LIFE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.LIFE_CYCLE_DURATION, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.TIME_CONTROLLED_ITEM, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.SOFTWARE_REQUIRED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.HAZMAT_CONTROLLED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.MSDS_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.NATIONAL_STOCK_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_IS_ON_HOLD, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ITEM_TYPE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.SOFTWARE_TYPE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.HOST_MRP_TYPE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.HOST_ORGANIZATION, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.HOST_LAST_IMPORT_DATE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.LINE_REPLACEABLE_UNIT, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.MSL_LEVEL, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PRODUCT_SUBGROUP, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.RELEASED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.COTS_ITEM, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PROMPT_CUST_SN_INFO, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.MANAGE_BY_ASSET_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.CUSTOMER_REPORTABLE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.EXTERNALLY_MANAGED, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ALLOW_QTY_GREATER_THAN_ONE, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ROUTE_NUMBER, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ROUTING_SEQUENCE_ID, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.G_ITEM_MASTER_PK, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ALLOW_SN_SPECIAL_CHARS, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ALLOW_DUP_LL_FOR_A_QTY, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.ALLOW_DUP_LL_FOR_QTY, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.RECEIVING_OPPORTUNITY_COUNT, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.DFLT_LOCATION_ACCEPT, \n");
        cnt++;
        sql.append("G_ITEM_MASTER.PART_TYPE, ");
        cnt++;
        sql.append("G_ITEM_MASTER.REVISION");
        cnt++;
        return cnt;
    }

    public GetItemMasterQueryResponseObject getItemMasterComplete(Session session, String partNumber, List<String> buList) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT \n");
        int cnt = getGItemMasterFields(sql);
        logger.debug(cnt + " GItemMasterFields.");
        sql.append(", \n");
        int cnt2 = getGItemMasterExtFields(sql);
        logger.debug(cnt2 + " GItemMasterExtFields.");
        sql.append(" \n");

        sql.append("FROM G_ITEM_MASTER ");
        sql.append("LEFT JOIN G_ITEM_MASTER_EXT ON G_ITEM_MASTER_EXT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND G_ITEM_MASTER_EXT.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT \n");
        sql.append("WHERE (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList)) \n");
        sql.append("  AND G_ITEM_MASTER.PART_NUMBER = :partNumber ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("partNumber", partNumber);
        query.setParameterList("businessUnitList", buList);

        List<Object[]> resultList = query.list();

        if(resultList.isEmpty()) {
            return null;
        }
        GetItemMasterQueryResponseObject record = new GetItemMasterQueryResponseObject(resultList.get(0));

        return record;
    }


    @Transactional
    public List<GItemMaster> getItemMasterListFromAllCBUByPn(List<String> businessUnitList, String partNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        return queryList(GItemMaster.class, conditions);
    }

    public List<GItemMaster> getItemMasterList(Session session, List<String> businessUnitList, String partNumber, String RStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        if(!isNullorEmpty(RStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }
        
        return queryList(GItemMaster.class, conditions, session);
    }

    @Transactional
    public List<GItemMasterExt> getItemMasterExtList(String partNumber, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getItemMasterExtList(session, partNumber, businessUnitList);
    }

    @Transactional
    public List<GItemMasterExt> getItemMasterExtList(Session session, String partNumber, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, "gItemMasterExtId"));
        if(!isNullorEmpty(partNumber)) {
            if (partNumber.contains("%") || partNumber.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "partNumber", partNumber, "gItemMasterExtId"));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber, "gItemMasterExtId"));
            }
        }
        return queryList(GItemMasterExt.class, conditions, session);
    }

    @Transactional
    public List<GPnToOperation> getPnToOperationByPnList(String businessUnit, String partNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        return queryList(GPnToOperation.class, conditions);
    }

    @Transactional
    public GPnToOperation getPnToOperation(String businessUnit, String partNumber, String operationCode, String processCode) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        if(!isNullorEmpty(operationCode)){
            conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        }
        if(!isNullorEmpty(processCode)){
            conditions.add(new QueryCondition(ConditionType.EQ, "processCode", processCode));
        }
        return querySingle(GPnToOperation.class, conditions);
    }

    public void deleteGPnToOperationRecord(GPnToOperation gPnToOperation) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.delete(gPnToOperation);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }


    @Transactional
    public GItemMaster getGItemMaster(String partNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        GItemMaster gItemMaster = querySingle(GItemMaster.class, conditions);
        return gItemMaster;
    }

    @Transactional
    public SnBomUpper getUpperBomRecord(String businessUnit, long ulsn, String ulPartNumber, BigDecimal ulRev){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(500);
        sql.append("SELECT UL.UL_PART_NUMBER, GI.PART_DESC, UL.ULSN, UL.WORK_ORDER, UL.BUSINESS_UNIT, UL.UL_REV  ");
        sql.append("FROM SN_BOM_UPPER UL, G_ITEM_MASTER GI ");
        sql.append("WHERE UL.UL_PART_NUMBER = GI.PART_NUMBER ");
        sql.append("AND UL.BUSINESS_UNIT = GI.BUSINESS_UNIT ");
        sql.append("AND UL.UL_PART_NUMBER = :partNumber ");
        sql.append("AND UL.UL_REV = :ulRev ");
        sql.append("AND UL.R_STATUS = 'A' ");
        sql.append("AND UL.ULSN = :ulsn ");
        sql.append("AND (UL.WORK_ORDER = 'N/A' OR UL.WORK_ORDER IS NULL ) ");
        sql.append("AND  UL.BUSINESS_UNIT = :businessUnit ");


        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("partNumber", ulPartNumber);
        query.setParameter("ulRev", ulRev);
        query.setParameter("ulsn", ulsn);
        query.setParameter("businessUnit", businessUnit);
        Object[] queryResult = (Object[]) query.uniqueResult();
        SnBomUpper snBomUpper = null;
        if(!isNull(queryResult)){
            snBomUpper = new SnBomUpper(queryResult);
        }

        return snBomUpper;
    }

    @Transactional
    public List<SnBomLower> getLowerBomRecords(String businessUnit, long llUlsn, BigDecimal ulrev){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
        sql.append("SELECT LL.LL_PART_NUMBER, GI.PART_DESC, LL.WORK_ORDER, LL.BUSINESS_UNIT, LL.LL_PN_REV  ");
        sql.append("FROM SN_BOM_LOWER LL, G_ITEM_MASTER GI ");
        sql.append("WHERE LL.LL_PART_NUMBER = GI.PART_NUMBER ");
        sql.append("AND LL.BUSINESS_UNIT = GI.BUSINESS_UNIT ");
        sql.append("AND LL.LL_ULSN = :llUlsn ");
        sql.append("AND LL.UL_REV = :ulrev ");
//        sql.append("AND SN_BOM_UPPER.ULSN = :ulsn ");
//        sql.append("AND (LL.WORK_ORDER = 'N/A' OR LL.WORK_ORDER IS NULL ) ");
        sql.append("AND  LL.BUSINESS_UNIT = :businessUnit ");


        NativeQuery query = session.createNativeQuery(sql.toString());
//        query.setParameter("partNumber", partNumber);
        query.setParameter("llUlsn", llUlsn);
        query.setParameter("ulrev", ulrev);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResult = query.list();
        List<SnBomLower> snBomLowerList = new ArrayList<>();
        if(!queryResult.isEmpty()){
            for(Object[] element: queryResult){
               SnBomLower record = new SnBomLower(element);
               snBomLowerList.add(record);
            }
        }

        return snBomLowerList;
    }

    @Transactional
    public List<String> getPartFamilies(List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getPartFamilies(session, buList);
    }

    public List<String> getPartFamilies(Session session, List<String> buList) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT PART_FAMILY FROM G_ITEM_MASTER ");
        sql.append("WHERE BUSINESS_UNIT IN ( :buList ) ");
        sql.append("AND PART_FAMILY = PART_NUMBER ");
        sql.append("ORDER BY PART_FAMILY ASC ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", buList);

        List<String> result = query.list();

        if (result == null) {
            result = new ArrayList<>();
        }

        return result;
    }

    @Transactional
    public List<GItemMaster> findPartFamilies(String partNumber, List<String> buList, int limit) {
        Session session = sessionFactory.getCurrentSession();
        return findPartFamilies(session, partNumber, buList, limit);
    }

    public List<GItemMaster> findPartFamilies(Session session, String partNumber, List<String> buList, int limit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GItemMaster> criteria = builder.createQuery(GItemMaster.class);
        Root<GItemMaster> root = criteria.from(GItemMaster.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("partNumber"), root.get("partFamily")));
        if(StringUtils.isNotEmpty(partNumber)) {
            if(partNumber.contains("%") || partNumber.contains("_")) {
                predicates.add(builder.like(root.get("partNumber"), partNumber));
            } else {
                predicates.add(builder.equal(root.get("partNumber"), partNumber));
            }
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(
                builder.asc(root.get("partNumber")),
                builder.asc(root.get("partFamily"))
        );

        TypedQuery query = session.createQuery(criteria);
        if(limit > 0) {
            query.setMaxResults(limit);
        }
        List<GItemMaster> result = query.getResultList();

        return result;
    }

    @Transactional
    public List<SnBomUpper> getBOMUpperLevelQueryList(TcBOMUpperQueryRequestDTO req, List<String> businessUnitList, int limit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(200);
        sql.append(" SELECT up.UL_PART_NUMBER, item.PART_DESC, up.UL_PART_REV, item.EXTERNALLY_MANAGED, item.PART_CRITICALITY_CODE, up.WHO_MODIFIED, up.DATE_MODIFIED, up.BOM_REVISION, \n " +
                " up.HOST_ORGANIZATION, up.ALTERNATE, up.WORK_ORDER, up.BOM_CONFIG_ID, up.LINE_REPLACEABLE_UNIT, up.CUSTOMER_REPORTABLE, up.UL_PART_PLANNER, up.ULSN, up.BUSINESS_UNIT, up.R_STATUS, \n " +
                " up.UL_REV, \n " +
                " up.SN_BOM_UPPER_PK \n " +
                " FROM SN_BOM_UPPER up \n " +
                " LEFT JOIN G_ITEM_MASTER item ON item.PART_NUMBER = up.UL_PART_NUMBER and item.BUSINESS_UNIT = up.BUSINESS_UNIT \n " +
                " WHERE 1 = 1 \n " +
                " AND up.BOM_REVISION = (SELECT MAX(BOM_REVISION) FROM SN_BOM_UPPER up2 WHERE up2.ULSN = up.ULSN AND up2.BUSINESS_UNIT = up.BUSINESS_UNIT)" +
                " AND up.R_STATUS = :rStatus \n ");
        sql.append(" AND up.BUSINESS_UNIT in (:businessUnits) \n ");
        String llQuery = getBOMUpperLevelQueryListLL(req);
        if(!isNullorEmpty(llQuery)) {
           sql.append(" AND (up.ULSN IN ( SELECT lw.LL_ULSN FROM SN_BOM_LOWER lw \n " +
                   " LEFT JOIN G_ITEM_MASTER lwitem ON lwitem.PART_NUMBER = lw.LL_PART_NUMBER and lwitem.BUSINESS_UNIT = lw.BUSINESS_UNIT \n ");
           if(req.getCureStepOrder() != null) {
               sql.append(" LEFT JOIN SN_BOM_LOWER_EXT lwext ON lw.SN_BOM_LOWER_PK = lwext.SN_BOM_LOWER_PK \n ");
           }
           sql.append(" WHERE 1=1 AND lw.BUSINESS_UNIT = up.BUSINESS_UNIT AND lw.UL_REV = up.UL_REV  \n ");
           sql.append( llQuery );
           sql.append(" ) ) \n ");
        }
        String ulQuery = getBOMUpperLevelQueryListUL(req);
        if(!isNullorEmpty(ulQuery)) {
            sql.append( ulQuery );
        }
        NativeQuery query = session.createNativeQuery(sql.toString());

        if(!isNullorEmpty(ulQuery) && req.getUlDateRevised()!= null) {
            Date dateRevised = DateUtils.truncate(req.getUlDateRevised());
            query.setParameter( "ulDateRevisedFrom", dateRevised);
            query.setParameter( "ulDateRevisedTo", dateUtils.addDay(dateRevised, 1));
        }

        //query.setParameter("businessUnit", req.getBusinessUnit());
        if(req.getLlSoftwareType() != null && req.getLlSoftwareType().size() > 0){
            query.setParameterList("softwareType", req.getLlSoftwareType());
        }

        if(req.getLlItemType() != null && req.getLlItemType().size() > 0){
            query.setParameterList("itemType", req.getLlItemType());
        }
        query.setParameterList("businessUnits", businessUnitList);

        if(req.getActive() != null && req.getActive() == false){
            query.setParameter("rStatus", "I");
        }else{
            query.setParameter("rStatus", "A");
        }
        if (limit > 0) {
            query.setMaxResults(limit);
        }

        List<Object[]> queryResult = query.list();
        List<SnBomUpper> response = new ArrayList<>();
        for(Object[] temp : queryResult){
            SnBomUpper result = new SnBomUpper();
            result.setUlPartNumber((String) temp[0]);
            result.setPartDesc((String) temp[1]);
            result.setUlPartRev((String) temp[2]);
            result.setExternallyManaged((String) temp[3]);
            result.setPartCriticalityCode((String) temp[4]);
            result.setWhoModified((String) temp[5]);
            if(temp[6] != null){
                result.setDateModified((Date) temp[6]);
            }
            if(temp[7] != null){
                result.setBomRevision(((Number) temp[7]).longValue());
            }
            result.setHostOrganization((String) temp[8]);
            result.setAlternate((String) temp[9]);
            result.setWorkOrder((String) temp[10]);
            result.setBomConfigId((String) temp[11]);
            result.setLineReplaceableUnit((String) temp[12]);
            result.setCustomerReportable((String) temp[13]);
            result.setUlPartPlanner((String) temp[14]);
            result.setUlsn(((Number) temp[15]).longValue());
            result.setBusinessUnit((String) temp[16]);
            if(temp[17] != null) {
                result.setRStatus((String) temp[17]);
            }
            result.setUlRev(!isNull(temp[18]) ? new BigDecimal(temp[18].toString()) : null);
            result.setSnBomUpperPk(temp[19] != null ? ((BigDecimal) temp[19]).longValue() : 0L);
            response.add(result);
        }
        return response;
    }

    @Transactional
    public String getBOMUpperLevelQueryListUL(TcBOMUpperQueryRequestDTO req){
        StringBuilder sql = new StringBuilder(200);
        if(!isNullorEmpty(req.getUlPartNumber())) {
            if(req.getUlPartNumber().contains("%") || req.getUlPartNumber().contains("_")) {
               sql.append(" and up.UL_PART_NUMBER Like '" + req.getUlPartNumber() + "' \n");
            } else {
               sql.append(" and up.UL_PART_NUMBER = '" + req.getUlPartNumber() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getUlPartRevision())) {
            if(req.getUlPartRevision().contains("%") || req.getUlPartRevision().contains("_")) {
               sql.append(" and up.UL_PART_REV Like '" + req.getUlPartRevision() + "' \n");
            } else {
               sql.append(" and up.UL_PART_REV = '" + req.getUlPartRevision() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getUlRevisedBy())) {
            if(req.getUlRevisedBy().contains("%") || req.getUlRevisedBy().contains("_")) {
               sql.append(" and up.WHO_MODIFIED Like '" + req.getUlRevisedBy() + "' \n");
            } else {
               sql.append(" and up.WHO_MODIFIED = '" + req.getUlRevisedBy() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getUlAlternate())) {
            if(req.getUlAlternate().contains("%") || req.getUlAlternate().contains("_")) {
               sql.append(" and up.ALTERNATE Like '" + req.getUlAlternate() + "' \n");
            } else {
               sql.append(" and up.ALTERNATE = '" + req.getUlAlternate() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getUlHostOrg())) {
            if(req.getUlHostOrg().contains("%") || req.getUlHostOrg().contains("_")) {
               sql.append(" and up.HOST_ORGANIZATION Like '" + req.getUlHostOrg() + "' \n");
            } else {
               sql.append(" and up.HOST_ORGANIZATION = '" + req.getUlHostOrg() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getUlWorkOrder())) {
            if(req.getUlWorkOrder().contains("%") || req.getUlWorkOrder().contains("_")) {
               sql.append(" and up.WORK_ORDER Like '" + req.getUlWorkOrder() + "' \n");
            } else {
               sql.append(" and up.WORK_ORDER = '" + req.getUlWorkOrder() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getUlPartCriticalityCode())) {
            if(req.getUlPartCriticalityCode().contains("%") || req.getUlPartCriticalityCode().contains("_")) {
               sql.append(" and item.PART_CRITICALITY_CODE Like '" + req.getUlPartCriticalityCode() + "' \n");
            } else {
               sql.append(" and item.PART_CRITICALITY_CODE = '" + req.getUlPartCriticalityCode() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getUlPlanner())) {
            if(req.getUlPlanner().contains("%") || req.getUlPlanner().contains("_")) {
               sql.append(" and up.UL_PART_PLANNER Like '" + req.getUlPlanner() + "' \n");
            } else {
               sql.append(" and up.UL_PART_PLANNER = '" + req.getUlPlanner() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getUlExternallyManaged())) {
            if(req.getUlExternallyManaged().contains("%") || req.getUlExternallyManaged().contains("_")) {
               sql.append(" and item.EXTERNALLY_MANAGED Like '" + req.getUlExternallyManaged() + "' \n");
            } else {
               sql.append(" and item.EXTERNALLY_MANAGED = '" + req.getUlExternallyManaged() + "' \n");
            }
        }
        if(req.getUlBomRevision() != null && req.getUlBomRevision() != 0) {
            sql.append(" and up.BOM_REVISION = '" + req.getUlBomRevision() + "' \n");
        }
        if(!isNullorEmpty(req.getUlBomConfigId())) {
            sql.append(" and up.BOM_CONFIG_ID = '" + req.getUlBomConfigId() + "' \n");
        }
        if(req.getUlDateRevised()!= null) {
            sql.append(" and up.DATE_MODIFIED  >= :ulDateRevisedFrom \n");
            sql.append(" and up.DATE_MODIFIED  < :ulDateRevisedTo \n");
        }
        return sql.toString();
    }

    @Transactional
    public String getBOMUpperLevelQueryListLL(TcBOMUpperQueryRequestDTO req){
        StringBuilder sql = new StringBuilder(200);
        if(!isNullorEmpty(req.getLlPartNumber())) {
            if(req.getLlPartNumber().contains("%") || req.getLlPartNumber().contains("_")) {
               sql.append(" and lw.LL_PART_NUMBER Like '" + req.getLlPartNumber() + "' \n");
            } else {
               sql.append(" and lw.LL_PART_NUMBER = '" + req.getLlPartNumber() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlPartCriticalityCode())) {
            if(req.getLlPartNumber().contains("%") || req.getLlPartNumber().contains("_")) {
               sql.append(" and lwitem.PART_CRITICALITY_CODE Like '" + req.getLlPartCriticalityCode() + "' \n");
            } else {
               sql.append(" and lwitem.PART_CRITICALITY_CODE = '" + req.getLlPartCriticalityCode() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlplanner())) {
            if(req.getLlplanner().contains("%") || req.getLlplanner().contains("_")) {
               sql.append(" and lw.LL_PART_PLANNER Like '" + req.getLlplanner() + "' \n");
            } else {
               sql.append(" and lw.LL_PART_PLANNER = '" + req.getLlplanner() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlTraceBySerialNumber())) {
            if(req.getLlTraceBySerialNumber().contains("%") || req.getLlTraceBySerialNumber().contains("_")) {
               sql.append(" and lw.TRACE_BY_SERIAL_NUMBER Like '" + req.getLlTraceBySerialNumber() + "' \n");
            } else {
               sql.append(" and lw.TRACE_BY_SERIAL_NUMBER = '" + req.getLlTraceBySerialNumber() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlTraceByHeatCode())) {
            if(req.getLlTraceByHeatCode().contains("%") || req.getLlTraceByHeatCode().contains("_")) {
               sql.append(" and lw.TRACE_BY_HEAT_CODE Like '" + req.getLlTraceByHeatCode() + "' \n");
            } else {
               sql.append(" and lw.TRACE_BY_HEAT_CODE = '" + req.getLlTraceByHeatCode() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlTraceByDateCode())) {
            if(req.getLlTraceByDateCode().contains("%") || req.getLlTraceByDateCode().contains("_")) {
               sql.append(" and lw.TRACE_BY_DATE_CODE Like '" + req.getLlTraceByDateCode() + "' \n");
            } else {
               sql.append(" and lw.TRACE_BY_DATE_CODE = '" + req.getLlTraceByDateCode() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlTraceByLotCode())) {
            if(req.getLlTraceByLotCode().contains("%") || req.getLlTraceByLotCode().contains("_")) {
               sql.append(" and lw.TRACE_BY_LOT_CODE Like '" + req.getLlTraceByLotCode() + "' \n");
            } else {
               sql.append(" and lw.TRACE_BY_LOT_CODE = '" + req.getLlTraceByLotCode() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlTraceByTraceCode())) {
            if(req.getLlTraceByTraceCode().contains("%") || req.getLlTraceByTraceCode().contains("_")) {
               sql.append(" and lw.TRACE_BY_TRACE_CODE Like '" + req.getLlTraceByTraceCode() + "' \n");
            } else {
               sql.append(" and lw.TRACE_BY_TRACE_CODE = '" + req.getLlTraceByTraceCode() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlTraceByReceiverNumber())) {
            if(req.getLlTraceByReceiverNumber().contains("%") || req.getLlTraceByReceiverNumber().contains("_")) {
               sql.append(" and lw.TRACE_BY_RECEIVER_NUMBER Like '" + req.getLlTraceByReceiverNumber() + "' \n");
            } else {
               sql.append(" and lw.TRACE_BY_RECEIVER_NUMBER = '" + req.getLlTraceByReceiverNumber() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlTraceByWorkOrder())) {
            if(req.getLlTraceByWorkOrder().contains("%") || req.getLlTraceByWorkOrder().contains("_")) {
               sql.append(" and lw.TRACE_BY_WORK_ORDER Like '" + req.getLlTraceByWorkOrder() + "' \n");
            } else {
               sql.append(" and lw.TRACE_BY_WORK_ORDER = '" + req.getLlTraceByWorkOrder() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlTraceByUid())) {
            if(req.getLlTraceByUid().contains("%") || req.getLlTraceByUid().contains("_")) {
               sql.append(" and lw.TRACE_BY_UID Like '" + req.getLlTraceByUid() + "' \n");
            } else {
               sql.append(" and lw.TRACE_BY_UID = '" + req.getLlTraceByUid() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlPhantomNextAssembly())) {
            if(req.getLlPhantomNextAssembly().contains("%") || req.getLlPhantomNextAssembly().contains("_")) {
               sql.append(" and lw.PHANTOM_NEXT_ASSEMBLY Like '" + req.getLlPhantomNextAssembly() + "' \n");
            } else {
               sql.append(" and lw.PHANTOM_NEXT_ASSEMBLY = '" + req.getLlPhantomNextAssembly() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlEcpNumber())) {
            if(req.getLlEcpNumber().contains("%") || req.getLlEcpNumber().contains("_")) {
               sql.append(" and lw.ECP_NUMBER Like '" + req.getLlEcpNumber() + "' \n");
            } else {
               sql.append(" and lw.ECP_NUMBER = '" + req.getLlEcpNumber() + "' \n");
            }
        }
        if(!isNullorEmpty(req.getLlExternallyManaged())) {
            if(req.getLlExternallyManaged().contains("%") || req.getLlExternallyManaged().contains("_")) {
               sql.append(" and lwitem.EXTERNALLY_MANAGED Like '" + req.getLlExternallyManaged() + "' \n");
            } else {
               sql.append(" and lwitem.EXTERNALLY_MANAGED = '" + req.getLlExternallyManaged() + "' \n");
            }
        }
        if(req.getLlSoftwareType().size() > 0){
            sql.append(" and lw.SOFTWARE_TYPE IN (:softwareType) \n");
        }
        if(req.getLlItemType().size() > 0){
            sql.append(" and lw.ITEM_TYPE IN (:itemType) \n");
        }
        if(req.getStepOrder() != null) {
            sql.append(" and lw.STEP_ORDER = '" + req.getStepOrder() + "' \n");
        }
        if(req.getCureStepOrder() != null) {
            sql.append(" and lwext.CURE_STEP_ORDER = '" + req.getCureStepOrder() + "' \n");
        }

        return sql.toString();
    }

    @Transactional
    public SnBomUpper getBomUpper(long ulsn, BigDecimal rev, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulsn", ulsn));
        if(rev != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", rev));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        SnBomUpper upper = querySingle(SnBomUpper.class, conditions);
        return upper;
    }

    @Transactional
    public SnBomUpper getBomUpper(TcBOMRequestDTO request) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulsn", request.getUlsn()));
        
        if(request.getRev() != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", request.getRev()));
        } 
        
        if(request.getBomConfigId() != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "bomConfigId", request.getBomConfigId()));
        }

        if(request.getBomRevision()!= null){
            conditions.add(new QueryCondition(ConditionType.EQ, "bomRevision", request.getBomRevision()));
        } 
        
        if(request.getUlPartNumber()!= null){
            conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", request.getUlPartNumber()));
        }

        if(request.getUlPartRev()!= null){
            conditions.add(new QueryCondition(ConditionType.EQ, "ulPartRev", request.getUlPartRev()));
        } 
        
        if(request.getWorkOrder()!= null){
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", request.getWorkOrder()));
        }

        if(request.getrStatus() == null){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", request.getrStatus()));
        }
        
        SnBomUpper upper = querySingle(SnBomUpper.class, conditions);
        return upper;
    }

    @Transactional
    public SnBomUpper getBomUpper(TcBOMRequestDTO request, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulsn", request.getUlsn()));

        if(request.getRev() != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", request.getRev()));
        }

        if(request.getBomConfigId() != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "bomConfigId", request.getBomConfigId()));
        }

        if(request.getBomRevision()!= null){
            conditions.add(new QueryCondition(ConditionType.EQ, "bomRevision", request.getBomRevision()));
        }

        if(request.getUlPartNumber()!= null){
            conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", request.getUlPartNumber()));
        }

        if(request.getUlPartRev()!= null){
            conditions.add(new QueryCondition(ConditionType.EQ, "ulPartRev", request.getUlPartRev()));
        }

        if(request.getWorkOrder()!= null){
            conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", request.getWorkOrder()));
        }

        if(request.getrStatus() == null){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", request.getrStatus()));
        }

        List<SnBomUpper> upperList = queryList(SnBomUpper.class, conditions);

        SnBomUpper upper = null;

        //Unknown if Traceable Bom lets you make duplicate MBU/LBU Data
        if (!isNull(upperList) && !upperList.isEmpty()) {
            upper = upperList.get(0);
            for(SnBomUpper up : upperList) {
                if(request.getBusinessUnit().equals(up.getBusinessUnit())) {
                    upper = up;
                    break;
                }
            }
        }
        return upper;
    }

    @Transactional
    public List<SnBomLower> getBomLower(long ulsn, BigDecimal rev, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "llUlsn", ulsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", rev));
        List<SnBomLower> lower = queryList(SnBomLower.class, conditions);
        return lower;
    }

    public long updateTraceableBom(SnBomUpper snUpperLevel, List<SnBomLower> snLowerLevel, SnBomUpper snUpperLevelOld) throws Exception  {
        Transaction tx = null;
        long ulsnReturn = 0;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            if(snUpperLevel != null && snUpperLevel.getUlsn() == 0){
                ZNextId zNextIdSnUpperLevel = getNext("SN_BOM_UPPER", snUpperLevel.getBusinessUnit(), "ULSN");
                snUpperLevel.setUlsn(zNextIdSnUpperLevel.getNextId());
                ulsnReturn = zNextIdSnUpperLevel.getNextId();
            }

            if(snUpperLevelOld != null){
                //moved to service so toggle is possible
                //snUpperLevelOld.setRStatus("I");
                session.update(snUpperLevelOld);
                session.flush();
            }
            if(snUpperLevel != null){
                ulsnReturn = snUpperLevel.getUlsn();
                session.save(snUpperLevel);
                session.flush();
                if(snLowerLevel != null){
                    for(SnBomLower temp : snLowerLevel){
                        temp.setLlUlsn(snUpperLevel.getUlsn());
                        ZNextId zNextIdSnLowerLevel = getNext("SN_BOM_LOWER", temp.getBusinessUnit(), "LLSN");
                        temp.setLlsn(zNextIdSnLowerLevel.getNextId());
                        session.save(temp);
                        session.flush();
                    }
                }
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
        return ulsnReturn;
    }

    @Transactional
    public List<SnBomUpper> getsnBomUpperLevelHist(Long ulsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulsn", ulsn));
        List<SnBomUpper> snBomUpper = queryList(SnBomUpper.class, conditions);
        return snBomUpper;
    }

    public List<SnBomUpper> getBomUpperLevelListSpecific(Session session, String partNumber, String partRev, String workOrder, String businessUnit,
                                                         String substPartNumber, String substPartRev) {
        List<QueryCondition>  conditions = new ArrayList<>();
        List<GroupQueryCondition> groupConditionsList = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(!isNullorEmpty(partNumber)) {
            if(substPartNumber.equals(partNumber)) {
                GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulPartNumber",substPartNumber ));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulPartNumber",""));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "ulPartNumber",null ));
                groupConditionsList.add(groupQueryCondition);
            } else {
                if(partNumber.contains("%") || partNumber.contains("_")) {
                    conditions.add(new QueryCondition(ConditionType.LIKE, "ulPartNumber", partNumber));
                } else {
                    conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", partNumber));
                }
            }
        }
        if(!isNullorEmpty(workOrder)) {
            if(workOrder.contains("%") || workOrder.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "workOrder", workOrder));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
            }
        }
        if(!isNullorEmpty(partRev)) {
            if(substPartRev.equals(partRev)) {
                GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulPartRev",substPartRev ));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulPartRev",""));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "ulPartRev",null ));
                groupConditionsList.add(groupQueryCondition);
            } else {
                if(partRev.contains("%") || partRev.contains("_")) {
                    conditions.add(new QueryCondition(ConditionType.LIKE, "ulPartRev", partRev));
                } else {
                    conditions.add(new QueryCondition(ConditionType.EQ, "ulPartRev", partRev));
                }
            }
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ulPartRev"));
        
        List<SnBomUpper> snBomUpper =  queryList(SnBomUpper.class, conditions, session, orderConditions, groupConditionsList);
        return snBomUpper;
    }

    @Transactional(isolation = Isolation.READ_UNCOMMITTED)
    public SnBomUpper getsnBomUpper(String ulPartNumber,  String ulPartRev, String workOrder, String bomConfigId, String businessUnit) {
        List<QueryCondition>  conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", ulPartNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartRev", ulPartRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        if(bomConfigId == null){
            conditions.add(new QueryCondition(ConditionType.NULL, "bomConfigId", null));
        }
        else{
            conditions.add(new QueryCondition(ConditionType.EQ, "bomConfigId", bomConfigId));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "ulsn"));

        List<SnBomUpper> snBomUpperList = queryList(SnBomUpper.class, conditions, orderConditions);
        SnBomUpper snBomUpper = null;
        if (isNull(snBomUpperList) || snBomUpperList.isEmpty()) {
            snBomUpper = new SnBomUpper();
            snBomUpper.setBusinessUnit(businessUnit);
            //defaults for new record
            snBomUpper.setRStatus("A");
        } else {
            snBomUpper = snBomUpperList.get(0);
        }
        return snBomUpper;
    }

    @Transactional(isolation = Isolation.READ_UNCOMMITTED)
    public SnBomLower getsnBomLower(long llUlsn, BigDecimal ulRev, String llPartNumber, BigDecimal llOrder, String businessUnit, String llRefDesignator, Long hostItemId, String llComponentBomConfigId) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "llUlsn", llUlsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", ulRev));

        if (!isNullorEmpty(llComponentBomConfigId)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "llComponentBomConfigId", llComponentBomConfigId));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "llPartNumber", llPartNumber));
            conditions.add(new QueryCondition(ConditionType.EQ, "llOrder", llOrder));

            if (llRefDesignator == null) {
                conditions.add(new QueryCondition(ConditionType.NULL, "llRefDesignator", null));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "llRefDesignator", llRefDesignator));
            }
            if (hostItemId != null) {
                conditions.add(new QueryCondition(ConditionType.EQ, "hostItemid", hostItemId));
            }
        }

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));



        SnBomLower snBomLower = null;
        List<SnBomLower> snBomLowerList = queryList(SnBomLower.class, conditions);
        snBomLower = snBomLowerList.size() > 0 ? snBomLowerList.get(0) : null;

        if (isNull(snBomLower)) {
            snBomLower = new SnBomLower();
            snBomLower.setBusinessUnit(businessUnit);
        }

        return snBomLower;
    }

    @Transactional
    public Popup75InfoObjDTO getPartNumberInfo(String partNum, List<String> businessUnits, Popup75InfoObjDTO response) {
        StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT IM.PART_NUMBER,\n" +
                        "  IM.PART_DESC,\n" +
                        "  IM.PART_CRITICALITY_CODE,\n" +
                        "  PC.PART_CRITICALITY_DESC\n" +
                        " FROM G_ITEM_MASTER IM\n" +
                        " LEFT JOIN G_PART_CRITICALITY PC\n" +
                        " ON IM.PART_CRITICALITY_CODE = PC.PART_CRITICALITY_CODE\n" +
                        " AND IM.BUSINESS_UNIT        = PC.BUSINESS_UNIT\n" +
                        " WHERE IM.PART_NUMBER        = :partNum \n" +
                        " AND IM.R_STATUS        = 'A' \n" +
                        " AND IM.BUSINESS_UNIT          IN ( :businessUnits ) ");

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Add parameters in:
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("partNum", partNum);

        //Execute query and get response:
        Object[] queryResponseList = (Object[])query.uniqueResult();
        if(!isNull(queryResponseList)){
            response.setAssemblyPartNum((String)queryResponseList[0]);
            response.setAssemblyPartDesc((String)queryResponseList[1]);
            response.setPartCriticalityCode((String)queryResponseList[2]);
            response.setPartCriticalityDesc((String)queryResponseList[3]);
        }
        return response;
    }

    @Transactional
    public List<RiRecord> getRiRecordsForTraceeableConfigurationReport(String receiverNumber, String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit){
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT r.RISN, r.RECEIVER_NUM, r.PART_NUMBER  \n");
        sb.append("FROM ri_record r, ri_transact rsm  \n");
        sb.append("WHERE r.business_unit = :businessUnit  \n");
        sb.append("AND r.business_unit = rsm.business_unit  \n");
        sb.append("AND r.receiver_num = rsm.receiver_num  \n");

        sb.append("AND r.part_number = :pn  \n");
        if(!isNullorEmpty(receiverNumber)) {
            sb.append(" AND r.receiver_num = :receiverNum ");
        } else {
            if (StringUtils.isNotEmpty(sn)) {
                sb.append("AND rsm.beginning_sn = :sn  \n");
            }
            if (StringUtils.isNotEmpty(lotCode)) {
                sb.append("AND rsm.lot_code = :lotCode  \n");
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                sb.append("AND rsm.heat_code = :heatCode  \n");
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                sb.append("AND rsm.date_code = :dateCode  \n");
            }
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("pn", pn);
        if(!isNullorEmpty(receiverNumber)) {
            query.setParameter("receiverNum", receiverNumber);
        } else {
            if (StringUtils.isNotEmpty(sn)) {
                query.setParameter("sn", sn);
            }
            if (StringUtils.isNotEmpty(lotCode)) {
                query.setParameter("lotCode", lotCode);
            }
            if (StringUtils.isNotEmpty(heatCode)) {
                query.setParameter("heatCode", heatCode);
            }
            if (StringUtils.isNotEmpty(dateCode)) {
                query.setParameter("dateCode", dateCode);
            }
        }
        List <Object[]> resultList = query.getResultList();

        List<RiRecord> recordList = new ArrayList();

        for (Object[] result : resultList) {
            int i = 0;
            RiRecord record = new RiRecord();
            record.setRisn((result[i] != null)?((BigDecimal)result[i]).longValueExact() : 0);
            i++;
            record.setReceiverNum((String) result[i++]);
            record.setPartNumber((String) result[i++]);
            recordList.add(record);
        }

        return recordList;
    }

    @Transactional
    public GItemMaster getItemMasterActiveInactive(String partNumber, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getItemMasterActiveInactive( partNumber, businessUnits, session);
    }

    public GItemMaster getItemMasterActiveInactive(String partNumber, List<String> businessUnits, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));

        GItemMaster gItemMaster = querySingle(session, GItemMaster.class, conditions);
        return gItemMaster;
    }

    @Transactional(isolation = Isolation.READ_UNCOMMITTED)
    public List<SnBomLower> getSnBomLowersWithSameLLMatch(long llUlsn, BigDecimal ulRev, String llPartNumber,
                                                          BigDecimal llOrder, String businessUnit, Long hostItemId,
                                                          String llComponentBomConfigId) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "llUlsn", llUlsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", ulRev));
        if (!isNullorEmpty(llComponentBomConfigId)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "llComponentBomConfigId", llComponentBomConfigId));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "llPartNumber", llPartNumber));
            conditions.add(new QueryCondition(ConditionType.EQ, "llOrder", llOrder));

            if (hostItemId != null) {
                conditions.add(new QueryCondition(ConditionType.EQ, "hostItemid", hostItemId));
            }
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<SnBomLower> snBomLowerList = queryList(SnBomLower.class, conditions);

        return snBomLowerList;
    }

    @Transactional
    public GItemMasterExt getItemMasterExtByPk(long itemMasterPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gItemMasterPk", itemMasterPk));
        return  querySingle(GItemMasterExt.class, conditions);
    }

    @Transactional
    public List<Object[]> getAllLowerLevelListByPN(List<String> businessUnit, String partNumber) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT SN_BOM_LOWER.SN_BOM_LOWER_PK, \n");
        sql.append("	SN_BOM_LOWER.LL_ULSN, \n");
        sql.append("	SN_BOM_LOWER.LL_PART_NUMBER, \n");
        sql.append("	SN_BOM_LOWER.LL_PART_PLANNER, \n");
        sql.append("	SN_BOM_LOWER.TRACE_BY_DATE_CODE, \n");
        sql.append("	SN_BOM_LOWER.TRACE_BY_HEAT_CODE, \n");
        sql.append("	SN_BOM_LOWER.TRACE_BY_LOT_CODE, \n");
        sql.append("	SN_BOM_LOWER.TRACE_BY_RECEIVER_NUMBER, \n");
        sql.append("	SN_BOM_LOWER.TRACE_BY_SERIAL_NUMBER, \n");
        sql.append("	SN_BOM_LOWER.TRACE_BY_SHELF_LIFE, \n");
        sql.append("	SN_BOM_LOWER.TRACE_BY_TRACE_CODE, \n");
        sql.append("	SN_BOM_LOWER.TRACE_BY_UID, \n");
        sql.append("	SN_BOM_LOWER.TRACE_BY_WORK_ORDER, \n");
        sql.append("	SN_BOM_LOWER.LIFE_CYCLE_DURATION, \n");
        sql.append("	SN_BOM_LOWER.TIME_CONTROLLED_ITEM, \n");
        sql.append("	SN_BOM_LOWER.SOFTWARE_REQUIRED, \n");
        sql.append("	SN_BOM_LOWER.SOFTWARE_TYPE, \n");
        sql.append("	SN_BOM_LOWER.ITEM_TYPE, \n");
        sql.append("	SN_BOM_UPPER.SN_BOM_UPPER_PK, \n");
        sql.append("	SN_BOM_UPPER.UL_PART_NUMBER, \n");
        sql.append("	SN_BOM_UPPER.UL_PART_PLANNER, \n");
        sql.append("	SN_BOM_UPPER.UL_PART_REV, \n");
        sql.append("	SN_BOM_UPPER.WORK_ORDER, \n");
        sql.append("    SN_BOM_LOWER_EXT.TRACE_BY_INVENTORY_ITEM_NUMBER, \n");
        sql.append("    SN_BOM_LOWER.BUSINESS_UNIT \n");
        sql.append("FROM SN_BOM_LOWER \n");
        sql.append(" LEFT JOIN SN_BOM_LOWER_EXT \n");
        sql.append("    ON SN_BOM_LOWER.SN_BOM_LOWER_PK = SN_BOM_LOWER_EXT.SN_BOM_LOWER_PK \n");
        sql.append("INNER JOIN ( \n");
        sql.append("	SELECT BUSINESS_UNIT, \n");
        sql.append("		ULSN, \n");
        sql.append("		MAX(UL_REV) UL_REV \n");
        sql.append("	FROM SN_BOM_UPPER \n");
        sql.append("    WHERE R_STATUS = 'A' \n");
        sql.append("	GROUP BY BUSINESS_UNIT, ULSN) SN_UL ON \n");
        sql.append("	( SN_BOM_LOWER.BUSINESS_UNIT = SN_UL.BUSINESS_UNIT \n");
        sql.append("	AND SN_BOM_LOWER.LL_ULSN = SN_UL.ULSN \n");
        sql.append("	AND SN_BOM_LOWER.UL_REV = SN_UL.UL_REV ) \n");
        sql.append("LEFT JOIN SN_BOM_UPPER ON \n");
        sql.append("	( SN_BOM_LOWER.BUSINESS_UNIT = SN_BOM_UPPER.BUSINESS_UNIT \n");
        sql.append("	AND SN_BOM_LOWER.LL_ULSN = SN_BOM_UPPER.ULSN \n");
        sql.append("	AND SN_BOM_LOWER.UL_REV = SN_BOM_UPPER.UL_REV ) \n");
        sql.append("WHERE SN_BOM_LOWER.LL_PART_NUMBER = :partNumber \n");
        sql.append("    AND SN_BOM_LOWER.BUSINESS_UNIT IN (:BuList) \n");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("BuList", businessUnit);
        query.setParameter("partNumber", partNumber);

        List<Object[]> objList = query.list();

        return objList;
    }

    @Transactional
    public List<SnBomUpper> getSnBomUpperByPk(List<Long> bomUpperPkList) throws SQLException {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "snBomUpperPk", bomUpperPkList));
        List<SnBomUpper> snBomUpperList = queryList(SnBomUpper.class, conditions);
        return snBomUpperList;
    }

    @Transactional
    public SnBomUpper getSnBomUpperByIdentifier(long bomUpperPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snBomUpperPk", bomUpperPk));
        SnBomUpper response = querySingle(SnBomUpper.class, conditions);
        return response;
    }

    @Transactional
    public SnBomLower getSnBomLower(long llUlsn, BigDecimal ulRev, String llPartNumber, BigDecimal llOrder, String businessUnit, String llRefDesignator, Long hostItemId, String llPnRev, String ulWorkOrder, String llComponentBomConfigId){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnBomLower> criteria = builder.createQuery(SnBomLower.class);
        Root<SnBomLower> root = criteria.from(SnBomLower.class);

        List<Predicate> predicates = new ArrayList<>();
        if (!isNullorEmpty(llComponentBomConfigId)) {
            predicates.add(builder.equal(root.get("llComponentBomConfigId"), llComponentBomConfigId));

        }
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("llUlsn"), llUlsn));
        if(!isNull(ulRev)){
            predicates.add(builder.equal(root.get("ulRev"), ulRev));
        }
        predicates.add(builder.equal(root.get("llPartNumber"), llPartNumber));
        predicates.add(builder.equal(root.get("llOrder"), llOrder));
        if(!isNullorEmpty(llPnRev)){
            predicates.add(builder.equal(root.get("llPnRev"), llPnRev));
        }
        predicates.add(builder.equal(root.get("workOrder"), ulWorkOrder));


        if (llRefDesignator == null) {
            predicates.add(builder.isNull(root.get("llRefDesignator")));
        } else {
            predicates.add(builder.equal(root.get("llRefDesignator"), llRefDesignator));
        }

        if (hostItemId != null) {
            predicates.add(builder.equal(root.get("hostItemid"), hostItemId));
        }

        criteria.select(root).where(predicates.toArray(new Predicate[predicates.size()]));

        List<SnBomLower> responseList = session.createQuery(criteria).getResultList();
        SnBomLower response = new SnBomLower();
        if (!isNull(responseList) && responseList.size() > 0) {
            response = responseList.get(0);//Expecting only one result
        }

        return response;
    }

    @Transactional
    public SnBomLowerExt getSnBomLowerExt(long snBomLowerPk){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnBomLowerExt> criteria = builder.createQuery(SnBomLowerExt.class);
        Root<SnBomLowerExt> root = criteria.from(SnBomLowerExt.class);
        criteria.select(root).where(
                builder.equal(root.get("snBomLowerPk"), snBomLowerPk));

        SnBomLowerExt response = session.createQuery(criteria).uniqueResult();
        if(isNull(response)){
            response = new SnBomLowerExt();
            response.setTraceByInventoryItemNumber("F");
        }
        return response;
    }

    @Transactional
    public SnBomUpper getsnBomUpper(String ulPartNumber,  String ulPartRev, String workOrder, String currentBU,
                                    List<String> businessUnits, String alternate, String hostOrganization) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", ulPartNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartRev", ulPartRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        if(!isNullorEmpty(alternate)){
            conditions.add(new QueryCondition(ConditionType.EQ, "alternate", alternate));
        }else{
            conditions.add(new QueryCondition(ConditionType.NULL, "alternate", null));
        }
        if(!isNullorEmpty(hostOrganization)){
            conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", hostOrganization));
        }

        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "ulsn"));

        List<SnBomUpper> snBomUpperList = queryList(SnBomUpper.class, conditions, orderConditions);
        SnBomUpper snBomUpper = null;
        if (isNull(snBomUpperList) || snBomUpperList.isEmpty()) {
            snBomUpper = new SnBomUpper();
            snBomUpper.setBusinessUnit(currentBU);
            //defaults for new record
            snBomUpper.setRStatus("A");
        } else {
            snBomUpper = snBomUpperList.get(0);

        }
        return snBomUpper;
    }

    @Transactional
    public List<GItemMaster> getItemMasterList(List<String> partNumberList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "partNumber", partNumberList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GItemMaster.class, conditions);
    }

    @Transactional
    public SnLowerLevelExt getSnLowerLevelExt(long lowerLevelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snLowerLevelPk", lowerLevelPk));
        SnLowerLevelExt snLowerLevelExt = querySingle(SnLowerLevelExt.class, conditions);
        if(snLowerLevelExt == null){
            snLowerLevelExt = new SnLowerLevelExt();
            snLowerLevelExt.setTraceByInventoryItemNumber("F");
        }
        return snLowerLevelExt;
    }
    @Transactional
    public SnLowerLevel getSnLowerLevelByPk(long snLowerLevelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snLowerLevelPk", snLowerLevelPk));
        SnLowerLevel snLowerLevel = querySingle(SnLowerLevel.class, conditions);
        return snLowerLevel;
    }

    @Transactional
    public SnUpperLevel getSnUpperLevelTraceableConfiguration(LowerLevelResponseDTO request, String substWO) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));



        if (isNullorEmpty(request.getLlSerialNumber())) {
            if (!isNullorEmpty(request.getInventoryItemNumber())) {
                conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", request.getInventoryItemNumber()));
            } else {
                GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", ""));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "inventoryItemNumber", null));
                groupQueryConditionList.add(groupQueryCondition);

                if (!isNullorEmpty(request.getWorkOrder())) {
                    conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", request.getWorkOrder()));
                } else {
                    GroupQueryCondition groupQueryCondition2 = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "workOrder", ""));
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "workOrder", substWO));
                    groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "workOrder", null));
                    groupQueryConditionList.add(groupQueryCondition2);
                }
            }
            if (!isNullorEmpty(request.getLotCode())) {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulLotCode", request.getLotCode()));
            } else {
                GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulLotCode", ""));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "ulLotCode", null));
                groupQueryConditionList.add(groupQueryCondition);
            }
            if (!isNullorEmpty(request.getDateCode())) {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulDateCode", request.getDateCode()));
            } else {
                GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulDateCode", ""));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "ulDateCode", null));
                groupQueryConditionList.add(groupQueryCondition);
            }
            if (!isNullorEmpty(request.getTraceCode())) {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulTraceCode", request.getTraceCode()));
            } else {
                GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulTraceCode", ""));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "ulTraceCode", null));
                groupQueryConditionList.add(groupQueryCondition);
            }
            if (!isNullorEmpty(request.getHeatCode())) {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulHeatCode", request.getHeatCode()));
            } else {
                GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulHeatCode", ""));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "ulHeatCode", null));
                groupQueryConditionList.add(groupQueryCondition);
            }
            if (!isNullorEmpty(request.getReceiverNumber())) {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulReceiverNumber", request.getReceiverNumber()));
            } else {
                GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulReceiverNumber", ""));
                groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "ulReceiverNumber", null));
                groupQueryConditionList.add(groupQueryCondition);
            }
        }

        if(!isNullorEmpty(request.getLlSerialNumber())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ulSerialNumber", request.getLlSerialNumber()));
        }else{
            GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
            groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulSerialNumber", ""));
            groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "ulSerialNumber", null));
            groupQueryConditionList.add(groupQueryCondition);
        }
        if(!isNullorEmpty(request.getLlPartNumber())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", request.getLlPartNumber()));
        }else{
            GroupQueryCondition groupQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
            groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "ulPartNumber", ""));
            groupQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "ulPartNumber", null));
            groupQueryConditionList.add(groupQueryCondition);
        }


        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ulPartNumber"));
        SnUpperLevel snUpperLevel = null;
        List<SnUpperLevel> snUpperLevelList = queryList(SnUpperLevel.class, conditions, orderConditions, groupQueryConditionList);
        if (!snUpperLevelList.isEmpty()) {
            snUpperLevel = snUpperLevelList.get(0); //Return first record in list.
            if (snUpperLevelList.size() > 1) {
                logger.debug("getSnUpperLevel found " + snUpperLevelList.size() + " upper level records.");
            }
        } else {
            logger.debug("getSnUpperLevel found no matching upper level SN records.");
        }

        return snUpperLevel;
    }

    @Transactional
    public List<GItemMasterRelSegment> getActualRelatedSegmentList(String businessUnit, String partNumber, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if (!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GItemMasterRelSegment.class, conditions);
    }

    @Transactional
    public List<ItemMasterRelSegmentDTO> getRelatedSegmentList(String businessUnit, String partNumber, String rStatus) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT \n");
        sql.append("RS.G_ITEM_MASTER_REL_SEGMENT_PK, \n");
        sql.append("RS.PART_NUMBER, \n");
        sql.append("RS.BUSINESS_UNIT, \n");
        sql.append("RS.ELEMENT_ID, \n");
        sql.append("RS.ORIG_BUSINESS_UNIT, \n");
        sql.append("RS.R_STATUS, \n");
        sql.append("RS.INTERVAL_HOURS, \n");
        sql.append("RS.INTERVAL_HOURS_WARN, \n");
        sql.append("RS.LIFE_LIMIT_HOURS, \n");
        sql.append("RS.LIFE_HOURS_WARN, \n");
        sql.append("RS.INTERVAL_USE, \n");
        sql.append("RS.INTERVAL_USE_WARN, \n");
        sql.append("RS.LIFE_LIMIT_USE, \n");
        sql.append("RS.LIFE_USE_WARN, \n");
        sql.append("RS.LIFE_USE, \n");
        sql.append("RS.WHO_MODIFIED, \n");
        sql.append("RS.DATE_MODIFIED, \n");
        sql.append("RS.REVISION, \n");
        sql.append("UE.LABEL, \n");
        sql.append("UE.ELEMENT_TYPE, \n");
        sql.append("UE.SEGMENT_STYLE, \n");
        sql.append("UE.SEGMENT_STYLE_FORM_DATA, \n");
        sql.append("UE.SEGMENT_STYLE_HOURS, \n");
        sql.append("UE.SEGMENT_STYLE_USE \n");
        sql.append("FROM G_ITEM_MASTER_REL_SEGMENT RS \n");
        sql.append("INNER JOIN G_UI_ELEMENTS UE \n");
        sql.append("    ON RS.ELEMENT_ID = UE.ELEMENT_ID AND RS.ORIG_BUSINESS_UNIT = UE.BUSINESS_UNIT \n");
        sql.append("WHERE RS.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND UE.REVISION = \n");
        sql.append("    (SELECT MAX(UF.REVISION) FROM G_UI_ELEMENTS UF \n");
        sql.append("     WHERE UF.ELEMENT_ID = RS.ELEMENT_ID AND UF.BUSINESS_UNIT = RS.ORIG_BUSINESS_UNIT) \n");
        sql.append("AND RS.PART_NUMBER = :partNumber \n");

        if(!isNullorEmpty(rStatus)) {
            sql.append("AND RS.R_STATUS = :rStatus \n");
        }

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("partNumber", partNumber);

        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }

        List<Object[]> objList = query.list();

        if (!isNull(objList)) {
            return objList.stream().map(item -> new ItemMasterRelSegmentDTO(item)).collect(Collectors.toList());
        } else {
            return new ArrayList<>();
        }
    }

    @Transactional
    public List<LowerLevelResponseWithPickListDTO> getSnLowerLevelWithPickListItems(String businessUnit, Long ulsn, BigDecimal ulRev,
                                                                                    List<String> businessUnitList, Long stepOrder) {

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = prepareSnLowerLevelGetQuery(session, businessUnit, ulsn, ulRev, businessUnitList,
                stepOrder, true);
        List<Object[]> queryResponseList = query.list();
        List<LowerLevelResponseWithPickListDTO> lowerLevelResponseWithPickListDTOS = new ArrayList();
        //Convert query lowerLevelResponseDTO to return type:
        for (Object[] queryResponse : queryResponseList) {
            lowerLevelResponseWithPickListDTOS.add(new LowerLevelResponseWithPickListDTO(queryResponse));
        }
        return lowerLevelResponseWithPickListDTOS;
    }

    private NativeQuery prepareSnLowerLevelGetQuery(Session session, String businessUnit, Long ulsn, BigDecimal ulRev,
                                                    List<String> businessUnitList, Long stepOrder, Boolean getPickListItems) {
        StringBuilder sb = getLowerLevelResponseSelect(getPickListItems);

        sb.append(" WHERE SN_LOWER_LEVEL.LL_ULSN = :LL_ULSN  ");
        sb.append("   AND SN_LOWER_LEVEL.UL_REV = :UL_REV ");
        sb.append("   AND SN_LOWER_LEVEL.BUSINESS_UNIT = :BUSINESS_UNIT ");
        if(stepOrder != null && !stepOrder.equals(0)) {
            sb.append("   AND SN_LOWER_LEVEL.STEP_ORDER = :STEP_ORDER ");
        }
        sb.append(" ORDER BY SN_LOWER_LEVEL.LL_ORDER DESC ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnitList);
        query.setParameter("LL_ULSN", ulsn);
        query.setParameter("UL_REV", ulRev);
        if(stepOrder != null && !stepOrder.equals(0)) {
            query.setParameter("STEP_ORDER", stepOrder);
        }
        return query;
    }

    @Transactional
    public List<GItemMaster> getPartNumberInfoList(List<String> partNumberList, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getPartNumberInfoList(session, partNumberList, buList);
    }

    public List<GItemMaster> getPartNumberInfoList(Session session, List<String> partNumberList, List<String> buList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GItemMaster> criteria = builder.createQuery(GItemMaster.class);
        Root<GItemMaster> root = criteria.from(GItemMaster.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.in(root.get("partNumber")).value(partNumberList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.asc(root.get("partNumber")));

        TypedQuery query = session.createQuery(criteria);

        List<GItemMaster> result = query.getResultList();

        return result;
    }

    @Transactional
    public List<GItemMasterAuditDTO> getGItemMasterAuditList(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GItemMasterAuditDTO> criteriaQuery = builder.createQuery(GItemMasterAuditDTO.class);
        Root<GItemMasterAudit> auditRoot = criteriaQuery.from(GItemMasterAudit.class);
        Root<GItemMasterExtAudit> extAuditRoot = criteriaQuery.from(GItemMasterExtAudit.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(auditRoot.get(EnumTypes.FIELD_NAME.PART_NUMBER.getValue()), partNumber));
        predicates.add(builder.equal(auditRoot.get(EnumTypes.FIELD_NAME.BUSINESS_UNIT.getValue()), businessUnit));
        predicates.add(builder.equal(auditRoot.get("GItemMasterAuditPk"), extAuditRoot.get("GItemMasterAuditPk")));

        criteriaQuery.multiselect(auditRoot, extAuditRoot)
                .where(builder.and(predicates.toArray(Predicate[]::new)))
                .orderBy(builder.asc(auditRoot.get(EnumTypes.FIELD_NAME.REVISION.getValue())));

        return session.createQuery(criteriaQuery).getResultList();
    }


    @Transactional
    public List<GPnToOperationAudit> getPnToOperationAuditList(String businessUnit, String partNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, EnumTypes.FIELD_NAME.BUSINESS_UNIT.getValue(), businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, EnumTypes.FIELD_NAME.PART_NUMBER.getValue(), partNumber));
        return queryList(GPnToOperationAudit.class, conditions);
    }


    @Transactional
    public Map<Long, List<GetItemMasterQueryResponseObject>> getItemMasterQueryResultWithPagination(GetItemMasterQueryRequestDTO request, List<String> businessUnitList, String loginId) {
        StringBuilder sql = new StringBuilder(2048);
        ObjectMapper objectMapper = new ObjectMapper();
        String sortSelector = "";
        String sortOrder = "";
        Long skipRows = 0L;
        Long takeRows = 0L;
        Long totalCount = 0L;
        String lockString = "";
        String filterString = "";
        String currentDate = "";
        Map<String, String> loadOptions = request.getLoadOptions();

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        }else{
            currentDate = "SYSDATE";
        }

        if(loadOptions.containsKey("sort")){
            String sortOptionsString = loadOptions.get("sort");
            try {
                JsonNode rootNode = objectMapper.readTree(sortOptionsString);

                if (rootNode.isArray() && rootNode.size() > 0) {
                    JsonNode firstElement = rootNode.get(0);

                    sortSelector = firstElement.get("selector").asText();
                    boolean desc = firstElement.get("desc").asBoolean();
                    if(desc){
                        sortOrder = "DESC";
                    }
                }
            } catch (IOException e) {
                e.printStackTrace();
            }
        }

        if(loadOptions.containsKey("filter")){
            try{
                JsonNode rootNode = objectMapper.readTree(loadOptions.get("filter"));
                filterString = parseFilterOptionsToSqlString(rootNode);
            }catch (IOException e){
                e.printStackTrace();
            }
        }

        Map<Long, List<GetItemMasterQueryResponseObject>> resultMap = new HashMap<>();
        sql.append("WITH LoginCountryCodes AS (\n" +
                "    SELECT COUNTRY_CODE \n" +
                "    FROM AC_ID_COUNTRY_CODE_REL "+lockString+"\n" +
                "    WHERE LOGINID = :loginId -- Replace with parameter :loginId ORA\n" +
                "),");

        sql.append("BusinessUnits AS (\n" +
                "    SELECT DISTINCT BUSINESS_UNIT \n" +
                "    FROM G_BUSINESS_UNIT "+lockString+"\n" +
                "    WHERE BUSINESS_UNIT IN (:businessUnitList) -- Replace with parameter :sessionBusinessUnits \n" +
                "),");

        sql.append("ItemMasterInfo AS (\n" +
                "    SELECT \n" +
                "        PART_NUMBER,\n" +
                "        COUNTRY_CODE,\n" +
                "        PROPRIETARY,\n" +
                "        CASE \n" +
                "            WHEN COUNTRY_CODE IS NULL OR COUNTRY_CODE = '' THEN 0\n" +
                "            ELSE 1\n" +
                "        END AS HAS_COUNTRY_CODE\n" +
                "    FROM G_ITEM_MASTER "+lockString+"\n" +
                "    WHERE PART_NUMBER IN (SELECT PART_NUMBER FROM AM_AUDIT_TO_PN "+lockString+" WHERE ORIG_BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+"))\n" +
                "    AND BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                "),");

        sql.append("ExportLicenses AS (\n" +
                "    SELECT DISTINCT\n" +
                "        EL.EXPORT_LICENSE,\n" +
                "        ELD.PART_NUMBER,\n" +
                "        ELD.COUNTRY_CODE,\n" +
                "        EL.EXPORT_DATE_VALID,\n" +
                "        ELD.PERMISSION,\n" +
                "        ELD.RECORD_TYPE,\n" +
                "        ELD.LOGINID,\n" +
                "        CASE \n" +
                "            WHEN ELD.PART_NUMBER IS NULL OR ELD.PART_NUMBER = '' THEN 1 -- Global license\n" +
                "            ELSE 0 -- Specific license\n" +
                "        END AS IS_GLOBAL_LICENSE\n" +
                "    FROM AC_EXPORT_LICENSE EL "+lockString+"\n" +
                "    LEFT JOIN AC_EXPORT_LICENSE_DETAIL ELD "+lockString+" ON (ELD.BUSINESS_UNIT = EL.BUSINESS_UNIT AND ELD.ELSN = EL.ELSN)\n" +
                "    WHERE EL.BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                "    AND EL.R_STATUS = 'A'\n" +
                "    AND EL.IS_LICENSE_DELETED = 'F'\n" +
                "    AND EL.EXPORT_DATE_VALID >= "+currentDate+"\n" +
                "),");

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("ExportControlActive AS (\n" +
                    "    SELECT TOP 1 CASE WHEN ACTIVATE_EXPORT_CONTROL='T' THEN 1 ELSE 0 END ACTIVATE_EXPORT_CONTROL\n" +
                    "    FROM G_SETUP "+lockString+"\n" +
                    "    ORDER BY GSETUP_SN DESC\n" +
                    "\n" +
                    "),");
        }else{
            sql.append("ExportControlActive AS (\n" +
                    "    SELECT CASE WHEN ACTIVATE_EXPORT_CONTROL='T' THEN 1 ELSE 0 END ACTIVATE_EXPORT_CONTROL\n" +
                    "    FROM G_SETUP "+lockString+"\n" +
                    "    WHERE ROWNUM = 1\n"+
                    "    ORDER BY GSETUP_SN DESC\n" +
                    "\n" +
                    "),");

        }

        sql.append("SecurityGroupInfo AS (\n" +
                "    SELECT \n" +
                "        CASE WHEN ALLOW_PROPRIETARY_ATTACHMENTS = 'T' THEN 1 ELSE 0 END AS ALLOW_PROPRIETARY_ATTACHMENTS\n" +
                "    FROM AC_SECURITY_GROUP "+lockString+"\n" +
                "    WHERE SECURITY_GROUP IN (SELECT SECURITY_GROUP FROM AC_ID_SECGRP_REL "+lockString+" WHERE LOGINID = :loginId) -- Replace with parameter :userSecurityGroups\n" +
                "    AND BUSINESS_UNIT IN (SELECT BUSINESS_UNIT FROM BusinessUnits "+lockString+")\n" +
                "),");

        sql.append("FinalResults AS (");
        sql.append("SELECT DISTINCT \n");
        int cnt = getGItemMasterFields(sql);
        logger.debug(cnt + " GItemMasterFields.");
        sql.append(", \n");
        int cnt2 = getGItemMasterExtFields(sql);
        logger.debug(cnt2 + " GItemMasterExtFields.");
        sql.append(" \n");

        sql.append("FROM G_ITEM_MASTER "+lockString+"");
        sql.append("LEFT JOIN G_ITEM_MASTER_EXT "+lockString+" ON (G_ITEM_MASTER_EXT.G_ITEM_MASTER_PK = G_ITEM_MASTER.G_ITEM_MASTER_PK) \n");
        sql.append("LEFT JOIN ItemMasterInfo IMI "+lockString+" ON (G_ITEM_MASTER.PART_NUMBER = IMI.PART_NUMBER) \n");

        if (!isNullorEmpty(request.getSegmentName())) {
            sql.append("LEFT JOIN G_ITEM_MASTER_REL_SEGMENT ON G_ITEM_MASTER_REL_SEGMENT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
            sql.append("AND G_ITEM_MASTER_REL_SEGMENT.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT \n");
            sql.append("AND G_ITEM_MASTER_REL_SEGMENT.R_STATUS = 'A' \n");
            sql.append("LEFT JOIN G_UI_ELEMENTS ON G_UI_ELEMENTS.ELEMENT_ID = G_ITEM_MASTER_REL_SEGMENT.ELEMENT_ID \n");
            sql.append("AND G_UI_ELEMENTS.BUSINESS_UNIT = G_ITEM_MASTER_REL_SEGMENT.ORIG_BUSINESS_UNIT \n");
        }
        sql.append("CROSS APPLY ExportControlActive ECA "+lockString+"");

        sql.append("WHERE (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))");
        sql.append("  AND (G_ITEM_MASTER.R_STATUS = :RStatus) ");
        if(!isNullorEmpty(request.getPartNumber())){
            if(request.getPartNumber().contains("%")){
                sql.append(" AND (G_ITEM_MASTER.PART_NUMBER like :partNumber) ");
            }
            else{
                sql.append(" AND (G_ITEM_MASTER.PART_NUMBER = :partNumber) ");
            }
        }

        if(!isNullorEmpty(request.getSuppressMatAllocToHost())) {
            sql.append(" AND (G_ITEM_MASTER_EXT.SUPPRESS_MAT_ALLOC_TO_HOST = :suppressMatAllocToHost) ");
        }
        if(!isNullorEmpty(request.getPartRevision())){
            if(request.getPartRevision().contains("_") || request.getPartRevision().contains("%")){
                sql.append(" AND (PART_REVISION like :partRevision) ");
            }
            else{
                sql.append(" AND (PART_REVISION = :partRevision) ");
            }
        }

        if(!isNullorEmpty(request.getPartDesc())){
            if(request.getPartDesc().contains("_") || request.getPartDesc().contains("%")){
                sql.append(" AND (PART_DESC like :partDesc) ");
            }
            else{
                sql.append(" AND (PART_DESC = :partDesc) ");
            }
        }

        if(!isNullorEmpty(request.getCommRefNum())){
            if(request.getCommRefNum().contains("_") || request.getCommRefNum().contains("%")){
                sql.append(" AND (COMM_REF_NUM like :commRefNum) ");
            }
            else{
                sql.append(" AND (COMM_REF_NUM = :commRefNum) ");
            }
        }

        if(!isNullorEmpty(request.getClassCode())){
            if(request.getClassCode().contains("_") || request.getClassCode().contains("%")){
                sql.append(" AND (CLASS_CODE like :classCode) ");
            }
            else{
                sql.append(" AND (CLASS_CODE = :classCode) ");
            }
        }

        if(!isNullorEmpty(request.getInvCode())){
            if(request.getInvCode().contains("_") || request.getInvCode().contains("%")){
                sql.append(" AND (INV_CODE like :invCode) ");
            }
            else{
                sql.append(" AND (INV_CODE = :invCode) ");
            }
        }

        if(!isNullorEmpty(request.getPartGroup())){
            if(request.getPartGroup().contains("_") || request.getPartGroup().contains("%")){
                sql.append(" AND (PART_GROUP like :partGroup) ");
            }
            else{
                sql.append(" AND (PART_GROUP = :partGroup) ");
            }
        }

        if(!isNullorEmpty(request.getFactoryCode())){
            if(request.getFactoryCode().contains("_") || request.getFactoryCode().contains("%")){
                sql.append(" AND (FACTORY_CODE like :factoryCode) ");
            }
            else{
                sql.append(" AND (FACTORY_CODE = :factoryCode) ");
            }
        }

        if(!isNullorEmpty(request.getPartBuyer())){
            if(request.getPartBuyer().contains("_") || request.getPartBuyer().contains("%")){
                sql.append(" AND (PART_BUYER like :partBuyer) ");
            }
            else{
                sql.append(" AND (PART_BUYER = :partBuyer) ");
            }
        }

        if(!isNullorEmpty(request.getPartPlanner())){
            if(request.getPartPlanner().contains("_") || request.getPartPlanner().contains("%")){
                sql.append(" AND (PART_PLANNER like :partPlanner) ");
            }
            else{
                sql.append(" AND (PART_PLANNER = :partPlanner) ");
            }
        }

        if(!isNullorEmpty(request.getProdGroup())){
            if(request.getProdGroup().contains("_") || request.getProdGroup().contains("%")){
                sql.append(" AND (PROD_GROUP like :prodGroup) ");
            }
            else{
                sql.append(" AND (PROD_GROUP = :prodGroup) ");
            }
        }

        if(!isNullorEmpty(request.getProductSubgroup())){
            if(request.getProductSubgroup().contains("_") || request.getProductSubgroup().contains("%")){
                sql.append(" AND (PRODUCT_SUBGROUP like :prodSubgroup) ");
            }
            else{
                sql.append(" AND (PRODUCT_SUBGROUP = :prodSubgroup) ");
            }
        }

        if(!isNullorEmpty(request.getRouteCodeSn())){
            if(request.getRouteCodeSn().contains("_") || request.getRouteCodeSn().contains("%")){
                sql.append(" AND (ROUTE_CODE_SN like :routeCodeSn) ");
            }
            else{
                sql.append(" AND (ROUTE_CODE_SN = :routeCodeSn) ");
            }
        }

        if(!isNullorEmpty(request.getCountryCode())){
            if(request.getCountryCode().contains("_") || request.getCountryCode().contains("%")){
                sql.append(" AND (COUNTRY_CODE like :countryCode) ");
            }
            else{
                sql.append(" AND (COUNTRY_CODE = :countryCode) ");
            }
        }

        if(!isNull(request.getShelfLife())){
            sql.append(" AND (SHELF_LIFE = :shelfLife) ");
        }

        if(!isNullorEmpty(request.getPatternNumber())){
            if(request.getPatternNumber().contains("_") || request.getPatternNumber().contains("%")){
                sql.append(" AND (PATTERN_NUMBER like :patternNumber) ");
            }
            else{
                sql.append(" AND (PATTERN_NUMBER = :patternNumber) ");
            }
        }

        if(!isNullorEmpty(request.getTariffCode())){
            if(request.getTariffCode().contains("_") || request.getTariffCode().contains("%")){
                sql.append(" AND (TARIFF_CODE like :tariffCode) ");
            }
            else{
                sql.append(" AND (TARIFF_CODE = :tariffCode) ");
            }
        }

        if(!isNullorEmpty(request.getPartCriticalityCode())){
            if(request.getPartCriticalityCode().contains("_") || request.getPartCriticalityCode().contains("%")){
                sql.append(" AND (PART_CRITICALITY_CODE like :partCriticalityCode) ");
            }
            else{
                sql.append(" AND (PART_CRITICALITY_CODE = :partCriticalityCode) ");
            }
        }

        if(!isNullorEmpty(request.getMslLevel())){
            sql.append(" AND (MSL_LEVEL = :mslLevel) ");
        }

        if(!isNullorEmpty(request.getWhoModified())){
            if(request.getWhoModified().contains("_") || request.getWhoModified().contains("%")){
                sql.append(" AND (WHO_MODIFIED like :whoModified) ");
            }
            else{
                sql.append(" AND (WHO_MODIFIED = :whoModified) ");
            }
        }

        if(request.getDateModifiedFrom()!= null){
            sql.append("         AND (DATE_MODIFIED >= :dateModifiedFrom)\n" );
        }

        if(request.getDateModifiedTo()!= null) {
            sql.append("         AND (DATE_MODIFIED <= :dateModifiedTo)\n" );
        }

        //Date

        if(!isNullorEmpty(request.getAllowSnSpecialChars())){
            sql.append(" AND (ALLOW_SN_SPECIAL_CHARS = :allowSnSpecialChars) ");
        }

        if(!isNullorEmpty(request.getTraceBySerialNumber())){
            sql.append(" AND (TRACE_BY_SERIAL_NUMBER = :traceBySerialNumber) ");
        }

        if(!isNullorEmpty(request.getTraceByLotCode())){
            sql.append(" AND (TRACE_BY_LOT_CODE = :traceByLotCode) ");
        }

        if(!isNullorEmpty(request.getTraceByDateCode())){
            sql.append(" AND (TRACE_BY_DATE_CODE = :traceByDateCode) ");
        }

        if(!isNullorEmpty(request.getTraceByReceiverNumber())){
            sql.append(" AND (TRACE_BY_RECEIVER_NUMBER = :traceByReceiverNumber) ");
        }

        if(!isNullorEmpty(request.getTraceByHeatCode())){
            sql.append(" AND (TRACE_BY_HEAT_CODE = :traceByHeatCode) ");
        }

        if(!isNullorEmpty(request.getTraceByTraceCode())){
            sql.append(" AND (TRACE_BY_TRACE_CODE = :traceByTraceCode) ");
        }

        if(!isNullorEmpty(request.getTraceByWorkOrder())){
            sql.append(" AND (TRACE_BY_WORK_ORDER = :traceByWorkOrder) ");
        }

        if(!isNullorEmpty(request.getTraceByShelfLife())){
            sql.append(" AND (TRACE_BY_SHELF_LIFE = :traceByShelfLife) ");
        }

        if(!isNullorEmpty(request.getTraceByUid())){
            sql.append(" AND (TRACE_BY_UID = :traceByUid) ");
        }

        if(!isNullorEmpty(request.getTraceByInventoryItemNumber())) {
            sql.append(" AND G_ITEM_MASTER_EXT.TRACE_BY_INVENTORY_ITEM_NUMBER = :traceByInventoryItemNumber ");
        }

        if(!isNullorEmpty(request.getModelNumber())){
            if(request.getModelNumber().contains("_") || request.getModelNumber().contains("%")){
                sql.append(" AND (MODEL_NUMBER like :modelNumber) ");
            }
            else{
                sql.append(" AND (MODEL_NUMBER = :modelNumber) ");
            }
        }

        if(!isNullorEmpty(request.getDesignAuthority())){
            if(request.getDesignAuthority().contains("_") || request.getDesignAuthority().contains("%")){
                sql.append(" AND (DESIGN_AUTHORITY like :designAuthority) ");
            }
            else{
                sql.append(" AND (DESIGN_AUTHORITY = :designAuthority) ");
            }
        }

        if(!isNullorEmpty(request.getItemBuy())){
            sql.append(" AND (ITEM_BUY = :itemBuy) ");
        }

        if(!isNullorEmpty(request.getItemMake())){
            sql.append(" AND (ITEM_MAKE = :itemMake) ");
        }

        if(!isNullorEmpty(request.getItemCfeGfe())){
            sql.append(" AND (ITEM_CFE_GFE = :itemCfeGfe) ");
        }

        if(!isNullorEmpty(request.getInspRequired())){
            sql.append(" AND (INSP_REQUIRED = :inspRequired) ");
        }

        if(!isNullorEmpty(request.getAppliesToFracas())){
            sql.append(" AND (APPLIES_TO_FRACAS = :appliesToFracas) ");
        }

        if(!isNullorEmpty(request.getConfigurationRequired())){
            sql.append(" AND (CONFIGURATION_REQUIRED = :configurationRequired) ");
        }

        if(!isNullorEmpty(request.getPrvntWoCloseOpenIp())){
            sql.append(" AND (PRVNT_WO_CLOSE_OPEN_IP = :prvntWoCloseOpenIp) ");
        }

        if(!isNullorEmpty(request.getPrvntWoCloseOpenNc())){
            sql.append(" AND (PRVNT_WO_CLOSE_OPEN_NC = :prvntWoCloseOpenNc) ");
        }

        if(!isNullorEmpty(request.getPrvntWoCloseMissingConfig())){
            sql.append(" AND (PRVNT_WO_CLOSE_MISSING_CONFIG = :prvntWoCloseMissingConfig) ");
        }

        if(!isNullorEmpty(request.getPrvntWoCloseIncompConfig())){
            sql.append(" AND (PRVNT_WO_CLOSE_INCOMP_CONFIG = :prvntWoCloseIncompConfig) ");
        }

        if(!isNullorEmpty(request.getPrvntWoCloseDeviceConfig())){
            sql.append(" AND (PRVNT_WO_CLOSE_DEVICE_CONFIG = :prvntWoCloseDeviceConfig) ");
        }

        if(!isNullorEmpty(request.getPrvntWoCloseRoutedQty())){
            sql.append(" AND (PRVNT_WO_CLOSE_ROUTED_QTY = :prvntWoCloseRoutedQty) ");
        }

        if(!isNullorEmpty(request.getProprietary())){
            sql.append(" AND (PROPRIETARY = :proprietary) ");
        }

        if(!isNullorEmpty(request.getStartingSerialNumber())){
            if(request.getStartingSerialNumber().contains("_") || request.getStartingSerialNumber().contains("%")){
                sql.append(" AND (STARTING_SERIAL_NUMBER like :startingSerialNumber) ");
            }
            else{
                sql.append(" AND (STARTING_SERIAL_NUMBER = :startingSerialNumber) ");
            }
        }

        if(!isNullorEmpty(request.getLastSerialNumberUsed())){
            if(request.getLastSerialNumberUsed().contains("_") || request.getLastSerialNumberUsed().contains("%")){
                sql.append(" AND (LAST_SERIAL_NUMBER_USED like :lastSerialNumberUsed) ");
            }
            else{
                sql.append(" AND (LAST_SERIAL_NUMBER_USED = :lastSerialNumberUsed) ");
            }
        }

        if(!isNullorEmpty(request.getPartFamily())){
            if(request.getPartFamily().contains("_") || request.getPartFamily().contains("%")){
                sql.append(" AND (PART_FAMILY like :partFamily) ");
            }
            else{
                sql.append(" AND (PART_FAMILY = :partFamily) ");
            }
        }

        if(!isNullorEmpty(request.getDrawingNumber())){
            if(request.getDrawingNumber().contains("_") || request.getDrawingNumber().contains("%")){
                sql.append(" AND (DRAWING_NUMBER like :drawingNumber) ");
            }
            else{
                sql.append(" AND (DRAWING_NUMBER = :drawingNumber) ");
            }
        }

        if(!isNullorEmpty(request.getPromptCustSnInfo())){
            sql.append(" AND (PROMPT_CUST_SN_INFO = :promptCustSnInfo) ");
        }

        if(!isNullorEmpty(request.getAllowQtyGreaterThanOne())){
            sql.append(" AND (ALLOW_QTY_GREATER_THAN_ONE = :allowQtyGreaterThanOne) ");
        }

        if(!isNullorEmpty(request.getManageByAssetNumber())){
            sql.append(" AND (MANAGE_BY_ASSET_NUMBER = :manageByAssetNumber) ");
        }

        if(!isNullorEmpty(request.getExternallyManaged())){
            sql.append(" AND (EXTERNALLY_MANAGED = :externallyManaged) ");
        }

        if(!isNull(request.getReceivingOpportunityCount())){
            sql.append(" AND (RECEIVING_OPPORTUNITY_COUNT = :receivingOpportunityCount) ");
        }

        if(!isNullorEmpty(request.getSerialNumUniqnessPn()) || !isNullorEmpty(request.getSerialNumUniqnessSn()) || !isNullorEmpty(request.getSerialNumUniqnessFamily())){
            sql.append(" AND (");
            if(!isNullorEmpty(request.getSerialNumUniqnessPn())){
                sql.append(" (SERIAL_NUMBER_UNIQUENESS = 'P') ");
            }

            if(!isNullorEmpty(request.getSerialNumUniqnessSn())){
                if(!isNullorEmpty(request.getSerialNumUniqnessPn())){
                    sql.append(" OR ");
                }
                sql.append(" (SERIAL_NUMBER_UNIQUENESS = 'S') ");
            }

            if(!isNullorEmpty(request.getSerialNumUniqnessFamily())){
                if(!isNullorEmpty(request.getSerialNumUniqnessPn()) || !isNullorEmpty(request.getSerialNumUniqnessSn())){
                    sql.append(" OR ");
                }
                sql.append(" (SERIAL_NUMBER_UNIQUENESS = 'F') ");
            }
            sql.append(" ) ");
        }

        if(!isNullorEmpty(request.getAutoGenSnOff()) || !isNullorEmpty(request.getAutoGenSnScreen()) || !isNullorEmpty(request.getAutoGenSnInterface())){
            sql.append(" AND (");
            if(!isNullorEmpty(request.getAutoGenSnOff())){
                sql.append(" (AUTO_GEN_SERIAL_NUMBER = :autoGenSnOff) ");
            }

            if(!isNullorEmpty(request.getAutoGenSnScreen())){
                if(!isNullorEmpty(request.getAutoGenSnOff())){
                    sql.append(" OR ");
                }
                sql.append(" (AUTO_GEN_SERIAL_NUMBER = :autoGenSnScreen) ");
            }

            if(!isNullorEmpty(request.getAutoGenSnInterface())){
                if(!isNullorEmpty(request.getAutoGenSnOff()) || !isNullorEmpty(request.getAutoGenSnScreen())){
                    sql.append(" OR ");
                }
                sql.append(" (AUTO_GEN_SERIAL_NUMBER = :autoGenSnInterface) ");
            }

            sql.append(" ) ");
        }

        if(!isNullorEmpty(request.getSoftwareTypeCsc()) || !isNullorEmpty(request.getSoftwareTypeCsci()) || !isNullorEmpty(request.getSoftwareTypeNa())){
            sql.append(" AND (");
            if(!isNullorEmpty(request.getSoftwareTypeCsc())){
                sql.append(" (SOFTWARE_TYPE = :softwareTypeCsc) ");
            }

            if(!isNullorEmpty(request.getSoftwareTypeCsci())){
                if(!isNullorEmpty(request.getSoftwareTypeCsc())){
                    sql.append(" OR ");
                }
                sql.append(" (SOFTWARE_TYPE = :softwareTypeCsci) ");
            }

            if(!isNullorEmpty(request.getSoftwareTypeNa())){
                if(!isNullorEmpty(request.getSoftwareTypeCsci()) || !isNullorEmpty(request.getSoftwareTypeCsc())){
                    sql.append(" OR ");
                }
                sql.append(" (SOFTWARE_TYPE = :softwareTypeNa) ");
            }

            sql.append(" ) ");
        }

        if(!isNullorEmpty(request.getItemTypeEng()) || !isNullorEmpty(request.getItemTypeManf()) || !isNullorEmpty(request.getItemTypePhantom()) || !isNullorEmpty(request.getItemTypeRepair())){
            sql.append(" AND (");
            if(!isNullorEmpty(request.getItemTypeEng())){
                sql.append(" (ITEM_TYPE = :itemTypeEng) ");
            }

            if(!isNullorEmpty(request.getItemTypeManf())){
                if(!isNullorEmpty(request.getItemTypeEng())){
                    sql.append(" OR ");
                }
                sql.append(" (ITEM_TYPE = :itemTypeManf) ");
            }

            if(!isNullorEmpty(request.getItemTypePhantom())){
                if(!isNullorEmpty(request.getItemTypeEng()) || !isNullorEmpty(request.getItemTypeManf())){
                    sql.append(" OR ");
                }
                sql.append(" (ITEM_TYPE = :itemTypePhantom) ");
            }

            if(!isNullorEmpty(request.getItemTypeRepair())){
                if(!isNullorEmpty(request.getItemTypeEng()) || !isNullorEmpty(request.getItemTypeManf()) || !isNullorEmpty(request.getItemTypePhantom())){
                    sql.append(" OR ");
                }
                sql.append(" (ITEM_TYPE = :itemTypeRepair) ");
            }

            sql.append(" ) ");
        }

        if(!isNullorEmpty(request.getEndingSerialNumber())){
            if(request.getEndingSerialNumber().contains("_") || request.getEndingSerialNumber().contains("%")){
                sql.append(" AND (ENDING_SERIAL_NUMBER like :endingSerialNumber) ");
            }
            else{
                sql.append(" AND (ENDING_SERIAL_NUMBER = :endingSerialNumber) ");
            }
        }

        if(!isNull(request.getLifeCycleDuration())){
            sql.append(" AND (LIFE_CYCLE_DURATION = :lifeCycleDuration) ");
        }

        if(!isNullorEmpty(request.getTimeControlledItem())){
            sql.append(" AND (TIME_CONTROLLED_ITEM = :timeControlledItem) ");
        }

        if(!isNullorEmpty(request.getSoftwareRequired())){
            sql.append(" AND (SOFTWARE_REQUIRED = :softwareRequired) ");
        }

        if(!isNullorEmpty(request.getHazmatControlled())){
            sql.append(" AND (HAZMAT_CONTROLLED = :hazmatControlled) ");
        }

        if(!isNullorEmpty(request.getMsdsNumber())){
            if(request.getMsdsNumber().contains("_") || request.getMsdsNumber().contains("%")){
                sql.append(" AND (MSDS_NUMBER like :msdsNumber) ");
            }
            else{
                sql.append(" AND (MSDS_NUMBER = :msdsNumber) ");
            }
        }

        if(!isNullorEmpty(request.getNationalStockNumber())){
            if(request.getNationalStockNumber().contains("_") || request.getNationalStockNumber().contains("%")){
                sql.append(" AND (NATIONAL_STOCK_NUMBER like :nationalStockNumber) ");
            }
            else{
                sql.append(" AND (NATIONAL_STOCK_NUMBER = :nationalStockNumber) ");
            }
        }

        if(!isNullorEmpty(request.getPartIsOnHold())){
            sql.append(" AND (PART_IS_ON_HOLD = :partIsOnHold) ");
        }

        if(!isNullorEmpty(request.getCotsItem())){
            sql.append(" AND (COTS_ITEM = :cotsItem) ");
        }

        if(!isNullorEmpty(request.getLineReplaceableUnit())){
            sql.append(" AND (LINE_REPLACEABLE_UNIT = :lineRelaceableUnit) ");
        }

        if(!isNullorEmpty(request.getSupplierPartNumber()) || !isNullorEmpty(request.getMfgPartNumber())){
            sql.append(" AND G_ITEM_MASTER.PART_NUMBER IN\n" +
                    "  (SELECT PART_NUMBER\n" +
                    "   FROM G_ALT_ITEM\n" +
                    "      WHERE (BUSINESS_UNIT IN (:businessUnitList))\n" +
                    "        AND (R_STATUS = 'A') \n ");
            if(!isNullorEmpty(request.getSupplierPartNumber())){
                if(request.getSupplierPartNumber().contains("%") || request.getSupplierPartNumber().contains("_")){
                    sql.append(" AND (SUPPLIER_PART_NUMBER like :supplierPartNumber)\n");
                }
                else{
                    sql.append(" AND (SUPPLIER_PART_NUMBER = :supplierPartNumber)\n");
                }
            }

            if(!isNullorEmpty(request.getMfgPartNumber())){
                if(request.getMfgPartNumber().contains("%") || request.getMfgPartNumber().contains("_")){
                    sql.append(" AND (MFG_PART_NUMBER like :mfgPartNumber)\n");
                }
                else{
                    sql.append(" AND (MFG_PART_NUMBER = :mfgPartNumber)\n");
                }
            }
            sql.append(")\n");
        }

        if(!isNullorEmpty(request.getEndUsePartModelNumberLoginId()) || !isNullorEmpty(request.getEmailReceipt())){
            sql.append(" AND MODEL_NUMBER IN (SELECT MODEL_NUMBER FROM G_MODEL_TO_LOGINID_REL WHERE BUSINESS_UNIT IN (:businessUnitList) \n");
            if(!isNullorEmpty(request.getEndUsePartModelNumberLoginId())){
                if(request.getEndUsePartModelNumberLoginId().contains("%") || request.getEndUsePartModelNumberLoginId().contains("_")){
                    sql.append(" AND (LOGINID like :endUsePartModelNumberLoginId)\n");
                }
                else{
                    sql.append(" AND (LOGINID = :endUsePartModelNumberLoginId)\n");
                }
            }

            if(!isNullorEmpty(request.getEmailReceipt())){
                sql.append(" AND (EMAIL_RECIPIENT = :emailRecipient)\n");
            }

            sql.append(" ) ");
        }
        if(!isNullorEmpty(request.getTemperatureControlledItem())){
            sql.append(" AND (TEMPERATURE_CONTROLLED_ITEM = :temperatureControlledItem)\n");
        }

        if(!isNullorEmpty(request.getCureType())){
            sql.append(" AND (CURE_TYPE = :cureType)\n");
        }

        if(!isNullorEmpty(request.getRiPlanningRequired())){
            sql.append(" AND (RI_PLANNING_REQUIRED = :riPlanningRequired)\n");
        }

        if(!isNull(request.getShelfLifeWip())) {
            sql.append(" AND (SHELF_LIFE_DAYS_WIP = :shelfLifeWip)\n");
        }

        if(!isNull(request.getRoomLifeMinutes())) {
            sql.append(" AND (ROOM_LIFE_MINUTES = :roomLifeMinutes)\n");
        }

        if(!isNull(request.getCoolerLifeMinutes())) {
            sql.append(" AND (COOLER_LIFE_MINUTES = :coolerLifeMinutes)\n");
        }

        if(!isNull(request.getRequalificationLimit())) {
            sql.append(" AND (REQUALIFICATION_LIMIT = :requalificationLimit)\n");
        }

        if(!isNull(request.getRouteNumber())) {
            sql.append(" AND (ROUTE_NUMBER = :routeNumber)\n");
        }

        if (!isNull(request.getPartStdCost())) {
            sql.append(" AND (PART_STD_COST = :partStdCost)\n");
        }

        if (!isNullorEmpty(request.getUnitOfMeasure())) {
            if (request.getUnitOfMeasure().contains("_") || request.getUnitOfMeasure().contains("%")) {
                sql.append(" AND (UNIT_OF_MEASURE like :unitOfMeasure)\n");
            } else {
                sql.append(" AND (UNIT_OF_MEASURE = :unitOfMeasure)\n");
            }
        }

        if(!isNullorEmpty(request.getIntervalControlledItem())){
            sql.append(" AND (INTERVAL_CONTROLLED_ITEM = :intervalControlledItem) ");
        }

        if(!isNullorEmpty(request.getAvailableForMtbfReporting())){
            sql.append(" AND (AVAILABLE_FOR_MTBF_REPORTING = :availableForMtbfReporting) ");
        }

        if(!isNull(request.getMatHandlingLifeMinutes())) {
            sql.append(" AND (MAT_HANDLING_LIFE_MINUTES = :matHandlingLifeMinutes)\n");
        }

        if(!isNullorEmpty(request.getSegmentName())){
            if(request.getSegmentName().contains("_") || request.getSegmentName().contains("%")){
                sql.append(" AND (G_UI_ELEMENTS.LABEL like :segmentName) ");
            }
            else{
                sql.append(" AND (G_UI_ELEMENTS.LABEL = :segmentName) ");
            }
        }

        if(!isNull(request.getHandlingLifeMinutes())) {
            sql.append(" AND (G_ITEM_MASTER_EXT.HANDLING_LIFE_MINUTES = :handlingLifeMinutes)\n");
        }

        if(!isNull(request.getStorageLifeDays())) {
            sql.append(" AND (G_ITEM_MASTER_EXT.STORAGE_LIFE_DAYS = :storageLifeDays)\n");
        }

        if(!isNullorEmpty(request.getPartType())){
            sql.append(" AND (PART_TYPE = :partType) ");
        }

        if(!filterString.isEmpty()){
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }

        sql.append("AND (\n" +
                "    -- If export control is inactive or null, check proprietary status\n" +
                "    CASE \n" +
                "        WHEN NOT EXISTS (SELECT 1 FROM ExportControlActive) THEN \n" +
                "            CASE \n" +
                "                -- Check proprietary status\n" +
                "                WHEN IMI.PROPRIETARY = 'T' THEN\n" +
                "                    -- Check if user is allowed to view proprietary attachments\n" +
                "                    CASE \n" +
                "                        WHEN EXISTS (\n" +
                "                            SELECT 1 \n" +
                "                            FROM SecurityGroupInfo "+lockString+" \n" +
                "                            WHERE ALLOW_PROPRIETARY_ATTACHMENTS = 'T'\n" +
                "                        ) THEN 0 -- Not restricted if allowed\n" +
                "                        ELSE 1 -- Restricted if not allowed\n" +
                "                    END\n" +
                "                ELSE 0 -- Not restricted if not proprietary\n" +
                "            END\n" +
                "        ELSE 0 -- If export control is active, no restriction applied in this part\n" +
                "    END = 0 -- Only allow if part is not restricted\n" +
                ")");
        sql.append(" AND (\n" +
                "        CASE\n" +
                "            -- Check if export control is active\n" +
                "            WHEN ECA.ACTIVATE_EXPORT_CONTROL = 1 THEN\n" +
                "                CASE\n" +
                "                    -- Item Master has Country Code\n" +
                "                    WHEN IMI.HAS_COUNTRY_CODE = 1 THEN\n" +
                "                        CASE\n" +
                "\t                        \n" +
                "                            -- Login ID / Country Match\n" +
                "\t                               WHEN IMI.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+") THEN\n" +
                "\t\t                                CASE\n" +
                "\t\t\t                                \n" +
                "\t\t\t                             --Item Master is Proprietary    \n" +
                "\t\t                                 WHEN IMI.PROPRIETARY ='T' THEN\n" +
                "                        \t\t\t\t\tCASE\n" +
                "\t\t                                    -- Export License Relation exists\n" +
                "\t\t\t\t                                    WHEN EXISTS (\n" +
                "\t\t\t\t                                        SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL "+lockString+"\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+"))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = IMI.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = IMI.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )\n" +
                "\t\t\t\t                                    ) THEN 1 -- Show Part\n" +
                "\t\t\t\t                                    ELSE 0 -- Do Not Show Part\n" +
                "\t\t\t\t                                \tEND\n" +
                "\t\t\t\t                             ELSE 1 -- Show Part\n" +
                "\t\t\t\t                             END\n" +
                "\t\t                            -- Login ID / Country Do Not Match, Do Not Show Part\n" +
                "\t\t                             ELSE \n" +
                "\t\t                             \tCASE \n" +
                "\t\t                             \t\t WHEN EXISTS (\n" +
                "\t\t\t\t                                         SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL "+lockString+"\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+"))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = IMI.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = IMI.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )\n" +
                "\t\t\t\t                                    ) THEN 1 -- Show Part\n" +
                "\t\t\t\t                              ELSE 0 -- Do Not Show Part\n" +
                "\t\t                             \tEND\t\n" +
                "\t\t                          END\n" +
                "                    -- Item Master does not have Country Code\n" +
                "                    ELSE\n" +
                "                        CASE\n" +
                "                            -- Item Master Proprietary / Restricted = On\n" +
                "                            WHEN IMI.PROPRIETARY = 'T' THEN\n" +
                "                                CASE\n" +
                "                                    -- Security Group Proprietary On\n" +
                "                                    WHEN EXISTS (  SELECT 1 \n" +
                "\t\t\t\t                                        FROM ExportLicenses EL "+lockString+"\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = 'admin' OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM LoginCountryCodes "+lockString+"))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = IMI.COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = IMI.PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )) THEN 1 -- Show Part\n" +
                "                                    ELSE 0 -- Do Not Show Part\n" +
                "                                END\n" +
                "                            ELSE 1 -- Show Part\n" +
                "                        END\n" +
                "                END\n" +
                "            -- Export control is not active\n" +
                "            ELSE\n" +
                "                CASE\n" +
                "                    -- Item Master Proprietary / Restricted = On\n" +
                "                    WHEN IMI.PROPRIETARY = 'T' THEN\n" +
                "                        CASE\n" +
                "                            -- Security Group Proprietary On\n" +
                "                            WHEN EXISTS (SELECT 1 FROM SecurityGroupInfo "+lockString+" WHERE ALLOW_PROPRIETARY_ATTACHMENTS = 1) THEN 1 -- Show Part\n" +
                "                            ELSE 0 -- Do Not Show Part\n" +
                "                        END\n" +
                "                    ELSE 1 -- Show Part\n" +
                "                END\n" +
                "        END\n" +
                "    ) = 1 -- Only show rows where the par\n"+
                "),");

        sql.append("CountCTE AS (\n" +
                "    SELECT COUNT(*) AS TotalCount\n" +
                "    FROM FinalResults "+lockString+"\n" +
                "),\n");

        sql.append("PaginatedResults AS (\n" +
                "    SELECT *\n" +
                "    FROM FinalResults "+lockString+"\n" +
                ")");

        sql.append("SELECT \n" +
                "    PR.*,  -- Select all columns from PaginatedResults\n" +
                "    CC.TotalCount  -- Add the TotalCount column to each row\n" +
                "FROM \n" +
                "    PaginatedResults PR "+lockString+"\n" +
                "CROSS JOIN \n" +
                "    CountCTE CC "+lockString+"\n");

        if (sortSelector.isEmpty()) {
            sql.append(" ORDER BY PR.PART_NUMBER \n ");
        }else if(!sortSelector.isEmpty()){
            Map<String, String> columnInfo = ItemMasterListColumns.getMappedColumn(sortSelector);
            if(columnInfo.containsKey("columnName1") && !columnInfo.containsKey("columnName2"))
            {
                sql.append("ORDER BY PR."+columnInfo.get("columnName1")+" "+sortOrder);
            }else if ((columnInfo.containsKey("columnName1") && columnInfo.containsKey("columnName2")) ||
                    (columnInfo.containsKey("aliasName1") && columnInfo.containsKey("aliasName2"))){
                if(columnInfo.containsKey("dbName") && columnInfo.get("dbName").startsWith("AC_IDS"))
                {
                    sql.append("ORDER BY CONCAT(COALESCE(PR."+columnInfo.get("aliasName1")+", ''), ' ',COALESCE(PR."+columnInfo.get("aliasName2")+", '')) "+sortOrder);
                }else{
                    sql.append("ORDER BY CONCAT(COALESCE(PR."+columnInfo.get("columnName1")+", ''), ' ',COALESCE(PR."+columnInfo.get("columnName2")+", '')) "+sortOrder);
                }
            }
        }


        if(request.getExportingData() != null && !request.getExportingData())
        {
            if (request.getLoadOptions() != null && request.getLoadOptions().size() > 0 && !isNull(request.getLoadOptions().get("skip"))) {
                skipRows = Long.parseLong(request.getLoadOptions().get("skip"));
            }
            sql.append(" OFFSET :skipRows ROWS ");
            if (request.getLoadOptions() != null && request.getLoadOptions().size() > 0 && !isNull(request.getLoadOptions().get("take"))) {
                takeRows = Long.parseLong(request.getLoadOptions().get("take"));
                sql.append(" FETCH NEXT :takeRows ROWS ONLY ");
            }
        }


        Session session = sessionFactory.getCurrentSession();
        System.out.println("Generated SQL: " + sql.toString());
        NativeQuery query = session.createNativeQuery(sql.toString());

        if(!isNullorEmpty(request.getSuppressMatAllocToHost())) {
            query.setParameter("suppressMatAllocToHost",request.getSuppressMatAllocToHost());
        }
        if(!isNullorEmpty(request.getRStatus())){
            query.setParameter("RStatus", request.getRStatus());
        }
        if(!isNullorEmpty(request.getPartNumber())){
            query.setParameter("partNumber", request.getPartNumber());
        }
        if(!isNullorEmpty(request.getPartRevision())){
            query.setParameter("partRevision", request.getPartRevision());
        }
        if(!isNullorEmpty(request.getPartDesc())){
            query.setParameter("partDesc", request.getPartDesc());
        }
        if(!isNullorEmpty(request.getCommRefNum())){
            query.setParameter("commRefNum", request.getCommRefNum());
        }
        if(!isNullorEmpty(request.getClassCode())){
            query.setParameter("classCode", request.getClassCode());
        }
        if(!isNullorEmpty(request.getInvCode())){
            query.setParameter("invCode", request.getInvCode());
        }
        if(!isNullorEmpty(request.getPartGroup())){
            query.setParameter("partGroup", request.getPartGroup());
        }
        if(!isNullorEmpty(request.getFactoryCode())){
            query.setParameter("factoryCode", request.getFactoryCode());
        }
        if(!isNullorEmpty(request.getPartBuyer())){
            query.setParameter("partBuyer", request.getPartBuyer());
        }
        if(!isNullorEmpty(request.getPartPlanner())){
            query.setParameter("partPlanner", request.getPartPlanner());
        }
        if(!isNullorEmpty(request.getProdGroup())){
            query.setParameter("prodGroup", request.getProdGroup());
        }
        if(!isNullorEmpty(request.getProductSubgroup())){
            query.setParameter("prodSubgroup", request.getProductSubgroup());
        }
        if(!isNullorEmpty(request.getRouteCodeSn())){
            query.setParameter("routeCodeSn", request.getRouteCodeSn());
        }
        if(!isNullorEmpty(request.getCountryCode())){
            query.setParameter("countryCode", request.getCountryCode());
        }
        if(!isNull(request.getShelfLife())){
            query.setParameter("shelfLife", request.getShelfLife());
        }
        if(!isNullorEmpty(request.getPatternNumber())){
            query.setParameter("patternNumber", request.getPatternNumber());
        }
        if(!isNullorEmpty(request.getTariffCode())){
            query.setParameter("tariffCode", request.getTariffCode());
        }
        if(!isNullorEmpty(request.getPartCriticalityCode())){
            query.setParameter("partCriticalityCode", request.getPartCriticalityCode());
        }
        if(!isNullorEmpty(request.getMslLevel())){
            query.setParameter("mslLevel", request.getMslLevel());
        }
        if(!isNullorEmpty(request.getWhoModified())){
            query.setParameter("whoModified", request.getWhoModified());
        }
        if(!isNullorEmpty(request.getAllowSnSpecialChars())){
            query.setParameter("allowSnSpecialChars", request.getAllowSnSpecialChars());
        }
        if(!isNullorEmpty(request.getTraceBySerialNumber())){
            query.setParameter("traceBySerialNumber", request.getTraceBySerialNumber());
        }
        if(!isNullorEmpty(request.getTraceByLotCode())){
            query.setParameter("traceByLotCode", request.getTraceByLotCode());
        }
        if(!isNullorEmpty(request.getTraceByDateCode())){
            query.setParameter("traceByDateCode", request.getTraceByDateCode());
        }
        if(!isNullorEmpty(request.getTraceByReceiverNumber())){
            query.setParameter("traceByReceiverNumber", request.getTraceByReceiverNumber());
        }
        if(!isNullorEmpty(request.getTraceByHeatCode())){
            query.setParameter("traceByHeatCode", request.getTraceByHeatCode());
        }
        if(!isNullorEmpty(request.getTraceByTraceCode())){
            query.setParameter("traceByTraceCode", request.getTraceByTraceCode());
        }
        if(!isNullorEmpty(request.getTraceByWorkOrder())){
            query.setParameter("traceByWorkOrder", request.getTraceByWorkOrder());
        }
        if(!isNullorEmpty(request.getTraceByUid())){
            query.setParameter("traceByUid", request.getTraceByUid());
        }
        if(!isNullorEmpty(request.getTraceByInventoryItemNumber())) {
            query.setParameter( "traceByInventoryItemNumber", request.getTraceByInventoryItemNumber());
        }
        if(!isNullorEmpty(request.getModelNumber())){
            query.setParameter("modelNumber", request.getModelNumber());
        }
        if(!isNullorEmpty(request.getDesignAuthority())){
            query.setParameter("designAuthority", request.getDesignAuthority());
        }
        if(!isNullorEmpty(request.getItemBuy())){
            query.setParameter("itemBuy", request.getItemBuy());
        }
        if(!isNullorEmpty(request.getItemMake())){
            query.setParameter("itemMake", request.getItemMake());
        }
        if(!isNullorEmpty(request.getItemCfeGfe())){
            query.setParameter("itemCfeGfe", request.getItemCfeGfe());
        }
        if(!isNullorEmpty(request.getInspRequired())){
            query.setParameter("inspRequired", request.getInspRequired());
        }
        if(!isNullorEmpty(request.getRiPlanningRequired())){
            query.setParameter("riPlanningRequired", request.getRiPlanningRequired());
        }
        if(!isNullorEmpty(request.getAppliesToFracas())){
            query.setParameter("appliesToFracas", request.getAppliesToFracas());
        }
        if(!isNullorEmpty(request.getConfigurationRequired())){
            query.setParameter("configurationRequired", request.getConfigurationRequired());
        }
        if(!isNullorEmpty(request.getPrvntWoCloseOpenIp())){
            query.setParameter("prvntWoCloseOpenIp", request.getPrvntWoCloseOpenIp());
        }
        if(!isNullorEmpty(request.getPrvntWoCloseOpenNc())){
            query.setParameter("prvntWoCloseOpenNc", request.getPrvntWoCloseOpenNc());
        }
        if(!isNullorEmpty(request.getPrvntWoCloseMissingConfig())){
            query.setParameter("prvntWoCloseMissingConfig", request.getPrvntWoCloseMissingConfig());
        }
        if(!isNullorEmpty(request.getPrvntWoCloseIncompConfig())){
            query.setParameter("prvntWoCloseIncompConfig", request.getPrvntWoCloseIncompConfig());
        }
        if(!isNullorEmpty(request.getPrvntWoCloseDeviceConfig())){
            query.setParameter("prvntWoCloseDeviceConfig", request.getPrvntWoCloseDeviceConfig());
        }
        if(!isNullorEmpty(request.getPrvntWoCloseRoutedQty())){
            query.setParameter("prvntWoCloseRoutedQty", request.getPrvntWoCloseRoutedQty());
        }
        if(!isNullorEmpty(request.getProprietary())){
            query.setParameter("proprietary", request.getProprietary());
        }
        if(!isNullorEmpty(request.getStartingSerialNumber())){
            query.setParameter("startingSerialNumber", request.getStartingSerialNumber());
        }
        if(!isNullorEmpty(request.getLastSerialNumberUsed())){
            query.setParameter("lastSerialNumberUsed", request.getLastSerialNumberUsed());
        }
        if(!isNullorEmpty(request.getPartFamily())){
            query.setParameter("partFamily", request.getPartFamily());
        }
        if(!isNullorEmpty(request.getDrawingNumber())){
            query.setParameter("drawingNumber", request.getDrawingNumber());
        }
        if(!isNullorEmpty(request.getPromptCustSnInfo())){
            query.setParameter("promptCustSnInfo", request.getPromptCustSnInfo());
        }
        if(!isNullorEmpty(request.getAllowQtyGreaterThanOne())){
            query.setParameter("allowQtyGreaterThanOne", request.getAllowQtyGreaterThanOne());
        }
        if(!isNullorEmpty(request.getManageByAssetNumber())){
            query.setParameter("manageByAssetNumber", request.getManageByAssetNumber());
        }
        if(!isNullorEmpty(request.getExternallyManaged())){
            query.setParameter("externallyManaged", request.getExternallyManaged());
        }
        if(!isNull(request.getReceivingOpportunityCount())){
            query.setParameter("receivingOpportunityCount", request.getReceivingOpportunityCount());
        }
        if(!isNullorEmpty(request.getAutoGenSnInterface())){
            query.setParameter("autoGenSnInterface", request.getAutoGenSnInterface());
        }
        if(!isNullorEmpty(request.getAutoGenSnOff())){
            query.setParameter("autoGenSnOff", request.getAutoGenSnOff());
        }
        if(!isNullorEmpty(request.getAutoGenSnScreen())){
            query.setParameter("autoGenSnScreen", request.getAutoGenSnScreen());
        }
        if(!isNullorEmpty(request.getSoftwareTypeCsc())){
            query.setParameter("softwareTypeCsc", request.getSoftwareTypeCsc());
        }
        if(!isNullorEmpty(request.getSoftwareTypeCsci())){
            query.setParameter("softwareTypeCsci", request.getSoftwareTypeCsci());
        }
        if(!isNullorEmpty(request.getSoftwareTypeNa())){
            query.setParameter("softwareTypeNa", request.getSoftwareTypeNa());
        }
        if(!isNullorEmpty(request.getItemTypeEng())){
            query.setParameter("itemTypeEng", request.getItemTypeEng());
        }
        if(!isNullorEmpty(request.getItemTypeManf())){
            query.setParameter("itemTypeManf", request.getItemTypeManf());
        }
        if(!isNullorEmpty(request.getItemTypePhantom())){
            query.setParameter("itemTypePhantom", request.getItemTypePhantom());
        }
        if(!isNullorEmpty(request.getItemTypeRepair())){
            query.setParameter("itemTypeRepair", request.getItemTypeRepair());
        }
        if(!isNullorEmpty(request.getEndingSerialNumber())){
            query.setParameter("endingSerialNumber", request.getEndingSerialNumber());
        }
        if(!isNullorEmpty(request.getTraceByShelfLife())){
            query.setParameter("traceByShelfLife", request.getTraceByShelfLife());
        }
        if(!isNull(request.getLifeCycleDuration())){
            query.setParameter("lifeCycleDuration", request.getLifeCycleDuration());
        }
        if(!isNullorEmpty(request.getTimeControlledItem())){
            query.setParameter("timeControlledItem", request.getTimeControlledItem());
        }
        if(!isNullorEmpty(request.getSoftwareRequired())){
            query.setParameter("softwareRequired", request.getSoftwareRequired());
        }
        if(!isNullorEmpty(request.getHazmatControlled())){
            query.setParameter("hazmatControlled", request.getHazmatControlled());
        }
        if(!isNullorEmpty(request.getMsdsNumber())){
            query.setParameter("msdsNumber", request.getMsdsNumber());
        }
        if(!isNullorEmpty(request.getNationalStockNumber())){
            query.setParameter("nationalStockNumber", request.getNationalStockNumber());
        }
        if(!isNullorEmpty(request.getPartIsOnHold())){
            query.setParameter("partIsOnHold", request.getPartIsOnHold());
        }
        if(!isNullorEmpty(request.getCotsItem())){
            query.setParameter("cotsItem", request.getCotsItem());
        }
        if(!isNullorEmpty(request.getLineReplaceableUnit())){
            query.setParameter("lineRelaceableUnit", request.getLineReplaceableUnit());
        }
        if(!isNullorEmpty(request.getSupplierPartNumber())){
            query.setParameter("supplierPartNumber", request.getSupplierPartNumber());
        }
        if(!isNullorEmpty(request.getMfgPartNumber())){
            query.setParameter("mfgPartNumber", request.getMfgPartNumber());
        }
        if(!isNullorEmpty(request.getEndUsePartModelNumberLoginId())){
            query.setParameter("endUsePartModelNumberLoginId", request.getEndUsePartModelNumberLoginId());
        }
        if(!isNullorEmpty(request.getEmailReceipt())){
            query.setParameter("emailRecipient", request.getEmailReceipt());
        }
        if(request.getDateModifiedFrom() != null){
            query.setParameter( "dateModifiedFrom", request.getDateModifiedFrom());
        }
        if(request.getDateModifiedTo() != null){
            query.setParameter( "dateModifiedTo",  dateUtils.addDay(request.getDateModifiedTo(), 1));
        }

        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(request.getTemperatureControlledItem())){
            query.setParameter( "temperatureControlledItem",  request.getTemperatureControlledItem());
        }

        if(!isNullorEmpty(request.getCureType())){
            query.setParameter( "cureType",  request.getCureType());
        }

        if(!isNull(request.getShelfLifeWip())) {
            query.setParameter( "shelfLifeWip",  request.getShelfLifeWip());
        }

        if(!isNull(request.getRoomLifeMinutes())) {
            query.setParameter( "roomLifeMinutes",  request.getRoomLifeMinutes());
        }

        if(!isNull(request.getCoolerLifeMinutes())) {
            query.setParameter( "coolerLifeMinutes",  request.getCoolerLifeMinutes());
        }

        if(!isNull(request.getRequalificationLimit())) {
            query.setParameter( "requalificationLimit",  request.getRequalificationLimit());
        }

        if(!isNull(request.getRouteNumber())) {
            query.setParameter( "routeNumber",  request.getRouteNumber());
        }

        if (!isNull(request.getPartStdCost())) {
            query.setParameter( "partStdCost",  request.getPartStdCost());
        }

        if (!isNullorEmpty(request.getUnitOfMeasure())) {
            query.setParameter( "unitOfMeasure",  request.getUnitOfMeasure());
        }

        if(!isNullorEmpty(request.getIntervalControlledItem())){
            query.setParameter( "intervalControlledItem", request.getIntervalControlledItem());
        }

        if(!isNullorEmpty(request.getAvailableForMtbfReporting())){
            query.setParameter( "availableForMtbfReporting", request.getAvailableForMtbfReporting());
        }

        if(!isNull(request.getMatHandlingLifeMinutes())) {
            query.setParameter( "matHandlingLifeMinutes",  request.getMatHandlingLifeMinutes());
        }

        if(!isNullorEmpty(request.getSegmentName())){
            query.setParameter( "segmentName", request.getSegmentName());
        }

        if(!isNull(request.getHandlingLifeMinutes())) {
            query.setParameter( "handlingLifeMinutes",  request.getHandlingLifeMinutes());
        }

        if(!isNull(request.getStorageLifeDays())) {
            query.setParameter( "storageLifeDays",  request.getStorageLifeDays());
        }

        if(!isNullorEmpty(request.getPartType())) {
            query.setParameter("partType", request.getPartType());
        }

//        query.setParameter("rStatus", request.getrStatus());

        query.setParameter("loginId", loginId);

        if(request.getExportingData() != null && !request.getExportingData())
        {
            query.setParameter("skipRows", skipRows);
            if(takeRows != null && takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }

        List<Object[]> resultList = query.list();

        List<GetItemMasterQueryResponseObject> itemMasterList = new ArrayList<>();
        for(Object[] element: resultList){
            GetItemMasterQueryResponseObject record = new GetItemMasterQueryResponseObject(element);
            itemMasterList.add(record);
            totalCount = ((Number) element[element.length-1]).longValue();
        }

        resultMap.put(totalCount, itemMasterList);
        return resultMap;
    }

    private String parseFilterOptionsToSqlString(JsonNode filterOptions) {
        if (filterOptions.isArray() && filterOptions.size() == 3 && filterOptions.get(1).isTextual() &&  isComparisonOperator(filterOptions.get(1).asText())) {
            StringBuilder dbColumnInfo = new StringBuilder();
            StringBuilder dbColumnInfo1 = new StringBuilder();
            StringBuilder baseResultInfo = new StringBuilder();
            String column = filterOptions.get(0).asText();
            String operator = filterOptions.get(1).asText();
            String value = "";
            String[] splitValue = null;

            Map<String, String> mappedColumn = ItemMasterListColumns.getMappedColumn(column);


            if(mappedColumn.containsKey("dbName") && mappedColumn.get("dbName").startsWith("AC_IDS")){

                dbColumnInfo.append("CONCAT(COALESCE("+mappedColumn.get("dbName")+"."+mappedColumn.get("columnName1")+", ''), ' ',COALESCE("+mappedColumn.get("dbName")+"."+mappedColumn.get("columnName2")+", ''))");
            }else if(mappedColumn.containsKey("dbName") && mappedColumn.containsKey("columnName1") && !mappedColumn.containsKey("columnName2")) {
                dbColumnInfo.append(mappedColumn.get("dbName"));
                dbColumnInfo.append(".");
                dbColumnInfo.append(mappedColumn.get("columnName1"));
            }

            // Handle numbers and strings
            if (filterOptions.get(2).isNumber()) {
                if("contains".equals(operator)){
                    value = "'%" + filterOptions.get(2).asText() + "%'";
                }else{
                    value = filterOptions.get(2).asText();
                }
            } else {
                if("contains".equals(operator)){
                    value = "'%" + filterOptions.get(2).asText() + "%'";
                }else{
                    value = "'" + filterOptions.get(2).asText() + "'";
                }
            }

            if ("contains".equals(operator)) {
                baseResultInfo.append(dbColumnInfo + " " + "LIKE" + " " + value);
            }else{
                baseResultInfo.append(dbColumnInfo + " " + operator + " " + value);
            }

            return baseResultInfo.toString();
        }
        StringBuilder filterString = new StringBuilder();

        for (int i = 0; i < filterOptions.size(); i++) {
            JsonNode element = filterOptions.get(i);

            if (element.isTextual() && isLogicalOperator(element.asText())) {
                // Logical operator (and/or)
                filterString.append(" ").append(element.asText().toUpperCase()).append(" ");
            } else if (element.isArray()) {
                // Recursively handle nested arrays
                filterString.append("(").append(parseFilterOptionsToSqlString(element)).append(")");
            }
        }

        return filterString.toString();
    }

    private static boolean isComparisonOperator(String operator) {
        return operator.equals("=") || operator.equals("<") || operator.equals(">") || operator.equals("<=") || operator.equals(">=") || operator.equals("<>") || operator.equals("contains");
    }

    private static boolean isLogicalOperator(String operator) {
        return operator.equalsIgnoreCase("and") || operator.equalsIgnoreCase("or");
    }

}
