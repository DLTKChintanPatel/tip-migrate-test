// LINT_TAG E9379E6C06A82E2E8E7A68768680B417659B0DC381EDA86C1501443ACA3F4B58
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.AssociatedInventoryRecordDTO;
import com.tiptech.tipqadatamodel.dto.AssociatedInventoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DuplicateInventoryForSingleUseItemNumberResultDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.RequalificationDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.RequalificationDataResponseDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.SfeMaterialAllocationDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryFindFormQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryListFindFormRecordDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartDataDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPartResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryPoValidationDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryRecordDTO;
import com.tiptech.tipqadatamodel.dto.ViewAllocationDTO;
import com.tiptech.tipqadatamodel.dto.ViewTransactionDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Predicate;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

/**
 *
 * @author rafiul
 */
@Repository(value = "TcmInventoryDAO")
public class TcmInventoryDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    private String getSupplierSiteCodeQuery() {
        StringBuilder query = new StringBuilder();

        query.append("   CASE\n")
            .append("      WHEN TCM_INVENTORY.RECEIVER_NUMBER IS NOT NULL THEN RI_RECORD.SUPPLIER\n")
            .append("      ELSE RI_PO_LINE_ITEM.SUPPLIER\n")
            .append("   END AS SUPPLIER, \n")
            .append("   CASE\n")
            .append("      WHEN TCM_INVENTORY.RECEIVER_NUMBER IS NOT NULL THEN RI_RECORD.SITE_CODE\n")
            .append("      ELSE RI_PO_LINE_ITEM.SITE_CODE\n")
            .append("   END AS SITE_CODE, \n");

        return query.toString();
    }

    @Transactional
    public List<TCMInventoryRecordDTO> queryTcmInventoryList(List<String> buList, QueryOptionsDTO qOptions, String businessUnit, String rStatus,
                                                             String containerOpened, int limit, Map<String, Set<String>> supplierSiteCodeMap, boolean activeBySiteCode) throws Exception {
        List<SelectDTO> selects = qOptions.getSelects();
        StringBuilder sql = new StringBuilder(6144);

        sql.append("SELECT TCM_INVENTORY.INVENTORY_ITEM_NUMBER, \n");
        sql.append("	TCM_INVENTORY.LOT_CODE, \n");
        sql.append("	TCM_INVENTORY.CONTAINER, \n");
        sql.append("	TCM_INVENTORY.INVENTORY_STATUS, \n");
        sql.append("	TCM_INVENTORY.TOOL_NUM, \n");
        sql.append("	TCM_INVENTORY.PO_NUMBER, \n");
        sql.append("	TCM_INVENTORY.DATE_OF_INVENTORY, \n");
        sql.append("	TCM_INVENTORY.RECEIVED_BY, \n");
        sql.append("	TCM_INVENTORY.REQUALIFICATION_LIMIT, \n");
        sql.append("	TCM_INVENTORY.REQUALIFICATION_PERFORMED, \n");
        sql.append("	TCM_INVENTORY.COMMENT_MTSN, \n");
        sql.append("	TCM_INVENTORY.REVISION, \n");
        sql.append("	TCM_INVENTORY.REVISED_BY, \n");
        sql.append("	TCM_INVENTORY.DATE_REVISED, \n");
        sql.append("	TCM_INVENTORY.RECEIVER_DISPOSITION, \n");
        sql.append("	TCM_INVENTORY.CERTIFICATE_NUMBER, \n");
        sql.append("	TCM_INVENTORY.PRE_RELEASE_NUMBER, \n");
        sql.append("	TCM_INVENTORY.R_STATUS, \n");
        sql.append("	TCM_INVENTORY.BUSINESS_UNIT, \n");
        sql.append("	TCM_INVENTORY.PART_NUMBER, \n");
        sql.append("	TCM_INVENTORY.PART_BUYER, \n");
        sql.append("	COALESCE(G_ITEM_MASTER.PART_DESC,G_ITEM_MASTER.PART_DESC2) as PART_DESC, \n");
        sql.append("	TCM_INVENTORY.PART_PLANNER, \n");
        sql.append("    TCM_INVENTORY.INSPECTED_BY, \n");
        sql.append("    TCM_INVENTORY.RECEIVER_NUMBER, \n");
        sql.append(getSupplierSiteCodeQuery());
        sql.append("    TCM_INVENTORY.PO_RELEASE_NUM, \n");
        sql.append("    TCM_INVENTORY.PO_LINE, \n");
        sql.append("    G_ITEM_MASTER.SHELF_LIFE, \n");
        sql.append("    TCM_INVENTORY.TCM_INVENTORY_PK, \n");
        sql.append("    G_VENDOR.V_NAME, \n");
        sql.append("    TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, \n");
        sql.append("    TCM_INVENTORY.MSDS_NUMBER, \n");
        sql.append("    TCM_INVENTORY.MSL_LEVEL, \n");
        sql.append("    TCM_INVENTORY.DATE_RECEIVER_COMPLETED, \n");
        sql.append("    TCM_INVENTORY.REMAINING_ROOM_MINUTES, \n");
        sql.append("    TCM_INVENTORY.SHELF_LIFE_WARNING_DAYS, \n");
        sql.append("    TCM_INVENTORY.ROOM_LIFE_MINUTES, \n");
        sql.append("    TCM_INVENTORY.ROOM_LIFE_WARNING_MINUTES, \n");
        sql.append("    TCM_INVENTORY.ATTACHMENT_GRP, \n");
        sql.append("    TCM_INVENTORY.WORK_ORDER, \n");
        sql.append("    TCM_INVENTORY.DATE_CONTAINER_OPENED, \n");
        sql.append("    TCM_INVENTORY.CONTAINER_OPENED, \n");
        sql.append("    G_WORK_ORDERS.PROJECT, \n");
        sql.append("    G_WORK_ORDERS.CUSTOMER_ID, \n");
        sql.append("    G_ITEM_MASTER_EXT.CURE_TYPE, \n");
        sql.append("    TCM_INV_STAT.STATUS, \n");
        sql.append("    TCM_INVENTORY.SHELF_LIFE_DAYS_WIP, \n");
        sql.append("    TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE, \n");
        sql.append("    TCM_INVENTORY.MANUFACTURE_DATE, \n");
        sql.append("    G_ITEM_MASTER_EXT.REQUIRE_MANUFACTURE_DATE, \n");
        sql.append("    G_ITEM_MASTER_EXT.WARN_DAYS_PAST_MANUFACTURE, \n");
        sql.append("    TCM_INVENTORY.LIFE_LIMIT_EXP_DATE, \n");
        sql.append("    TCM_INVENTORY.LIFE_LIMIT_DAYS, \n");
        sql.append("    TCM_INVENTORY.STOCK_ROOM_LOCATION, \n");
        sql.append("    TCM_INVENTORY.TRANSACTION_SN, \n");
        sql.append("    TCM_INVENTORY.COOLER_LIFE_MINUTES, \n");
        sql.append("    TCM_INVENTORY.COOLER_LIFE_WARNING_MINUTES, \n");
        sql.append("    TCM_INVENTORY.LOCATION_CODE, \n");
        sql.append("    TCM_INVENTORY.INITIAL_CONTAINER_QTY, \n");
        sql.append("    G_ITEM_MASTER.UNIT_OF_MEASURE, \n");
        sql.append("    RI_RECORD.PURCHASING_UOM, \n");
        sql.append("    RI_TRANSACT.QTY_SN, \n");
        sql.append("    RI_RECORD.RISN, \n");
        sql.append("    G_WORK_ORDERS.ORDER_QTY, \n");
        sql.append("    TCM_INVENTORY.PARENT_INVENTORY_ITEM_NUMBER, \n");
        sql.append("    RI_RECORD.LOT_QTY, \n");
        sql.append("    TCM_INVENTORY.SHELF_LIFE_CALC_DATE_TYPE, \n");
        sql.append("    TCM_INVENTORY.REMAINING_CONTAINER_QTY, \n");
        sql.append("    TCM_INVENTORY.STORAGE_LIFE_DAYS, \n");
        sql.append("    TCM_INVENTORY.STORAGE_LIFE_EXPIRATION_DATE, \n");
        sql.append("    TCM_INVENTORY.HANDLING_LIFE_MINUTES, \n");
        sql.append("    TCM_INVENTORY.HANDLING_LIFE_WARNING_MINUTES, \n");
        sql.append("    TCM_INVENTORY.REMAINING_HANDLING_LIFE_MINUTES, \n");
        sql.append("    RI_RECORD.DATE_REC, \n");
        sql.append("    TCM_INVENTORY.STAGING_LIFE_MINUTES, \n");
        sql.append("    TCM_INVENTORY.ACCUMULATED_TIME \n");

        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM TCM_INVENTORY \n");
        if(!isNull(supplierSiteCodeMap) && supplierSiteCodeMap.keySet().size() > 0) {
            sql.append("JOIN RI_PO_LINE_ITEM ON TCM_INVENTORY.PO_NUMBER = RI_PO_LINE_ITEM.PO_NUMBER AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :buList ) ");
            sql.append(" AND TCM_INVENTORY.PO_RELEASE_NUM = RI_PO_LINE_ITEM.RELEASE_NUM AND TCM_INVENTORY.PO_LINE = RI_PO_LINE_ITEM.PO_LINE \n");
        } else {
            sql.append("LEFT JOIN RI_PO_LINE_ITEM ON TCM_INVENTORY.PO_NUMBER = RI_PO_LINE_ITEM.PO_NUMBER ");
            sql.append(" AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :buList ) AND TCM_INVENTORY.PO_RELEASE_NUM = RI_PO_LINE_ITEM.RELEASE_NUM AND TCM_INVENTORY.PO_LINE = RI_PO_LINE_ITEM.PO_LINE \n");
        }
        sql.append("LEFT JOIN G_WORK_ORDERS ON G_WORK_ORDERS.WORK_ORDER = TCM_INVENTORY.WORK_ORDER AND G_WORK_ORDERS.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = TCM_INVENTORY.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN G_VENDOR ON G_VENDOR.V_NUMBER = RI_PO_LINE_ITEM.SUPPLIER AND G_VENDOR.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN G_ITEM_MASTER_EXT ON G_ITEM_MASTER.G_ITEM_MASTER_PK = G_ITEM_MASTER_EXT.G_ITEM_MASTER_PK \n");
        sql.append("LEFT JOIN TCM_INV_STAT ON TCM_INV_STAT.INVENTORY_STATUS = TCM_INVENTORY.INVENTORY_STATUS AND TCM_INV_STAT.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN RI_RECORD ON RI_RECORD.RECEIVER_NUM = TCM_INVENTORY.RECEIVER_NUMBER AND RI_RECORD.BUSINESS_UNIT  = TCM_INVENTORY.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN RI_TRANSACT ON RI_TRANSACT.RECEIVER_NUM = TCM_INVENTORY.RECEIVER_NUMBER AND RI_TRANSACT.INVENTORY_ITEM_NUMBER  = TCM_INVENTORY.INVENTORY_ITEM_NUMBER \n");
        sql.append(" AND RI_TRANSACT.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT \n");

        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }

        sql.append("WHERE TCM_INVENTORY.R_STATUS = :rStatus \n");
        sql.append("  AND TCM_INVENTORY.BUSINESS_UNIT = :busUnit \n");

        if(containerOpened == "true") {
            sql.append("  AND TCM_INVENTORY.CONTAINER_OPENED = 'T' \n");
        } else if(containerOpened == "false") {
            sql.append("  AND TCM_INVENTORY.CONTAINER_OPENED = 'F' \n");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "RI_PO_LINE_ITEM", "SUPPLIER", "SITE_CODE", activeBySiteCode));

        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("busUnit", businessUnit);
        query.setParameter("rStatus", rStatus);
        query.setParameterList("buList", buList);
        if (limit > 0) {
            query.setMaxResults(limit);
        }
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        List<Object[]> queryResponse = query.list();

        List<TCMInventoryRecordDTO> results = new ArrayList<>();

        for(Object item[] : queryResponse) {
            TCMInventoryRecordDTO inventory = new TCMInventoryRecordDTO();
            inventory.setInventoryItemNumber((String) item[0]);
            inventory.setLotCode((String) item[1]);
            inventory.setContainer((String) item[2]);
            inventory.setInventoryStatus((String) item[3]);
            inventory.setToolNum((String) item[4]);
            inventory.setPoNumber((String) item[5]);
            inventory.setDateOfInventory((item[6] != null) ? (Date)item[6] : null);
            inventory.setReceivedBy((String) item[7]);
            if(item[8] != null) {
                inventory.setRequalificationLimit(((BigDecimal) item[8]).longValue());
            }
            if(item[9] != null) {
                inventory.setRequalificationPerformed(((BigDecimal) item[9]).longValue());
            }
            if(item[10] != null) {
                inventory.setCommentMtsn(((BigDecimal) item[10]).longValue());
            }
            if(item[11] != null) {
                inventory.setRevision(((BigDecimal) item[11]).longValue());
            }
            inventory.setRevisedBy((String) item[12]);
            inventory.setDateRevised((item[13] != null) ? (Date)item[13] : null);
            inventory.setReceiverDisposition((String) item[14]);
            inventory.setCertificateNumber((String) item[15]);
            inventory.setPreReleaseNumber((String) item[16]);
            inventory.setrStatus((String) item[17]);
            inventory.setBusinessUnit((String) item[18]);
            inventory.setPartNumber((String) item[19]);
            inventory.setPartBuyer((String) item[20]);
            inventory.setPartDesc((String) item[21]);
            inventory.setPartPlanner((String) item[22]);
            inventory.setInspectedBy((String) item[23]);
            inventory.setReceiverNumber((String) item[24]);
            inventory.setSupplier((String) item[25]);
            inventory.setSiteCode((String) item[26]);
            if(item[27] != null) {
                inventory.setPoReleaseNum(((BigDecimal) item[27]).longValue());
            }
            if(item[28] != null) {
                inventory.setPoLine(((BigDecimal) item[28]).longValue());
            }
            if(item[29] != null) {
                inventory.setShelfLife(((BigDecimal) item[29]).longValue());
            }
            inventory.setTcmInventoryPk(item[30] != null ? ((BigDecimal) item[30]).longValue() : null);
            inventory.setSupplierName((String) item[31]);
            inventory.setShelfLifeExpirationDate((item[32] != null) ? (Date)item[32] : null);
            inventory.setMsdsNumber((String) item[33]);
            inventory.setMslLevel((String) item[34]);
            inventory.setDateReceiverCompleted((item[35] != null) ? (Date)item[35] : null);
            if(item[36] != null) {
                inventory.setRemainingRoomMinutes(((BigDecimal) item[36]).longValue());
            }
            if(item[37] != null) {
                inventory.setShelfLifeWarningDays(((BigDecimal) item[37]).longValue());
            }
            if(item[38] != null) {
                inventory.setRoomLifeMinutes(((BigDecimal) item[38]).longValue());
            }
            if(item[39] != null) {
                inventory.setRoomLifeWarningMinutes(((BigDecimal) item[39]).longValue());
            }
            if(item[40] != null) {
                inventory.setAttachmentGrp(((BigDecimal) item[40]).longValue());
            }

            inventory.setWorkOrder((String) item[41]);
            inventory.setDateContainerOpened((item[42] != null) ? (Date)item[42] : null);
            inventory.setContainerOpened((String) item[43]);
            inventory.setProject((String) item[44]);
            inventory.setCustomerId((String) item[45]);
            inventory.setCureType((String) item[46]);
            inventory.setStatusType((String) item[47]);
            if(item[48] != null) {
                inventory.setShelfLifeDaysWip(((BigDecimal) item[48]).longValue());
            }
            inventory.setShelfLifeWipExpirationDate((item[49] != null) ? (Date)item[49] : null);
            if(item[50] != null) {
                inventory.setManufactureDate((Date) item[50]);
            }
            inventory.setRequireManufactureDate((String) item[51]);
            if(item[53] != null) {
                inventory.setLifeLimitExpDate((Date) item[53]);
            }
            if(item[54] != null) {
                inventory.setLifeLimitDays(((BigDecimal) item[54]).longValue());
            }
            inventory.setStockRoomLocation((String)item[55]);
            if(item[56] != null) {
                inventory.setTransactionSn(((BigDecimal) item[56]).longValue());
            }
            if(item[57] != null) {
                inventory.setCoolerLifeMinutes(((BigDecimal) item[57]).longValue());
            }
            if(item[58] != null) {
                inventory.setCoolerLifeWarningMinutes(((BigDecimal) item[58]).longValue());
            }
	        if(item[59] != null) {
                inventory.setLocationCode((String) item[59]);
            }
            if(item[60] != null) {
                inventory.setInitialContainerQty(((BigDecimal) item[60]));
            }
            inventory.setItemMasterUom((String) item[61]);
            inventory.setPurchasingUom((String) item[62]);
            if(item[63] != null) {
                inventory.setReceiverQuantity((BigDecimal) item[63]);
            }
            if(item[64] != null) {
                inventory.setRisn(((BigDecimal)item[64]).longValue());
            }
            if (item[65] != null) {
                inventory.setWorkOrderQty(BigDecimal.valueOf(((Number) item[65]).longValue()));
            }
            if (item[66] != null) {
                inventory.setParentInventoryItemNumber((String) item[66]);
            }
            inventory.setReceiverQuantity((BigDecimal) item[67]);
            inventory.setShelfLifeCalcDateType((String) item[68]);
            inventory.setRemainingContainerQty(((BigDecimal) item[69]));
            inventory.setStorageLifeDays(item[70] != null ? ((BigDecimal) item[70]).longValue() : 0L);
            inventory.setStorageLifeExpirationDate((item[71] != null) ? (Date)item[71] : null);
            inventory.setHandlingLifeMinutes(item[72] != null ? ((BigDecimal) item[72]).longValue() : 0L);
            inventory.setHandlingLifeWarningMinutes(item[73] != null ? ((BigDecimal) item[73]).longValue() : 0L);
            inventory.setRemainingHandlingLifeMinutes(item[74] != null ? ((BigDecimal) item[74]).longValue() : 0L);
            inventory.setDateOfReceiver((item[75] != null) ? (Date)item[75] : null);
            inventory.setStagingLifeMinutes(item[76] != null ? ((BigDecimal) item[76]).longValue() : null);
            inventory.setAccumulatedTime(item[77] != null ? ((BigDecimal) item[77]).longValue() : null);
            results.add(inventory);
        }

        return results;
    }

    @Transactional
    public TcmInventory getTCMInventory(List<String> businessUnitList, String inventoryItemNumber) {
        Session session = sessionFactory.getCurrentSession();
        return getTCMInventory(session, businessUnitList, inventoryItemNumber);
    }

    public TcmInventory getTCMInventory(Session session, List<String> buList, String inventoryItemNumber) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TcmInventory> criteria = builder.createQuery(TcmInventory.class);
        Root<TcmInventory> root = criteria.from(TcmInventory.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("inventoryItemNumber"), inventoryItemNumber));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<TcmInventory> rlist = session.createQuery(criteria).getResultList();

        if(rlist.isEmpty()) {
            return null;
        }
        return rlist.get(0);
    }

    @Transactional
    public TcmInventory getTCMInventory(long tcmInventoryPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "tcmInventoryPk", tcmInventoryPk));
        TcmInventory inventory = querySingle(session, TcmInventory.class, conditions);
        if(isNull(inventory)){
            return null;
        }
        return inventory;
    }

    @Transactional
    public TcmInventory getTCMInventoryRecord(Session session, List<String> businessUnitList, String inventoryItemNumber, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        if (StringUtils.isNotEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        }
        TcmInventory inventory = (TcmInventory) querySingle(session, TcmInventory.class, conditions);
        return inventory;
    }



    // TO DO: Upper methods call hierachy change
    @Transactional
    public TcmInventory getTCMInventoryRecord(List<String> businessUnitList, String partNumber, String inventoryItemNumber, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        if (!isNullOrEmpty(partNumber)) {
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        if (!isNullOrEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        }
        List<TcmInventory> inventoryList = queryList(TcmInventory.class, conditions);
        if (inventoryList.isEmpty()) {
            return null;
        }
        return inventoryList.stream()
                .filter(x -> x.getBusinessUnit().equals(businessUnitList.get(0)))
                .findFirst().orElse(inventoryList.get(0));
    }


    @Transactional
    public TcmInventory getTCMInventoryRecord(Session session, List<String> businessUnitList, String partNumber, String inventoryItemNumber, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        if (!isNullOrEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        }
        TcmInventory inventory = (TcmInventory) querySingle(session, TcmInventory.class, conditions);
        return inventory;
    }

    @Transactional
    public boolean saveOrUpdateInventory(TcmInventory inventory, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateInventory(session, inventory, isNew);
    }

    public boolean saveOrUpdateInventory(Session session, TcmInventory inventory, boolean isNew) {
        if(isNew) {
            session.persist(inventory);
        } else {
            session.update(inventory);
        }

        TcmInventoryHist inventoryHist = new TcmInventoryHist();
        BeanUtils.copyProperties(inventory, inventoryHist);
        session.save(inventoryHist);

        return true;
    }

    @Transactional
    public boolean saveOrUpdateMaterialAllocation(ImMaterialAllocation imMaterialAllocation, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateMaterialAllocation(session, imMaterialAllocation, isNew);
    }

    public boolean saveOrUpdateMaterialAllocation(Session session, ImMaterialAllocation imMaterialAllocation, boolean isNew) {
        if(isNew) {
            session.persist(imMaterialAllocation);
        } else {
            session.update(imMaterialAllocation);
        }
        return true;
    }


    public long stringToNumberConversion(String s) {
        long result = 0;
        for (int j = 0; j < s.length(); j++) {
            if (s.charAt(j) >= '0' && s.charAt(j) <= '9') {
                result *= 10;
                result += (s.charAt(j) - '0');
            } else {
                break;
            }
        }
        return result;
    }

    @Transactional
    public long getNextContainerVal(String lotCode, String businessUnit, String partNumber) {
        StringBuilder sql = new StringBuilder(200);
        sql.append("select CONTAINER from TCM_INVENTORY where LOT_CODE = :lotCode AND PART_NUMBER = :partNumber AND BUSINESS_UNIT = :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("lotCode", lotCode);
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);
        long response = -1;
        try{
            List<String> queryList = query.list();
            long maxContainer= 0;
            for(String container: queryList) {
               maxContainer = Long.max(maxContainer, stringToNumberConversion(container));
            }
            response = maxContainer;
        } catch (Exception e) {
            throw e;
        }
        return response;
    }

    @Transactional
    public BaseDTO deleteOrReactivateInventory(long tcmInventoryPk) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TcmInventory> criteria = builder.createQuery(TcmInventory.class);
        Root<TcmInventory> root = criteria.from(TcmInventory.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("tcmInventoryPk"), tcmInventoryPk));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<TcmInventory> recordList = session.createQuery(criteria).getResultList();

        if (!isNull(recordList) && !recordList.isEmpty()) {
            TcmInventory record = recordList.get(0);
            if ("A".equals(record.getrStatus())) {
                record.setrStatus("I");
            } else {
                record.setrStatus("A");
            }
            session.update(record);
        } else {
            response.setMessage("TCM_INVENTORY_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @Transactional
    public boolean validatePoData(TCMInventoryPoValidationDTO req) {
        StringBuilder sql = new StringBuilder(6144);

        sql.append("SELECT * FROM RI_PO_LINE_ITEM \n");
        sql.append("WHERE PO_LINE = :poLine \n");
        sql.append("AND RELEASE_NUM = :releaseNum \n");
        sql.append("AND PO_NUMBER = :poNumber");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("poLine", req.getPoLine());
        query.setParameter("releaseNum", req.getReleaseNum());
        query.setParameter("poNumber", req.getPoNumber());

        List<Object[]> queryResponse = query.list();

        if(queryResponse.isEmpty()) {
            return false;
        }
        return true;
    }

    @Transactional
    public List<TcmInventory> getTcmInventoryList(List<String> buList, String partNumber, List<String> invNameList ) {
        Session session = sessionFactory.getCurrentSession();
        return getTcmInventoryList(session, buList, partNumber, invNameList);
    }

    public List<TcmInventory> getTcmInventoryList(Session session, List<String> buList, String partNumber, List<String> invNameList ) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TcmInventory> criteria = builder.createQuery(TcmInventory.class);
        Root<TcmInventory> root = criteria.from(TcmInventory.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("partNumber"), partNumber));
        predicates.add(builder.in(root.get("inventoryItemNumber")).value(invNameList));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<TcmInventory> queryResult = session.createQuery(criteria).getResultList();
        return queryResult;
    }

    @Transactional
    public TCMInventoryPartResponseDTO getAdditionalPartData(TCMInventoryPartDataDTO req, List<String> buList) {
        StringBuilder sql = new StringBuilder(6144);

        sql.append("SELECT \n");
        sql.append("	COALESCE(G_ITEM_MASTER.PART_DESC, \n");
        sql.append("	G_ITEM_MASTER.PART_DESC2) AS PART_DESC, \n");
        sql.append("	G_ITEM_MASTER.PART_BUYER, \n");
        sql.append("	G_ITEM_MASTER.PART_PLANNER, \n");
        sql.append("	G_ITEM_MASTER.SHELF_LIFE, \n");
        sql.append("	G_ITEM_MASTER.MSDS_NUMBER, \n");
//        sql.append("	G_VENDOR.V_NAME, \n");
        sql.append("	G_ITEM_MASTER_EXT.SHELF_LIFE_WARNING_DAYS, \n");
        sql.append("	G_ITEM_MASTER_EXT.ROOM_LIFE_MINUTES, \n");
        sql.append("	G_ITEM_MASTER_EXT.ROOM_LIFE_WARNING_MINUTES, \n");
        sql.append("	G_ITEM_MASTER_EXT.REQUALIFICATION_LIMIT, \n");
        sql.append("	G_ITEM_MASTER.MSL_LEVEL, \n");
        sql.append("	G_ITEM_MASTER_EXT.REQUIRE_MANUFACTURE_DATE, \n");
        sql.append("	G_ITEM_MASTER_EXT.SHELF_LIFE_DAYS_WIP, \n");
        sql.append("	G_ITEM_MASTER_EXT.COOLER_LIFE_MINUTES, \n");
        sql.append("	G_ITEM_MASTER_EXT.COOLER_LIFE_WARNING_MINUTES, \n");
        sql.append("	G_ITEM_MASTER_EXT.LIFE_LIMIT_DAYS, \n");
        sql.append("	G_ITEM_MASTER.UNIT_OF_MEASURE, \n");
        sql.append("    G_ITEM_MASTER_EXT.SHELF_LIFE_CALC_DATE_TYPE, \n");
        sql.append("    G_ITEM_MASTER_EXT.STORAGE_LIFE_DAYS, \n");
        sql.append("    G_ITEM_MASTER_EXT.HANDLING_LIFE_MINUTES, \n");
        sql.append("    G_ITEM_MASTER_EXT.HANDLING_LIFE_WARNING_MINUTES \n");
        sql.append("FROM \n");
        sql.append("	G_ITEM_MASTER \n");
//        if(!isNullorEmpty(req.getSupplier())){
//            sql.append("LEFT JOIN G_VENDOR ON \n");
//            sql.append("	1 = 1 \n");
//        }
        sql.append("LEFT JOIN G_ITEM_MASTER_EXT ON G_ITEM_MASTER.PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER AND G_ITEM_MASTER_EXT.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT \n");
        sql.append("WHERE \n");
        sql.append("	G_ITEM_MASTER.PART_NUMBER = :partNumber \n");
//        if(!isNullorEmpty(req.getSupplier())){
//            sql.append("	AND G_VENDOR.V_NUMBER = :supplier \n");
//            sql.append("	AND G_VENDOR.R_STATUS = 'A' \n");
//        }
        sql.append("	AND G_ITEM_MASTER.R_STATUS = 'A' \n");
//        if(!isNullorEmpty(req.getSupplier())){
//            sql.append("	AND G_VENDOR.BUSINESS_UNIT IN (:buList) \n");
//        }
        sql.append("	AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("partNumber", req.getPartNumber());
//        if(!isNullorEmpty(req.getSupplier())){
//            query.setParameter("supplier", req.getSupplier());
//        }
        query.setParameter("buList", buList);

        List<Object[]> queryResponse = query.list();

        TCMInventoryPartResponseDTO result = new TCMInventoryPartResponseDTO();

        if (queryResponse != null && !queryResponse.isEmpty()) {
            Object item[] = queryResponse.get(0);

            result.setPartDesc((String) item[0]);
            result.setPartBuyer((String) item[1]);
            result.setPartPlanner((String) item[2]);
            if (item[3] != null) {
                result.setShelfLife(((BigDecimal) item[3]).longValue());
            }
            ;
            result.setMsdsNumber((String) item[4]);
            if (item[5] != null) {
                result.setShelfLifeWarningDays(((BigDecimal) item[5]).longValue());
            }
            ;
            if (item[6] != null) {
                result.setRoomLifeMinutes(((BigDecimal) item[6]).longValue());
            }
            ;
            if (item[7] != null) {
                result.setRoomLifeWarningMinutes(((BigDecimal) item[7]).longValue());
            }
            ;
            if (item[8] != null) {
                result.setRequalificationLimit(((BigDecimal) item[8]).longValue());
            }
            ;

            if (!isNull(item[9])) {
                result.setMslLevel((String) item[9]);
            }
            result.setRequireManufactureDate((String) item[10]);
            if (item[11] != null) {
                result.setShelfLifeDaysWip(((BigDecimal) item[11]).longValue());
            }
            if (item[12] != null) {
                result.setCoolerLifeMinutes(((BigDecimal) item[12]).longValue());
            }
            ;
            if (item[13] != null) {
                result.setCoolerLifeWarningMinutes(((BigDecimal) item[13]).longValue());
            }
            if (item[14] != null) {
                result.setLifeLimitDays(((BigDecimal) item[14]).longValue());
            }
            result.setItemMasterUom((String) item[15]);
            result.setShelfLifeCalcDateType((String) item[16]);
            result.setStorageLifeDays(item[17] != null ? ((BigDecimal) item[17]).longValue() : 0L);
            result.setHandlingLifeMinutes(item[18] != null ? ((BigDecimal) item[18]).longValue() : 0L);
            result.setHandlingLifeWarningMinutes(item[19] != null ? ((BigDecimal) item[19]).longValue() : 0L);
        }
        return result;
    }

    @Transactional
    public ImMaterialAllocation getMaterialAllocationByPk(long imMaterialAllocationPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "imMaterialAllocationPk", imMaterialAllocationPk));
        ImMaterialAllocation inventory = (ImMaterialAllocation) querySingle(ImMaterialAllocation.class, conditions);
        return inventory;
    }

    @Transactional
    public ImMaterialAllocation getMaterialAllocationByLowerLevelPk(long snLowerLevelPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snLowerLevelPk", snLowerLevelPk));
        List<ImMaterialAllocation> inventoryList = new ArrayList<>();
        inventoryList =  queryList(ImMaterialAllocation.class, conditions);
        return inventoryList == null || inventoryList.isEmpty() ? null : inventoryList.get(0);
    }

    @Transactional
    public List<ImMaterialAllocation> getMaterialAllocationByWorkOrder(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getMaterialAllocationByWorkOrder(session, workOrder, businessUnit);
    }


    @Transactional
    public List<ImMaterialAllocation> getMaterialAllocationByWorkOrder(Session session, String workOrder, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<ImMaterialAllocation> inventory = new ArrayList<>();
        if(session != null) {
           inventory =  queryList(ImMaterialAllocation.class, conditions, session);
        } else {
            inventory =  queryList(ImMaterialAllocation.class, conditions);
        }
        return inventory;
    }

    public List<ImMaterialAllocation> getMaterialAllocationByWorkOrderMaxLl(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getMaterialAllocationByWorkOrderMaxLl(session, workOrder, businessUnit);
    }
    public List<ImMaterialAllocation> getMaterialAllocationByWorkOrderMaxLl(Session session, String workOrder, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT distinct IM_MATERIAL_ALLOCATION.* ");
        sql.append(" FROM IM_MATERIAL_ALLOCATION ");
        sql.append("LEFT JOIN SN_LOWER_LEVEL ");
        sql.append("ON IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK ");
        sql.append("WHERE IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND (SN_LOWER_LEVEL.LL_ULSN IS NULL OR SN_LOWER_LEVEL.UL_REV = (SELECT MAX(SN_UPPER_LEVEL.UL_REV) " +
                "FROM SN_UPPER_LEVEL WHERE SN_LOWER_LEVEL.LL_ULSN = SN_UPPER_LEVEL.ULSN AND SN_LOWER_LEVEL.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT)) ");
        sql.append("AND IM_MATERIAL_ALLOCATION.WORK_ORDER = :workOrder ");

        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.addEntity(ImMaterialAllocation.class);
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);

        List imMaterialAllocation = query.list();
        return imMaterialAllocation;
    }

    @Transactional
    public List<ImMaterialAllocation> getMaterialAllocationByWorkOrderTransactionSn(Session session, String workOrder, Long transactionSn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "transactionSn", transactionSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<ImMaterialAllocation> inventory = new ArrayList<>();
        if(session != null) {
            inventory =  queryList(ImMaterialAllocation.class, conditions, session);
        } else {
            inventory =  queryList(ImMaterialAllocation.class, conditions);
        }
        return inventory;
    }

    @Transactional
    public List<ImMaterialAllocation> getMaterialAllocationByInventory(String inventoryItemNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<ImMaterialAllocation> inventory =  queryList(ImMaterialAllocation.class, conditions);
        return inventory;
    }

    @Transactional
        public List<ImMaterialAllocation> getMaterialAllocationList(List<String> workOrderList, List<String> inventoryItemNumberList, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "workOrder", workOrderList));
        if(!inventoryItemNumberList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "inventoryItemNumber", inventoryItemNumberList));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<ImMaterialAllocation> inventory =  queryList(ImMaterialAllocation.class, conditions);
        return inventory;
    }

    @Transactional
    public List<MaterialAllocationDTO> getMaterialAllocationList(String workOrder, String businessUnit, List<String> businessUnitList) throws SQLException {
        StringBuilder sql = new StringBuilder(2056);
        sql.append("SELECT DISTINCT IM_MATERIAL_ALLOCATION.IM_MATERIAL_ALLOCATION_PK, ");
        sql.append("       IM_MATERIAL_ALLOCATION.WORK_ORDER, ");
        sql.append("       IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER, ");
        sql.append("       IM_MATERIAL_ALLOCATION.ALLOCATION_STATUS, ");
        sql.append("       IM_MATERIAL_ALLOCATION.WHO_MODIFIED, ");
        sql.append("       IM_MATERIAL_ALLOCATION.DATE_MODIFIED, ");
        sql.append("       IM_MATERIAL_ALLOCATION.BUSINESS_UNIT, ");
        sql.append("       TCM_TRANSACTION.INVENTORY_STATUS, ");
        sql.append("       TCM_INVENTORY.LOT_CODE, ");
        sql.append("       TCM_INVENTORY.CONTAINER, ");
        sql.append("       TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append("       TCM_TRANSACTION.REMAINING_ROOM_MINUTES, ");
        sql.append("       TCM_INVENTORY.PART_NUMBER, ");
        sql.append("       G_ITEM_MASTER.PART_DESC, ");
        sql.append("       G_ITEM_MASTER_EXT.SHELF_LIFE_WARNING_DAYS, ");
        sql.append("       TCM_TRANSACTION.PRE_RELEASE_NUMBER, ");
        sql.append("       TCM_TRANSACTION.ROOM_TEMP_EXPIRATION, ");
        sql.append("       IM_MATERIAL_ALLOCATION.COOLER_EXPIRATION_DATE, ");
        sql.append("       IM_MATERIAL_ALLOCATION.REMAINING_COOLER_MINUTES, ");
        sql.append("       IM_MATERIAL_ALLOCATION.SUPPRESS_MAT_ALLOC_TO_HOST, ");
        sql.append("       SN_BOM_LOWER.LL_QUANTITY, ");
        sql.append("       TCM_INVENTORY.LIFE_LIMIT_EXP_DATE, ");
        sql.append("       IM_MATERIAL_ALLOCATION.REM_ROOM_MIN_AT_CURE ");
        sql.append("       FROM   IM_MATERIAL_ALLOCATION IM_MATERIAL_ALLOCATION ");
        sql.append("       LEFT JOIN TCM_INVENTORY TCM_INVENTORY ");
        sql.append("       ON ( IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER ");
        sql.append("       AND TCM_INVENTORY.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("       LEFT JOIN G_WORK_ORDERS G_WORK_ORDERS ");
        sql.append("       ON ( IM_MATERIAL_ALLOCATION.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER ");
        sql.append("       AND G_WORK_ORDERS.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("       LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER ");
        sql.append("       ON ( TCM_INVENTORY.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
        sql.append("       AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("       LEFT JOIN G_ITEM_MASTER_EXT G_ITEM_MASTER_EXT ");
        sql.append("       ON ( G_ITEM_MASTER.PART_NUMBER = G_ITEM_MASTER_EXT.PART_NUMBER ");
        sql.append("       AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("       LEFT JOIN TCM_TRANSACTION TCM_TRANSACTION ");
        sql.append("       ON (TCM_TRANSACTION.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER ");
        sql.append("       AND TCM_TRANSACTION.STATUS_TYPE = 'OUT' ");
        sql.append("       AND TCM_TRANSACTION.R_STATUS = 'A' ");
        sql.append("       AND TCM_TRANSACTION.TRANSACTION_SN = IM_MATERIAL_ALLOCATION.TRANSACTION_SN ");
        sql.append("       AND TCM_TRANSACTION.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT) ");
        sql.append("       LEFT JOIN TCM_INV_STAT TCM_INV_STAT ");
        sql.append("       ON (TCM_INV_STAT.INVENTORY_STATUS = TCM_INVENTORY.INVENTORY_STATUS ");
        sql.append("       AND TCM_INV_STAT.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("       LEFT JOIN SN_BOM_LOWER SN_BOM_LOWER ");
        sql.append("       ON (SN_BOM_LOWER.BUSINESS_UNIT IN ( :businessUnitList ) ");
        sql.append("       AND SN_BOM_LOWER.LL_PART_NUMBER = TCM_INVENTORY.PART_NUMBER ");
        sql.append("       AND SN_BOM_LOWER.WORK_ORDER = :workOrder) ");
        sql.append("       WHERE IM_MATERIAL_ALLOCATION.WORK_ORDER = :workOrder AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = :businessUnit ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);
        List<Object[]> queryResponse = query.list();
        Date currentDate = dateUtils.getCurrentUTCDate();

        List<MaterialAllocationDTO> response;
        response = queryResponse.stream().map((element) -> new MaterialAllocationDTO(element)).map((materialAllocationDTO) -> {
            if(materialAllocationDTO.getShelfLifeExpirationDate() != null && materialAllocationDTO.getShelfLifeWarningDays() != null) {
                if(materialAllocationDTO.getShelfLifeExpirationDate().before(dateUtils.addDay(currentDate, materialAllocationDTO.getShelfLifeWarningDays().intValue()))) {
                    materialAllocationDTO.setShowSelfLifeExpirationWarning(true);
                    long hours = 0;
                    if(materialAllocationDTO.getShelfLifeExpirationDate().after(currentDate)) {
                        hours = (materialAllocationDTO.getShelfLifeExpirationDate().getTime() - currentDate.getTime()) / 3600000;
                    }
                    materialAllocationDTO.setSelfLifeExpirationHours(hours);
                }

            } else {
                materialAllocationDTO.setShowSelfLifeExpirationWarning(false);
            }
            return materialAllocationDTO;
        }).collect(Collectors.toList());

        return response;
    }


    @Transactional
    public MaterialAllocationDTO getMaterialAllocationByInventoryItemNumber(long tcmInventoryPk) {

        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TcmInventory> criteria = builder.createQuery(TcmInventory.class);
        Root<TcmInventory> root = criteria.from(TcmInventory.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("tcmInventoryPk"), tcmInventoryPk));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<TcmInventory> recordList = session.createQuery(criteria).getResultList();

        if(!isNull(recordList) && !recordList.isEmpty()) {
            TcmInventory record = recordList.get(0);
            String inventoryItemNum = record.getInventoryItemNumber();
            String rStatus = record.getrStatus();
            if("I".equals(rStatus)){
                return null;
            }
            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT INVENTORY_ITEM_NUMBER ");
            sql.append("    FROM   IM_MATERIAL_ALLOCATION ");
            sql.append(" WHERE INVENTORY_ITEM_NUMBER = :inventoryItemNumber");

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("inventoryItemNumber", inventoryItemNum);


            List<Object[]> queryResponse = query.list();

            MaterialAllocationDTO matAlloc = new MaterialAllocationDTO();
            if(!isNull(queryResponse) && !queryResponse.isEmpty()) {
                Object item = queryResponse.get(0);
                matAlloc.setInventoryItemNumber((String) item);
                return matAlloc;
            } else {
                return null;
            }
        } else {
            return null;
        }
    }
    @Transactional
    public List<MaterialAllocationDTO> getMaterialAllocationListWithBlankDataSegment(String workOrder, String businessUnit, List<String> businessUnitList) throws SQLException {
        return getMaterialAllocationListWithBlankDataSegment(workOrder, businessUnit, businessUnitList, null, null);
    }
    @Transactional
    public List<MaterialAllocationDTO> getMaterialAllocationListWithBlankDataSegment(String workOrder, String businessUnit, List<String> businessUnitList, Long elementId, String inventoryItemNumber) throws SQLException {
        StringBuilder sql = new StringBuilder(2056);
        sql.append("SELECT IM_MATERIAL_ALLOCATION.IM_MATERIAL_ALLOCATION_PK, ");
        sql.append("       IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER, ");
        sql.append("       G_ITEM_MASTER.PART_NUMBER, ");
        sql.append("       G_ITEM_MASTER.PART_DESC, ");
        sql.append("       TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append("       IM_MATERIAL_ALLOCATION.WHO_MODIFIED, ");
        sql.append("       IM_MATERIAL_ALLOCATION.DATE_MODIFIED, ");
        sql.append("       TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE, ");
        sql.append("       TCM_TRANSACTION.ROOM_TEMP_EXPIRATION, ");
        sql.append("       TCM_INVENTORY.INVENTORY_STATUS, ");
        sql.append("       TCM_INV_STAT.PRE_RELEASE ");
        sql.append("       FROM   IM_MATERIAL_ALLOCATION IM_MATERIAL_ALLOCATION ");
        sql.append("       LEFT JOIN TCM_INVENTORY TCM_INVENTORY ");
        sql.append("       ON ( IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER ");
        sql.append("       AND TCM_INVENTORY.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("       LEFT JOIN TCM_TRANSACTION TCM_TRANSACTION ");
        sql.append("       ON (TCM_TRANSACTION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER ");
        sql.append("       AND TCM_TRANSACTION.STATUS_TYPE = 'OUT' ");
        sql.append("       AND TCM_TRANSACTION.R_STATUS = 'A' ");
        sql.append("       AND TCM_TRANSACTION.TRANSACTION_SN = TCM_INVENTORY.TRANSACTION_SN ");
        sql.append("       AND TCM_INVENTORY.BUSINESS_UNIT = TCM_TRANSACTION.BUSINESS_UNIT) ");
        sql.append("       LEFT JOIN G_WORK_ORDERS G_WORK_ORDERS ");
        sql.append("       ON ( IM_MATERIAL_ALLOCATION.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER ");
        sql.append("       AND G_WORK_ORDERS.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("       LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER ");
        sql.append("       ON ( G_WORK_ORDERS.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
        sql.append("       AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("       LEFT JOIN TCM_INV_STAT TCM_INV_STAT ");
        sql.append("       ON ( TCM_INVENTORY.INVENTORY_STATUS = TCM_INV_STAT.INVENTORY_STATUS ");
        sql.append("       AND TCM_INVENTORY.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("       WHERE IM_MATERIAL_ALLOCATION.WORK_ORDER = :workOrder AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = :businessUnit ");
        if(elementId == null) {
            sql.append("       AND IM_MATERIAL_ALLOCATION.ELEMENT_ID IS NULL");
        } else {
            sql.append("       AND IM_MATERIAL_ALLOCATION.ELEMENT_ID = :elementId");
        }

        if(inventoryItemNumber != null) {
            sql.append("       AND TCM_INVENTORY.INVENTORY_ITEM_NUMBER = :inventoryItemNumber");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);
        if(elementId != null) {
            query.setParameter("elementId", elementId);
        }

        if(inventoryItemNumber != null) {
            query.setParameter("inventoryItemNumber", inventoryItemNumber);
        }
        List<Object[]> queryResponse = query.list();
        List<MaterialAllocationDTO> response = new ArrayList<>();
        for(Object[] element: queryResponse){
            MaterialAllocationDTO newRecord = new MaterialAllocationDTO();
            int i = 0;
            newRecord.setImMaterialAllocationPk(((Number)element[i++]).longValue());
            newRecord.setInventoryItemNumber((String) element[i++]);
            newRecord.setPartNumber((String) element[i++]);
            newRecord.setPartDesc((String) element[i++]);
            newRecord.setShelfLifeExpirationDate((Date) element[i++]);
            newRecord.setWhoModified((String) element[i++]);
            newRecord.setDateModified((Date) element[i++]);
            newRecord.setShelfLifeWipExpirationDate((Date) element[i++]);
            newRecord.setRoomTemperatureExpirationDate((Date) element[i++]);
            newRecord.setInventoryStatus((String) element[i++]);
            newRecord.setPreReleaseState((String) element[i++]);
            response.add(newRecord);
        };

        return response;
    }

    @Transactional
    public List<ImMaterialAllocation> getMaterialAllocations(String wordOrder, String inventoryItemNumber, String whoModified, Date dateModified, String businessUnit, Long elementId) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", wordOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "whoModified", whoModified));
        conditions.add(new QueryCondition(ConditionType.EQ, "dateModified", dateModified));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(elementId != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "elementId", elementId));
        }
        List<ImMaterialAllocation> inventory =  queryList(ImMaterialAllocation.class, conditions);
        return inventory;
    }

    @Transactional
    public List<ViewTransactionDTO> getViewTransactionQueryList(
            QueryOptionsDTO qOptions, String rStatus, String businessUnit,
            List<String> businessUnitList, int limit, String timeZone) {
        StringBuilder sql = new StringBuilder(4096);

        sql.append("SELECT DISTINCT \n");
        if(limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            sql.append("TOP(:maxRecordCount) \n");
        }
        sql.append("        TCM_TRANSACTION.TCM_TRANSACTION_PK, ");
        sql.append("        TCM_TRANSACTION.LOT_CODE, ");
        sql.append("        TCM_TRANSACTION.CONTAINER, ");
        sql.append("        TCM_TRANSACTION.INVENTORY_STATUS, ");
        sql.append("        TCM_TRANSACTION.TOOL_NUM, ");
        sql.append("        TCM_TRANSACTION.PO_NUMBER, ");
        sql.append("        TCM_TRANSACTION.PO_RELEASE_NUM, ");
        sql.append("        TCM_TRANSACTION.PO_LINE, ");
        sql.append("        TCM_TRANSACTION.DATE_OF_INVENTORY, ");
        sql.append("        TCM_TRANSACTION.RECEIVED_BY, ");
        sql.append("        TCM_TRANSACTION.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append("        TCM_TRANSACTION.REQUALIFICATION_PERFORMED, ");
        sql.append("        TCM_TRANSACTION.REMAINING_ROOM_MINUTES, ");
        sql.append("        TCM_TRANSACTION.RECEIVER_NUMBER, ");
        sql.append("        TCM_TRANSACTION.DATE_RECEIVER_COMPLETED, ");
        sql.append("        TCM_TRANSACTION.INSPECTED_BY, ");
        sql.append("        TCM_TRANSACTION.RECEIVER_DISPOSITION, ");
        sql.append("        TCM_TRANSACTION.CERTIFICATE_NUMBER, ");
        sql.append("        TCM_TRANSACTION.PRE_RELEASE_NUMBER, ");
        sql.append("        RI_PO_LINE_ITEM.SUPPLIER, ");
        sql.append("        RI_PO_LINE_ITEM.SITE_CODE, ");
        sql.append("        TCM_TRANSACTION.PART_NUMBER, ");
        sql.append("        G_VENDOR.V_NAME, ");
        sql.append("        TCM_INVENTORY.PART_PLANNER, ");
        sql.append("        TCM_INVENTORY.PART_BUYER, ");
        sql.append("        TCM_INVENTORY.MSDS_NUMBER, ");
        sql.append("        G_ITEM_MASTER.PART_DESC, ");
        sql.append("        TCM_INVENTORY.MSL_LEVEL, ");
        sql.append("        G_ITEM_MASTER.SHELF_LIFE, ");
        sql.append("        G_ITEM_MASTER_EXT.CURE_TYPE, ");
        sql.append("        TCM_INVENTORY.ROOM_LIFE_MINUTES, ");
        sql.append("        TCM_INVENTORY.REQUALIFICATION_LIMIT, ");
        sql.append("        TCM_TRANSACTION.TRANSACTION_SN, ");
        sql.append("        TCM_TRANSACTION.STATUS_TYPE, ");
        sql.append("        TCM_TRANSACTION.SHELF_LIFE_WIP_EXPIRATION_DATE, ");
        sql.append("        TCM_TRANSACTION.REMAINING_HANDLING_LIFE_MINUTES, ");
        sql.append("        TCM_TRANSACTION.HANDLING_LIFE_EXPIRATION_DATE, ");
        sql.append("        TCM_TRANSACTION.HANDLING_LIFE_MINUTES, ");
        sql.append("        TCM_TRANSACTION.DATE_REVISED, ");
        sql.append("        TCM_TRANSACTION.REVISED_BY, ");
        sql.append("        TCM_TRANSACTION.ROOM_TEMP_EXPIRATION, ");
        sql.append("        TCM_TRANSACTION.WORK_ORDER, \n");
        sql.append("        TCM_TRANSACTION.LOCATION_CODE, \n");
        sql.append("        TCM_TRANSACTION.STOCK_ROOM_LOCATION, \n");
        sql.append("        TCM_INVENTORY.PARENT_INVENTORY_ITEM_NUMBER \n");


        for(SelectDTO s : qOptions.getSelects()) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("        FROM TCM_TRANSACTION TCM_TRANSACTION ");
        sql.append("        LEFT JOIN RI_PO_LINE_ITEM RI_PO_LINE_ITEM ");
        sql.append("        ON RI_PO_LINE_ITEM.PO_NUMBER = TCM_TRANSACTION.PO_NUMBER ");
        sql.append("        AND RI_PO_LINE_ITEM.PO_LINE = TCM_TRANSACTION.PO_LINE ");
        sql.append("        AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("        LEFT JOIN G_VENDOR G_VENDOR ");
        sql.append("        ON G_VENDOR.V_NUMBER = RI_PO_LINE_ITEM.SUPPLIER ");
        sql.append("        AND G_VENDOR.BUSINESS_UNIT IN ( :businessUnitList ) ");
        sql.append("        LEFT JOIN TCM_INVENTORY TCM_INVENTORY");
        //TWJ-8298 View transaction screen is not loading data from item master
        sql.append("        ON TCM_TRANSACTION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER ");
        sql.append("        AND TCM_TRANSACTION.PART_NUMBER = TCM_INVENTORY.PART_NUMBER ");
        sql.append("        AND TCM_TRANSACTION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT ");
        sql.append("        LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER ");
        sql.append("        ON G_ITEM_MASTER.PART_NUMBER =  TCM_TRANSACTION.PART_NUMBER ");
        sql.append("        AND G_ITEM_MASTER.BUSINESS_UNIT  IN ( :businessUnitList ) ");
        sql.append("        LEFT JOIN G_ITEM_MASTER_EXT G_ITEM_MASTER_EXT ");
        sql.append("        ON G_ITEM_MASTER_EXT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
        sql.append("        AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN ( :businessUnitList ) ");
        sql.append("        LEFT JOIN IM_MATERIAL_ALLOCATION IM_MATERIAL_ALLOCATION \n");
        sql.append("        ON IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER\n");
        sql.append("        AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT\n");
        sql.append("        AND IM_MATERIAL_ALLOCATION.TRANSACTION_SN = TCM_TRANSACTION.TRANSACTION_SN\n");
        sql.append("        LEFT JOIN SN_LOWER_LEVEL ");
        sql.append("        ON IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK ");

        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }

        sql.append("        WHERE TCM_TRANSACTION.BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND (SN_LOWER_LEVEL.LL_ULSN IS NULL OR SN_LOWER_LEVEL.UL_REV = (SELECT MAX(SN_UPPER_LEVEL.UL_REV) " +
                "FROM SN_UPPER_LEVEL WHERE SN_LOWER_LEVEL.LL_ULSN = SN_UPPER_LEVEL.ULSN AND SN_LOWER_LEVEL.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT)) ");
        if (limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append(" AND ROWNUM < :maxRecordCount \n ");
        }
        //sql.append("        AND TCM_TRANSACTION.R_STATUS = :rStatus ");

        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);

        if (limit > 0) {
            query.setParameter("maxRecordCount", limit);
        }

        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }

        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        List<Object[]> queryResponse = query.list();
        List<ViewTransactionDTO> response = new ArrayList();

        for(Object[] element : queryResponse) {
            ViewTransactionDTO viewTransactionDTO = new ViewTransactionDTO(element);
            response.add(viewTransactionDTO);
        }

        return response;
    }

    @Transactional
    public List<ViewAllocationDTO> getViewAllocationQueryList(QueryOptionsDTO qOptions, String rStatus, String businessUnit, List<String> businessUnitList, int limit, String timeZone) {
        StringBuilder sql = new StringBuilder(4096);
        sql.append("SELECT IM_MATERIAL_ALLOCATION.IM_MATERIAL_ALLOCATION_PK, ");
        sql.append("        IM_MATERIAL_ALLOCATION.WORK_ORDER, ");
        sql.append("        IM_MATERIAL_ALLOCATION.CURE_LOGIN_ID, ");
        sql.append("        IM_MATERIAL_ALLOCATION.DATE_CURED, ");
        sql.append("        IM_MATERIAL_ALLOCATION.OVEN_AUTOCLAVE, ");
        sql.append("        TCM_INVENTORY.LOT_CODE, ");
        sql.append("        TCM_INVENTORY.CONTAINER, ");
        sql.append("        TCM_TRANSACTION.INVENTORY_STATUS, ");
        sql.append("        TCM_TRANSACTION.TOOL_NUM, ");
        sql.append("        TCM_INVENTORY.PO_NUMBER, ");
        sql.append("        TCM_INVENTORY.PO_RELEASE_NUM, ");
        sql.append("        TCM_INVENTORY.PO_LINE, ");
        sql.append("        TCM_INVENTORY.DATE_OF_INVENTORY, ");
        sql.append("        TCM_INVENTORY.RECEIVED_BY, ");
        sql.append("        IM_MATERIAL_ALLOCATION.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append("        TCM_INVENTORY.REQUALIFICATION_PERFORMED, ");
        sql.append("        TCM_TRANSACTION.REMAINING_ROOM_MINUTES, ");
        sql.append("        TCM_INVENTORY.RECEIVER_NUMBER, ");
        sql.append("        TCM_INVENTORY.DATE_RECEIVER_COMPLETED, ");
        sql.append("        TCM_INVENTORY.INSPECTED_BY, ");
        sql.append("        TCM_INVENTORY.RECEIVER_DISPOSITION, ");
        sql.append("        TCM_INVENTORY.CERTIFICATE_NUMBER, ");
        sql.append("        TCM_INVENTORY.PRE_RELEASE_NUMBER, ");
        sql.append("        RI_PO_LINE_ITEM.SUPPLIER, ");
        sql.append("        RI_PO_LINE_ITEM.SITE_CODE, ");
        sql.append("        TCM_INVENTORY.PART_NUMBER, ");
        sql.append("        G_VENDOR.V_NAME, ");
        sql.append("        G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, ");
        sql.append("        G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, ");
        sql.append("        G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB, ");
        sql.append("        G_ITEM_MASTER.PART_DESC, ");
        sql.append("        TCM_INVENTORY.PART_PLANNER, ");
        sql.append("        TCM_INVENTORY.PART_BUYER, ");
        sql.append("        TCM_INVENTORY.MSL_LEVEL, ");
        sql.append("        TCM_INVENTORY.MSDS_NUMBER, ");
        sql.append("        G_ITEM_MASTER.SHELF_LIFE, ");
        sql.append("        G_ITEM_MASTER_EXT.CURE_TYPE, ");
        sql.append("        TCM_INVENTORY.ROOM_LIFE_MINUTES, ");
        sql.append("        TCM_INVENTORY.REQUALIFICATION_LIMIT, ");
        sql.append("        IM_MATERIAL_ALLOCATION.SHELF_LIFE_WIP_EXPIRATION_DATE, ");
        sql.append("        IM_MATERIAL_ALLOCATION.SUPPRESS_MAT_ALLOC_TO_HOST, ");
        sql.append("        IM_MATERIAL_ALLOCATION.COOLER_EXPIRATION_DATE, ");
        sql.append("        IM_MATERIAL_ALLOCATION.REMAINING_COOLER_MINUTES, ");
        sql.append("        TCM_TRANSACTION.ROOM_TEMP_EXPIRATION, ");
        sql.append("        IM_MATERIAL_ALLOCATION.MAT_HANDLING_LIFE_EXP_DATE, ");
        sql.append("        IM_MATERIAL_ALLOCATION.REM_HANDLING_LIFE_MIN_CURE, ");
        sql.append("        IM_MATERIAL_ALLOCATION.TRANSACTION_SN, ");
        sql.append("        TCM_TRANSACTION.DATE_REVISED, ");
        sql.append("        IM_MATERIAL_ALLOCATION.REM_ROOM_MIN_AT_CURE, ");
        sql.append("        IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER, ");
        sql.append("        TCM_INVENTORY.PARENT_INVENTORY_ITEM_NUMBER, ");
        sql.append("        IM_MATERIAL_ALLOCATION.ATTACHMENT_GRP, ");
        sql.append("        IM_MATERIAL_ALLOCATION.COMMENTS_MTSN, ");
        sql.append("        IM_MATERIAL_ALLOCATION.ISSUED_QUANTITY, ");
        sql.append("        IM_MATERIAL_ALLOCATION.LOCATION, ");
        sql.append("        TCM_INVENTORY.INITIAL_CONTAINER_QTY, ");
        sql.append("        IM_MATERIAL_ALLOCATION.INV_ABBREV,  ");
        sql.append("        IM_MATERIAL_ALLOCATION.WAREHOUSE, ");
        sql.append("        IM_MATERIAL_ALLOCATION.CUSTOMER_CODE, ");
        sql.append("        IM_MATERIAL_ALLOCATION.TRANSACTION_TYPE, ");
        sql.append("        IM_MATERIAL_ALLOCATION.REASON_CODE, ");
        sql.append("        TCM_TRANSACTION.REMAINING_HANDLING_LIFE_MINUTES, ");
        sql.append("        IM_MATERIAL_ALLOCATION.REMAINING_HANDLING_LIFE_MINUTES, ");
        sql.append("        TCM_TRANSACTION.HANDLING_LIFE_EXPIRATION_DATE, ");
        sql.append("        IM_MATERIAL_ALLOCATION.HANDLING_LIFE_EXPIRATION_DATE, ");
        sql.append("        TCM_TRANSACTION.HANDLING_LIFE_MINUTES, ");
        sql.append("        IM_MATERIAL_ALLOCATION.REM_STAGING_LIFE_MIN_CURE, ");
        sql.append("        TCM_TRANSACTION.LOCATION_CODE, ");
        sql.append("        SN_LOWER_LEVEL.ISSUED_QUANTITY snIssueQty ");

        for(SelectDTO s : qOptions.getSelects()) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("        FROM IM_MATERIAL_ALLOCATION ");
        sql.append("        LEFT JOIN SN_LOWER_LEVEL ");
        sql.append("        ON IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK ");
        sql.append("        LEFT JOIN TCM_INVENTORY ");
        sql.append("        ON TCM_INVENTORY.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER ");
        sql.append("        AND TCM_INVENTORY.BUSINESS_UNIT IN ( :businessUnitList ) ");
        sql.append("        AND TCM_INVENTORY.PART_NUMBER = SN_LOWER_LEVEL.LL_PART_NUMBER  ");
        sql.append("        LEFT JOIN RI_PO_LINE_ITEM RI_PO_LINE_ITEM ");
        sql.append("        ON RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER ");
        sql.append("        AND RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE ");
        sql.append("        AND RI_PO_LINE_ITEM.RELEASE_NUM = TCM_INVENTORY.PO_RELEASE_NUM ");
        sql.append("        AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :businessUnitList ) ");
        sql.append("        LEFT JOIN G_VENDOR G_VENDOR ");
        sql.append("        ON G_VENDOR.V_NUMBER = RI_PO_LINE_ITEM.SUPPLIER ");
        sql.append("        AND G_VENDOR.BUSINESS_UNIT IN ( :businessUnitList ) ");
        sql.append("        LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER ");
        sql.append("        ON G_ITEM_MASTER.PART_NUMBER = TCM_INVENTORY.PART_NUMBER ");
        sql.append("        AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnitList ) ");
        sql.append("        LEFT JOIN G_ITEM_MASTER_EXT G_ITEM_MASTER_EXT ");
        sql.append("        ON G_ITEM_MASTER_EXT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
        sql.append("        AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN ( :businessUnitList ) ");
        sql.append("        LEFT JOIN G_WORK_ORDER_OPERATION_STEPS " + getNolockString());
        sql.append("        ON IM_MATERIAL_ALLOCATION.ELEMENT_ID = G_WORK_ORDER_OPERATION_STEPS.STEP_SN ");
        sql.append("        AND IM_MATERIAL_ALLOCATION.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER ");
        sql.append("        AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append("        LEFT JOIN TCM_TRANSACTION ");
        sql.append("        ON TCM_TRANSACTION.TRANSACTION_SN = IM_MATERIAL_ALLOCATION.TRANSACTION_SN ");
        sql.append("        AND TCM_TRANSACTION.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT ");

        for (String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }

        sql.append("        WHERE IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND TCM_INVENTORY.R_STATUS = 'A'");
        sql.append(" AND (SN_LOWER_LEVEL.LL_ULSN IS NULL OR SN_LOWER_LEVEL.UL_REV = (SELECT MAX(SN_UPPER_LEVEL.UL_REV) " +
                "FROM SN_UPPER_LEVEL WHERE SN_LOWER_LEVEL.LL_ULSN = SN_UPPER_LEVEL.ULSN AND SN_LOWER_LEVEL.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT)) ");

        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        //query.setParameter("rStatus", rStatus);
        query.setParameterList("businessUnitList", businessUnitList);
        if (limit > 0) {
            query.setMaxResults(limit);
        }
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }

        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        List<Object[]> queryResponse = query.list();
            List<ViewAllocationDTO> response = new ArrayList();

        for(Object[] element : queryResponse) {
            ViewAllocationDTO viewTransactionDTO = new ViewAllocationDTO(element);
            viewTransactionDTO.setDateCured(dateUtils.convertToBuTimeZone(viewTransactionDTO.getDateCured(), timeZone));

//            viewTransactionDTO.setMatHandlingExpLifeDate(dateUtils.convertToBuTimeZone(viewTransactionDTO.getMatHandlingExpLifeDate(), timeZone));
//            viewTransactionDTO.setDateOfInventory(dateUtils.convertToBuTimeZone(viewTransactionDTO.getDateOfInventory(), timeZone));
//            viewTransactionDTO.setShelfLifeExpirationDate(dateUtils.convertToBuTimeZone(viewTransactionDTO.getShelfLifeExpirationDate(), timeZone));
//            viewTransactionDTO.setDateReceiverCompleted(dateUtils.convertToBuTimeZone(viewTransactionDTO.getDateReceiverCompleted(), timeZone));
//            viewTransactionDTO.setShelfLifeWipExpirationDate(dateUtils.convertToBuTimeZone(viewTransactionDTO.getShelfLifeWipExpirationDate(), timeZone));
//            viewTransactionDTO.setCoolerExpirationDate(dateUtils.convertToBuTimeZone(viewTransactionDTO.getCoolerExpirationDate(), timeZone));
//            viewTransactionDTO.setRoomTemperatureExpirationDate(dateUtils.convertToBuTimeZone(viewTransactionDTO.getRoomTemperatureExpirationDate(), timeZone));
            response.add(viewTransactionDTO);
        }

        return response;
    }

    @Transactional
    public List<AssociatedInventoryRecordDTO> getRiAssociatedRecords(List<String> businessUnitList, AssociatedInventoryRequestDTO req) {
        StringBuilder sql = new StringBuilder(4096);
        sql.append(" SELECT \n");
        sql.append("	TCM_INVENTORY.INVENTORY_ITEM_NUMBER, \n");
        sql.append("	RI_PO_LINE_ITEM.PART_NUMBER, \n");
        sql.append("	TCM_INVENTORY.LOT_CODE, \n");
        sql.append("	TCM_INVENTORY.CONTAINER, \n");
        sql.append("	TCM_INVENTORY.DATE_OF_INVENTORY, \n");
        sql.append("	TCM_INVENTORY.RECEIVED_BY, \n");
        sql.append("	RI_PO_LINE_ITEM.SUPPLIER, \n");
        sql.append("	RI_PO_LINE_ITEM.SITE_CODE, \n");
        sql.append("	TCM_INVENTORY.PO_NUMBER, \n");
        sql.append("	TCM_INVENTORY.PO_LINE, \n");
        sql.append("	TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, \n");
        sql.append("	TCM_INVENTORY.BUSINESS_UNIT, \n");
        sql.append("	TCM_INVENTORY.TCM_INVENTORY_PK \n");
        sql.append("FROM \n");
        sql.append("	TCM_INVENTORY \n");
        sql.append(" LEFT JOIN RI_PO_LINE_ITEM ON RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER \n");
        sql.append(" and RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE \n");
        sql.append(" and RI_PO_LINE_ITEM.RELEASE_NUM = TCM_INVENTORY.PO_RELEASE_NUM \n");
        sql.append(" and RI_PO_LINE_ITEM.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT \n");
        sql.append(" where TCM_INVENTORY.PART_NUMBER = :partNumber \n");
        sql.append(" and TCM_INVENTORY.PO_LINE = :poLine \n");
        sql.append(" and TCM_INVENTORY.PO_RELEASE_NUM = :poReleaseNum \n");
        sql.append(" and TCM_INVENTORY.R_STATUS = 'A' \n");
        sql.append(" and TCM_INVENTORY.BUSINESS_UNIT in (:businessUnitList)\n");

        if(!isNullorEmpty(req.getPoNumber())) {
            sql.append(" and TCM_INVENTORY.PO_NUMBER = :poNumber \n");
        }

        if (!isNull(req.getLotCodeList()) && req.getLotCodeList().size() > 0) {
            // TWJ-6383 - To handle more than 2100 lot codes in List
            List<String> lotCodesWithQuote = new ArrayList<>();
            for (String lotCode : req.getLotCodeList()) {
                lotCodesWithQuote.add(StringHelper.stringToSQLString(lotCode));
            }
            sql.append(" and ");
            sql.append(getInClause("TCM_INVENTORY.LOT_CODE", lotCodesWithQuote));
//            sql.append(" and TCM_INVENTORY.LOT_CODE in (:lotCodeList)\n");
        }
        sql.append(" and TCM_INVENTORY.INVENTORY_ITEM_NUMBER NOT IN (SELECT INVENTORY_ITEM_NUMBER FROM RI_TRANSACT WHERE INVENTORY_ITEM_NUMBER IS NOT NULL) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("poLine", req.getPoLine());
        query.setParameter("poReleaseNum", req.getPoReleaseNum());
        query.setParameter("partNumber", req.getPartNumber());

        if(!isNullorEmpty(req.getPoNumber())) {
            query.setParameter("poNumber", req.getPoNumber());
        }

//        if (!isNull(req.getLotCodeList()) && req.getLotCodeList().size() > 0) {
//            query.setParameter("lotCodeList", req.getLotCodeList());
//        }

        List<Object[]> queryResponse = query.list();

        List<AssociatedInventoryRecordDTO> results = new ArrayList<>();

        for(Object item[] : queryResponse) {
            AssociatedInventoryRecordDTO inventory = new AssociatedInventoryRecordDTO();
            inventory.setInventoryItemNumber((String) item[0]);
            inventory.setPartNumber((String) item[1]);
            inventory.setLotCode((String) item[2]);
            inventory.setContainer((String) item[3]);
            inventory.setDateOfInventory((item[4] != null) ? (Date)item[4] : null);
            inventory.setReceivedBy((String) item[5]);
            inventory.setSupplier((String) item[6]);
            inventory.setSiteCode((String) item[7]);
            inventory.setPoNumber((String) item[8]);
            if(item[9] != null) {
                inventory.setPoLine(((BigDecimal) item[9]).longValue());
            }
            inventory.setShelfLifeExpirationDate((item[10] != null) ? (Date)item[10] : null);
            inventory.setBusinessUnit((String) item[11]);
            if(item[12] != null) {
                inventory.setTcmInventoryPk(((BigDecimal) item[12]).longValue());
            }

            results.add(inventory);
        }

        return results;
    }

    boolean isNullOrEmpty(Object s) {
        return (isNull(s) || s == "");
    }

    @Transactional
    public List<TcmInventory> getAllAssociatedInventoryForReceiverNumber(String receiverNum, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TcmInventory> criteria = builder.createQuery(TcmInventory.class);
        Root<TcmInventory> root = criteria.from(TcmInventory.class);
        final List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("receiverNumber"), receiverNum));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<TcmInventory> queryResult = null;
        queryResult = session.createQuery(criteria).getResultList();
        return queryResult;
    }

    @Transactional
    public TcmInventory getAssociatedInventoryForTransact(long riTransactPk, List<String> businessUnitList) {
        TcmInventory response = null;
        RiTransact riTransact = getRiTransact(riTransactPk);
        if(riTransact != null) {
            List<TcmInventory> inventoryList = getAssociatedInvetoryForTransact(riTransact.getInventoryItemNumber(), riTransact.getPartNumber(), businessUnitList);
            if(inventoryList != null && !inventoryList.isEmpty()) {
                response = inventoryList.get(0);
            }
        }
        return response;
    }

    @Transactional
    public RiTransact getRiTransact(long riTransactPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "riTransactPk", riTransactPk));
        return querySingle(RiTransact.class, conditions);
    }

    @Transactional
    public List<TcmInventory> getAssociatedInvetoryForTransact(String inventoryNumber, String partNumber, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getAssociatedInventoryForTransact(session, inventoryNumber, partNumber, businessUnitList);
    }

    @Transactional
    public List<TcmInventory> getAssociatedInventoryForTransact(Session session, String inventoryNumber, String partNumber,List<String> businessUnitList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TcmInventory> criteria = builder.createQuery(TcmInventory.class);
        Root<TcmInventory> root = criteria.from(TcmInventory.class);
        final List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("inventoryItemNumber"), inventoryNumber));
        predicates.add(builder.equal(root.get("partNumber"), partNumber));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<TcmInventory> queryResult = session.createQuery(criteria).getResultList();
        for(TcmInventory inv : queryResult) {
            session.detach(inv);
        }
        return queryResult;
    }
    @Transactional
    public List<TcmInventory> getSplittedInventoryList(String businessUnit, String inventoryItemNumber) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT * FROM TCM_INVENTORY \n");
        sql.append(" WHERE BUSINESS_UNIT = :businessUnit \n");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" AND REGEXP_LIKE(INVENTORY_ITEM_NUMBER, :inventoryItemNumber || '[A-Z]') \n");
        } else {
            sql.append(" AND INVENTORY_ITEM_NUMBER LIKE :inventoryItemNumber + '[A-Z]%' \n");
        }
        sql.append(" ORDER BY INVENTORY_ITEM_NUMBER DESC \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(TcmInventory.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("inventoryItemNumber", inventoryItemNumber);
        List<TcmInventory> inventoryList = query.list();
        return inventoryList;
    }

    @Transactional
    public List<TCMInventoryListFindFormRecordDTO> queryTcmInventoryFindFormList(List<String> buList, TCMInventoryFindFormQueryRequestDTO req) {
        List<TCMInventoryListFindFormRecordDTO> response = new ArrayList<>();

        String inventoryItemNumber = req.getInventoryItemNumber();
        String lotCode = req.getLotCode();
        String container = req.getContainer();
        String toolNum = req.getToolNum();
        String inventoryStatus = req.getInventoryStatus();
        String poNumber = req.getPoNumber();
        Date dateOfInventory = req.getDateOfInventory();
        String workOrder = req.getWorkOrder();
        String receiverNumber = req.getReceiverNumber();
        String partNumber = req.getPartNumber();
        String rStatus = req.getrStatus();
        StringBuilder sql = new StringBuilder(4096);

        sql.append("  SELECT \n");
        addSelectedRowsForInvItemFindQuery(sql);
        sql.append(" , TCM_INV_STAT.STATUS ");
        sql.append(" FROM TCM_INVENTORY ");
        sql.append(" JOIN TCM_INV_STAT ON TCM_INVENTORY.INVENTORY_STATUS = TCM_INV_STAT.INVENTORY_STATUS AND TCM_INV_STAT.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT ");
        if (!isNullorEmpty(req.getStatusType())) {
            sql.append(" AND TCM_INV_STAT.STATUS = :statusType ");
        }
        sql.append(" WHERE TCM_INVENTORY.BUSINESS_UNIT IN (:buList)\n");

        if (!isNullOrEmpty(inventoryItemNumber)) {
            if (inventoryItemNumber.contains("%") || inventoryItemNumber.contains("_")) {
                sql.append(" AND TCM_INVENTORY.INVENTORY_ITEM_NUMBER LIKE (:inventoryItemNumber) ");
            } else {
                sql.append(" AND TCM_INVENTORY.INVENTORY_ITEM_NUMBER = :inventoryItemNumber ");
            }
        }
        if (!isNullOrEmpty(lotCode)) {
            if(lotCode.contains("%") || lotCode.contains("_")) {
                sql.append(" AND TCM_INVENTORY.LOT_CODE LIKE :lotCode ");
            } else {
                sql.append(" AND TCM_INVENTORY.LOT_CODE = :lotCode ");
            }
        }
        if (!isNullOrEmpty(container)) {
            if(container.contains("%") || container.contains("_")) {
                sql.append(" AND TCM_INVENTORY.CONTAINER LIKE :container ");
            } else {
                sql.append(" AND TCM_INVENTORY.CONTAINER = :container ");
            }
        }
        if (!isNullOrEmpty(toolNum)) {
            if(toolNum.contains("%") || toolNum.contains("_")) {
                sql.append(" AND TCM_INVENTORY.TOOL_NUM LIKE :toolNum ");
            } else {
                sql.append(" AND TCM_INVENTORY.TOOL_NUM = :toolNum ");
            }
        }
        if (!isNullOrEmpty(inventoryStatus)) {
            if(inventoryStatus.contains("%") || inventoryStatus.contains("_")) {
                sql.append(" AND TCM_INVENTORY.INVENTORY_STATUS LIKE :inventoryStatus ");
            } else {
                sql.append(" AND TCM_INVENTORY.INVENTORY_STATUS = :inventoryStatus ");
            }
        }
        if (!isNullOrEmpty(poNumber)) {
            if(poNumber.contains("%") || poNumber.contains("_")) {
                sql.append(" AND TCM_INVENTORY.PO_NUMBER LIKE :poNumber ");
            } else {
                sql.append(" AND TCM_INVENTORY.PO_NUMBER = :poNumber ");
            }
        }
        if (!isNullOrEmpty(dateOfInventory)) {
            sql.append(" AND TCM_INVENTORY.DATE_OF_INVENTORY = :dateOfInventory ");
        }
        if (!isNullOrEmpty(workOrder)) {
            if(workOrder.contains("%") || workOrder.contains("_")) {
                sql.append(" AND TCM_INVENTORY.WORK_ORDER LIKE :workOrder ");
            } else {
                sql.append(" AND TCM_INVENTORY.WORK_ORDER = :workOrder ");
            }
        }
        if (!isNullOrEmpty(receiverNumber)) {
            if(receiverNumber.contains("%") || receiverNumber.contains("_")) {
                sql.append(" AND TCM_INVENTORY.RECEIVER_NUMBER LIKE :receiverNumber ");
            } else {
                sql.append(" AND TCM_INVENTORY.RECEIVER_NUMBER = :receiverNumber ");
            }
        }
        if (!isNullOrEmpty(partNumber)) {
            if(partNumber.contains("%") || partNumber.contains("_")) {
                sql.append(" AND TCM_INVENTORY.PART_NUMBER LIKE :partNumber ");
            } else {
                sql.append(" AND TCM_INVENTORY.PART_NUMBER = :partNumber ");
            }
        }
        if(!isNullOrEmpty(rStatus)) {
            sql.append(("AND TCM_INVENTORY.R_STATUS = :rStatus "));
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);
        if (!isNullOrEmpty(inventoryItemNumber)) {
            query.setParameter("inventoryItemNumber", inventoryItemNumber);
        }
        if (!isNullOrEmpty(lotCode)) {
            query.setParameter("lotCode", lotCode);
        }
        if (!isNullOrEmpty(container)) {
            query.setParameter("container", container);
        }
        if (!isNullOrEmpty(toolNum)) {
            query.setParameter("toolNum", toolNum);
        }
        if (!isNullOrEmpty(inventoryStatus)) {
            query.setParameter("inventoryStatus", inventoryStatus);
        }
        if (!isNullOrEmpty(poNumber)) {
            query.setParameter("poNumber", poNumber);
        }
        if (!isNullOrEmpty(dateOfInventory)) {
            query.setParameter("dateOfInventory", dateOfInventory);
        }
        if (!isNullOrEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }
        if (!isNullOrEmpty(receiverNumber)) {
            query.setParameter("receiverNumber", receiverNumber);
        }
        if (!isNullOrEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        if(!isNullOrEmpty(rStatus)){
            query.setParameter("rStatus", rStatus);
        }
        if (!isNullOrEmpty(req.getStatusType())) {
            query.setParameter("statusType", req.getStatusType());
        }


        List<Object[]> queryResponse = query.list();
        if (queryResponse.size() == 0) {
            return response;
        }

        for(Object[] item: queryResponse) {
            TCMInventoryListFindFormRecordDTO row = new TCMInventoryListFindFormRecordDTO();
            row.setInventoryItemNumber((String) item[0]);
            row.setLotCode((String) item[1]);
            row.setContainer((String) item[2]);
            row.setInventoryStatus((String) item[3]);
            row.setPoNumber((String) item[4]);
            row.setDateOfInventory((Date) item[5]);
            row.setToolNum((String) item[6]);
            row.setWorkOrder((String) item[7]);
            row.setReceiverNumber((String) item[8]);
            row.setPartNumber((String) item[9]);
            row.setShelfLifeExpirationDate((Date) item[10]);
            row.setShelfLifeWipExpirationDate((Date) item[11]);
            if(!isNullOrEmpty(item[12])) {
                row.setRemainingRoomMinutes(((Number) item[12]).longValue());
            }
            row.setRemainingContainerQty(((BigDecimal) item[13]));
            row.setStatus((String) item[14]);
            response.add(row);
        }
        return response;
    }

    @Transactional
    public List<TCMInventoryListFindFormRecordDTO> queryTcmInventoryFindFormListSupRestricted(List<String> buList, TCMInventoryFindFormQueryRequestDTO req, boolean activeBySiteCode) {

        List<TCMInventoryListFindFormRecordDTO> response = new ArrayList<>();
        String inventoryItemNumber = req.getInventoryItemNumber();
        String lotCode = req.getLotCode();
        String container = req.getContainer();
        String toolNum = req.getToolNum();
        String inventoryStatus = req.getInventoryStatus();
        String poNumber = req.getPoNumber();
        Date dateOfInventory = req.getDateOfInventory();
        String workOrder = req.getWorkOrder();
        String receiverNumber = req.getReceiverNumber();
        String partNumber = req.getPartNumber();
        String rStatus = req.getrStatus();
        StringBuilder sql = new StringBuilder(4096);

        sql.append("  SELECT \n");
        addSelectedRowsForInvItemFindQuery(sql);
        sql.append(" FROM TCM_INVENTORY ");
        sql.append(" JOIN RI_PO_LINE_ITEM ON TCM_INVENTORY.PO_NUMBER = RI_PO_LINE_ITEM.PO_NUMBER AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :buList ) AND TCM_INVENTORY.PO_RELEASE_NUM = RI_PO_LINE_ITEM.RELEASE_NUM AND TCM_INVENTORY.PO_LINE = RI_PO_LINE_ITEM.PO_LINE ");
        sql.append(" WHERE TCM_INVENTORY.BUSINESS_UNIT IN (:buList)\n");

        if (!isNullOrEmpty(inventoryItemNumber)) {
            sql.append(" AND TCM_INVENTORY.INVENTORY_ITEM_NUMBER = :inventoryItemNumber ");
        }
        if (!isNullOrEmpty(lotCode)) {
            sql.append(" AND TCM_INVENTORY.TCM_INVENTORY. = :lotCode ");
        }
        if (!isNullOrEmpty(container)) {
            sql.append(" AND TCM_INVENTORY.CONTAINER = :container ");
        }
        if (!isNullOrEmpty(toolNum)) {
            sql.append(" AND TCM_INVENTORY.TOOL_NUM = :toolNum ");
        }
        if (!isNullOrEmpty(inventoryStatus)) {
            sql.append(" AND TCM_INVENTORY.INVENTORY_STATUS = :inventoryStatus ");
        }
        if (!isNullOrEmpty(poNumber)) {
            sql.append(" AND TCM_INVENTORY.PO_NUMBER = :poNumber ");
        }
        if (!isNullOrEmpty(dateOfInventory)) {
            sql.append(" AND TCM_INVENTORY.DATE_OF_INVENTORY = :dateOfInventory ");
        }
        if (!isNullOrEmpty(workOrder)) {
            sql.append(" AND TCM_INVENTORY.WORK_ORDER = :workOrder ");
        }
        if (!isNullOrEmpty(receiverNumber)) {
            sql.append(" AND TCM_INVENTORY.RECEIVER_NUMBER = :receiverNumber ");
        }
        if (!isNullOrEmpty(partNumber)) {
            sql.append(" AND TCM_INVENTORY.PART_NUMBER = :partNumber ");
        }
        if(!isNullOrEmpty(rStatus)) {
            sql.append(("AND TCM_INVENTORY.R_STATUS = :rStatus "));
        }
        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "RI_PO_LINE_ITEM", "SUPPLIER", "SITE_CODE", activeBySiteCode));


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);
        if (!isNullOrEmpty(inventoryItemNumber)) {
            query.setParameter("inventoryItemNumber", inventoryItemNumber);
        }
        if (!isNullOrEmpty(lotCode)) {
            query.setParameter("lotCode", lotCode);
        }
        if (!isNullOrEmpty(container)) {
            query.setParameter("container", container);
        }
        if (!isNullOrEmpty(toolNum)) {
            query.setParameter("toolNum", toolNum);
        }
        if (!isNullOrEmpty(inventoryStatus)) {
            query.setParameter("inventoryStatus", inventoryStatus);
        }
        if (!isNullOrEmpty(poNumber)) {
            query.setParameter("poNumber", poNumber);
        }
        if (!isNullOrEmpty(dateOfInventory)) {
            query.setParameter("dateOfInventory", dateOfInventory);
        }
        if (!isNullOrEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }
        if (!isNullOrEmpty(receiverNumber)) {
            query.setParameter("receiverNumber", receiverNumber);
        }
        if (!isNullOrEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        if(!isNullOrEmpty(rStatus)){
            query.setParameter("rStatus", rStatus);
        }


        List<Object[]> queryResponse = query.list();
        if (queryResponse.size() == 0) {
            return response;
        }

        for(Object[] item: queryResponse) {
            TCMInventoryListFindFormRecordDTO row = new TCMInventoryListFindFormRecordDTO();
            row.setInventoryItemNumber((String) item[0]);
            row.setLotCode((String) item[1]);
            row.setContainer((String) item[2]);
            row.setInventoryStatus((String) item[3]);
            row.setPoNumber((String) item[4]);
            row.setDateOfInventory((Date) item[5]);
            row.setToolNum((String) item[6]);
            row.setWorkOrder((String) item[7]);
            row.setReceiverNumber((String) item[8]);
            row.setPartNumber((String) item[9]);
            row.setShelfLifeExpirationDate((Date) item[10]);
            row.setShelfLifeWipExpirationDate((Date) item[11]);
            if(!isNullOrEmpty(item[12])) {
                row.setRemainingRoomMinutes(((Number) item[12]).longValue());
            }
            response.add(row);
        }
        return response;
    }

    public void addSelectedRowsForInvItemFindQuery(StringBuilder sql) {
        sql.append(" TCM_INVENTORY.INVENTORY_ITEM_NUMBER, ");
        sql.append(" TCM_INVENTORY.LOT_CODE, ");
        sql.append(" TCM_INVENTORY.CONTAINER, ");
        sql.append(" TCM_INVENTORY.INVENTORY_STATUS, ");
        sql.append(" TCM_INVENTORY.PO_NUMBER, ");
        sql.append(" TCM_INVENTORY.DATE_OF_INVENTORY, ");
        sql.append(" TCM_INVENTORY.TOOL_NUM, ");
        sql.append(" TCM_INVENTORY.WORK_ORDER, ");
        sql.append(" TCM_INVENTORY.RECEIVER_NUMBER, ");
        sql.append(" TCM_INVENTORY.PART_NUMBER, ");
        sql.append(" TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append(" TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE, ");
        sql.append(" TCM_INVENTORY.REMAINING_ROOM_MINUTES,  ");
        sql.append(" TCM_INVENTORY.REMAINING_CONTAINER_QTY  \n");
    }

    @Transactional
    public RequalificationDataResponseDTO getRequalificationData(RequalificationDataRequestDTO req) {
        StringBuilder sql = new StringBuilder(4096);
        sql.append("  SELECT ATTACHMENT_GRP, COMMENT_MTSN FROM TCM_INVENTORY_REQUALIFICATION \n");
        sql.append("  WHERE INVENTORY_ITEM_NUMBER = :inventoryItemNumber  \n");
        sql.append("  AND BUSINESS_UNIT = :businessUnit \n");
        sql.append("  ORDER BY TCM_INV_REQUALIFICATION_PK DESC \n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("inventoryItemNumber", req.getInventoryItemNumber());
        query.setParameter("businessUnit", req.getBusinessUnit());

        List<Object[]> queryResponse = query.list();
        if (queryResponse.size() == 0) {
            return null;
        }
        RequalificationDataResponseDTO response = new RequalificationDataResponseDTO();
        Object[] data = queryResponse.get(0);
        if(data[1] != null) {
            response.setCommentMtsn(((BigDecimal) data[1]).longValue());
        }
        if(data[0] != null) {
            response.setAttachmentGrp(((BigDecimal) data[0]).longValue());
        }
        return response;
    }

    @Transactional
    public TcmInventoryHist getTCMInvetoryHistoryRecord(Session session, String inventoryItemNumber, String businessUnit){
        StringBuilder sql = new StringBuilder(4096);
        sql.append("SELECT TCM_INVENTORY_HIST.TCM_INVENTORY_HIST_PK, ");
        sql.append("       TCM_INVENTORY_HIST.REVISION, ");
        sql.append("       TCM_INVENTORY_HIST.BUSINESS_UNIT, ");
        sql.append("       TCM_INVENTORY_HIST.DATE_REVISED, ");
        sql.append("       TCM_INVENTORY_HIST.INVENTORY_ITEM_NUMBER ");
        sql.append(" FROM TCM_INVENTORY_HIST ");
        sql.append(" WHERE INVENTORY_ITEM_NUMBER = :inventoryItemNumber ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND REVISION = ");
        sql.append(" ( SELECT MAX(REVISION) FROM TCM_INVENTORY_HIST WHERE INVENTORY_ITEM_NUMBER = :inventoryItemNumber AND BUSINESS_UNIT = :businessUnit ) ");

        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("inventoryItemNumber", inventoryItemNumber);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResponse = query.list();
        TcmInventoryHist result = new TcmInventoryHist();
        Object[] element = queryResponse.get(0);

        int i = 0;
        result.setTcmInventoryHistPk(((Number)element[i++]).longValue());
        result.setRevision(((Number)element[i++]).longValue());
        result.setBusinessUnit((String) element[i++]);
        result.setDateRevised((element[i] != null) ? (Date)element[i] : null);
        i++;
        result.setInventoryItemNumber((String) element[i++]);

        return result;
    }

    @Transactional
    public Boolean saveMaterialExpirSubOverrideObjects(Session session, List<MaterialExpirSupOverride> records){
        if (session != null) {
            for (MaterialExpirSupOverride object: records) {
                session.save(object);
            }
            return true;
        } else {
            return saveMaterialExpirSubOverrideObjects(records);
        }
    }

    @Transactional
    public Boolean saveMaterialExpirSubOverrideObjects(List<MaterialExpirSupOverride> records){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (MaterialExpirSupOverride object: records) {
                session.save(object);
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

    @Transactional
    public List<ImMaterialAllocation> getMaterialAllocationByElementId(long matAllocSnsn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "elementId", matAllocSnsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<ImMaterialAllocation> response = new ArrayList<>();
        response.addAll(queryList(ImMaterialAllocation.class, conditions));
        return response;
    }

    @Transactional
    public List<MaterialExpirSupOverride> getMaterialExpirSupOverrideList(List<Long> modLinkPks, String key, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "modLinkPk", modLinkPks));
        conditions.add(new QueryCondition(ConditionType.EQ, "modLinkFrom", key));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<MaterialExpirSupOverride> response = new ArrayList<>();
        response.addAll(queryList(MaterialExpirSupOverride.class, conditions));
        return response;
    }

    @Transactional
    public List<Long> getTransactionPkList(Session session, List<Long> transactionSnList, List<String> buList) {
        StringBuilder sql = new StringBuilder(4096);
        sql.append("SELECT TCM_TRANSACTION.TCM_TRANSACTION_PK ");
        sql.append(" FROM TCM_TRANSACTION TCM_TRANSACTION");
        sql.append(" WHERE STATUS_TYPE = 'IN' ");
        sql.append(" AND " + getInClause("TRANSACTION_SN", transactionSnList));
        sql.append(" AND BUSINESS_UNIT IN (:buList) ");

        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);

        List<Object> queryResponse = query.list();
        List<Long> response = new ArrayList<>();
        for(Object element : queryResponse) {
            response.add(((BigDecimal) element).longValue());
        }
        return response;
    }

    @Transactional
    public List<String> getAllLotCodesForInventoryNumber(String businessUnit, String inventoryNumber) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select LOT_CODE \n");
        sql.append("from TCM_INVENTORY \n");
        sql.append("where (R_STATUS = 'A') \n");
        sql.append("and (BUSINESS_UNIT  = :businessUnit) \n");
        sql.append("and (INVENTORY_ITEM_NUMBER  = :inventoryNumber) \n ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("inventoryNumber", inventoryNumber);

        return query.list();
    }

    @Transactional
    public List<String> getAllPartNumberForInverntoryNumber(String businessUnit, String inventoryNumber) {
        List<String> response = null;

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {

            tx = session.beginTransaction();
            tx.setTimeout(10000);

            StringBuilder sql = new StringBuilder(2048);

            sql.append("select PART_NUMBER \n");
            sql.append("from TCM_INVENTORY \n");
            sql.append("where (R_STATUS = 'A') \n");
            sql.append("and (BUSINESS_UNIT  = :businessUnit) \n");
            sql.append("and (INVENTORY_ITEM_NUMBER  = :inventoryNumber) \n ");
            sql.append("and (PART_NUMBER IS NOT NULL) \n ");

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("inventoryNumber", inventoryNumber);

            response = query.list();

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

        if(response == null) {
            response = new ArrayList<>();
        }
        return response;
    }

    @Transactional
    public List<SnLowerLevel> getSnLowerLevelList(long ulSn, BigDecimal ulRev, String llPartNumber, List<String> businessUnitList) {
        List<SnLowerLevel> response = null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "llUlsn", ulSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", ulRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "llPartNumber", llPartNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        response = queryList(SnLowerLevel.class, conditions);
        return response;
    }

    @Transactional
    public Boolean saveSnLowerLevel(SnLowerLevel record, boolean isNew){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        if(record.getComponentId() == 0) {
            ZNextId zNextIdSnUpperLevel = getNext("SN_LOWER_LEVEL", record.getBusinessUnit(), "COMPONENT_ID");
            record.setComponentId(zNextIdSnUpperLevel.getNextId());
            record.setComponentRev(1);
        }
        try {
            tx = session.beginTransaction();
            if (isNew) {
                if (record.getLlsn() == 0) {
                    ZNextId zNextIdSnUpperLevel = getNext("SN_LOWER_LEVEL", record.getBusinessUnit(), "LLSN");
                    record.setLlsn(zNextIdSnUpperLevel.getNextId());
                }
                session.save(record);
            } else {
                session.update(record);
            }
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    @Transactional
    public List<ImMaterialAllocation> getNotCuredMaterialAllocationForWorkOrder(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ImMaterialAllocation> criteria = builder.createQuery(ImMaterialAllocation.class);
        Root<ImMaterialAllocation> root = criteria.from(ImMaterialAllocation.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("workOrder"), workOrder));
        predicates.add(builder.or(builder.notEqual(root.get("isCured"), "T"), builder.isNull(root.get("isCured"))));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ImMaterialAllocation> inventory = session.createQuery(criteria).getResultList();
        return inventory;
    }

    @Transactional
    public TcmInventory getLatestInventoryByUpperLevelWorkOrder(List<String> workOrderList, String businessUnit) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT TCM_INVENTORY.* FROM SN_UPPER_LEVEL SN_UPPER_LEVEL \n");
        sql.append("    INNER JOIN TCM_INVENTORY TCM_INVENTORY \n");
        sql.append("        ON TCM_INVENTORY.INVENTORY_ITEM_NUMBER = SN_UPPER_LEVEL.INVENTORY_ITEM_NUMBER \n");
        sql.append("        AND TCM_INVENTORY.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT \n");
        sql.append("        WHERE SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit \n");
        sql.append("        AND SN_UPPER_LEVEL.WORK_ORDER IN (:workOrderList) \n");
        sql.append("        AND TCM_INVENTORY.R_STATUS = 'A' \n");
        sql.append("        ORDER BY TCM_INVENTORY.DATE_REVISED DESC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), TcmInventory.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("workOrderList", workOrderList);

        List<TcmInventory> inventoryList = query.list();

        return inventoryList.get(0);
    }


    @Transactional
    public TCMAllocationStatus getTcmAllocationStatus (String businessUnit, String defaultForNewAllocation) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,  "businessUnit", businessUnit ) );
        conditions.add(new QueryCondition(ConditionType.EQ,  "active", "A" ) );
        if (defaultForNewAllocation != null) {
            conditions.add(new QueryCondition(ConditionType.EQ,  "defaultForNewAllocation", defaultForNewAllocation));
        }
        List<TCMAllocationStatus> results = queryList(TCMAllocationStatus.class, conditions, session);
        TCMAllocationStatus response = null;
        if(results != null && !results.isEmpty()) {
            response = results.get(0);
        }
        return response;
    }

    @Transactional
    public List<DuplicateInventoryForSingleUseItemNumberResultDTO> getDuplicateInventoryForMatAllocWarning(List<String> businessUnitList, String inventoryItemNumber, String partNumber) {
        StringBuilder sql = new StringBuilder(6144);

        sql.append("SELECT IM_MATERIAL_ALLOCATION.WORK_ORDER, \n");
        sql.append("    G_WORK_ORDERS.PART_NUMBER AS WORK_ORDER_PART_NUMBER, \n");
        sql.append("    TCM_INVENTORY.PART_NUMBER AS INVENTORY_PART_NUMBER \n");
        sql.append("FROM IM_MATERIAL_ALLOCATION \n");
        sql.append("LEFT JOIN TCM_INVENTORY \n");
        sql.append("    ON IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER \n");
        sql.append("    AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_WORK_ORDERS \n");
        sql.append("    ON G_WORK_ORDERS.WORK_ORDER = IM_MATERIAL_ALLOCATION.WORK_ORDER \n");
        sql.append("    AND G_WORK_ORDERS.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT \n");
        sql.append("WHERE IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER = :inventoryItemNumber \n");
        sql.append("AND TCM_INVENTORY.PART_NUMBER = :partNumber \n");
        sql.append("AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT IN :businessUnitList \n");
        sql.append("AND TCM_INVENTORY.R_STATUS = 'A' ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("inventoryItemNumber", inventoryItemNumber);
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnitList", businessUnitList);

        List<Object[]> queryResponse = query.list();

        List<DuplicateInventoryForSingleUseItemNumberResultDTO> result = new ArrayList<>();

        for(Object item[]: queryResponse) {
            DuplicateInventoryForSingleUseItemNumberResultDTO addItem = new DuplicateInventoryForSingleUseItemNumberResultDTO();
            int index = 0;
            addItem.setWorkOrder((String) item[index++]);
            addItem.setWorkOrderPartNumber((String) item[index++]);
            addItem.setInventoryItemPartNumber((String) item[index++]);

            result.add(addItem);
        }

        return result;
    }

    @Transactional
    public List<TcmInventory> getInventoryListByPks(List<Long> inventoryPks) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "tcmInventoryPk", inventoryPks));
        return queryList(TcmInventory.class, conditions);
    }

    @Transactional
    public TcmInventory getInventoryByItemNumber(String inventoryItemNumber, String partNumber, List<String> businessunitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", inventoryItemNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessunitList));
        return querySingle(TcmInventory.class, conditions);
    }

    @Transactional
    public List<SfeMaterialAllocationDTO> getSfeMaterialAllocationList(List<String> workOrderList, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2056);
        sql.append("SELECT IM_MATERIAL_ALLOCATION.WORK_ORDER, ");
        sql.append("       IM_MATERIAL_ALLOCATION.COOLER_EXPIRATION_DATE, ");
        sql.append("       IM_MATERIAL_ALLOCATION.REMAINING_COOLER_MINUTES, ");
        sql.append("       TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, ");
        sql.append("       TCM_TRANSACTION.ROOM_TEMP_EXPIRATION, ");
        sql.append("       TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE, ");
        sql.append("       IM_MATERIAL_ALLOCATION.MAT_HANDLING_LIFE_EXP_DATE ");
        sql.append("FROM IM_MATERIAL_ALLOCATION IM_MATERIAL_ALLOCATION ");
        sql.append("LEFT JOIN TCM_INVENTORY TCM_INVENTORY ");
        sql.append("       ON ( IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER ");
        sql.append("       AND TCM_INVENTORY.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("LEFT JOIN G_WORK_ORDERS G_WORK_ORDERS ");
        sql.append("       ON ( IM_MATERIAL_ALLOCATION.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER ");
        sql.append("       AND G_WORK_ORDERS.BUSINESS_UNIT IN ( :businessUnitList ) ) ");
        sql.append("LEFT JOIN TCM_TRANSACTION TCM_TRANSACTION ");
        sql.append("       ON (TCM_TRANSACTION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER ");
        sql.append("       AND TCM_TRANSACTION.STATUS_TYPE = 'OUT' ");
        sql.append("       AND TCM_TRANSACTION.R_STATUS = 'A' ");
        sql.append("       AND TCM_TRANSACTION.TRANSACTION_SN = TCM_INVENTORY.TRANSACTION_SN ");
        sql.append("       AND TCM_TRANSACTION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT) ");
        sql.append("WHERE IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = :businessUnit ");
        sql.append("       AND IM_MATERIAL_ALLOCATION.DATE_CURED IS NULL ");

        List<String> workOrdersWithQuote = new ArrayList<>();
        for (String item : workOrderList) {
            workOrdersWithQuote.add(StringHelper.stringToSQLString(item));
        }
        sql.append("       AND " + getInClause("IM_MATERIAL_ALLOCATION.WORK_ORDER", workOrdersWithQuote));

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> queryResponse = query.list();

        List<SfeMaterialAllocationDTO> response = queryResponse.stream()
                .map(element -> new SfeMaterialAllocationDTO(element))
                .collect(Collectors.toList());

        return response;
    }

    @Transactional
    public List<TCMInventoryRecordDTO> getAllActiveTcmInventory(String sqlCondition, List<String> businessUnitList, List<Long> historyList, QueryOptionsDTO qOptions) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT DISTINCT TCM_INVENTORY.TCM_INVENTORY_PK, \n");
        sql.append("        TCM_INVENTORY.PART_NUMBER, \n");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, \n");
        sql.append("        TCM_INVENTORY.INVENTORY_ITEM_NUMBER, \n");
        sql.append("        TCM_INVENTORY.BUSINESS_UNIT, \n");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE \n");
        sql.append("FROM TCM_INVENTORY \n");
        sql.append("WHERE TCM_INVENTORY.BUSINESS_UNIT IN ( :businessUnitList ) ");
        if (historyList.size() > 0) {
            sql.append("AND TCM_INVENTORY.TCM_INVENTORY_PK NOT IN ( :historyList ) ");
        }
        sql.append("AND " + sqlCondition);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        qOptions.setQueryParameter(query, sql.toString());
        if (historyList.size() > 0) {
            query.setParameterList("historyList", historyList);
        }

        List<Object[]> queryResponse = query.list();

        List<TCMInventoryRecordDTO> results = new ArrayList<>();
        for(Object item[] : queryResponse) {
            TCMInventoryRecordDTO inventory = new TCMInventoryRecordDTO();
            int it = 0;
            inventory.setTcmInventoryPk((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
            it++;
            inventory.setPartNumber((item[it] != null) ? (String)item[it] : null);
            it++;
            inventory.setShelfLifeExpirationDate((item[it] != null) ? (Date)item[it] : null);
            it++;
            inventory.setInventoryItemNumber((item[it] != null) ? (String)item[it] : null);
            it++;
            inventory.setBusinessUnit((item[it] != null) ? (String)item[it] : null);
            it++;
            inventory.setShelfLifeWipExpirationDate((item[it] != null) ? (Date)item[it] : null);
            results.add(inventory);
        }

        return results;
    }

    @Transactional
    public List<ViewTransactionDTO> getAllActiveViewTransaction(String sqlCondition, List<String> businessUnitList, List<Long> historyList, QueryOptionsDTO qOptions) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT TCM_TRANSACTION.TCM_TRANSACTION_PK, \n");
        sql.append("        TCM_INVENTORY.PART_NUMBER, \n");
        sql.append("        TCM_TRANSACTION.SHELF_LIFE_EXPIRATION_DATE, \n");
        sql.append("        TCM_TRANSACTION.ROOM_TEMP_EXPIRATION, \n");
        sql.append("        TCM_TRANSACTION.BUSINESS_UNIT, \n");
        sql.append("        TCM_TRANSACTION.INVENTORY_ITEM_NUMBER \n");
        sql.append("FROM TCM_TRANSACTION \n");
        sql.append("LEFT JOIN TCM_INVENTORY \n");
        sql.append("        ON TCM_TRANSACTION.TRANSACTION_SN = TCM_INVENTORY.TRANSACTION_SN \n");
        sql.append("        AND TCM_TRANSACTION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT \n");
        sql.append("        AND TCM_INVENTORY.R_STATUS = 'A' \n");
        sql.append("WHERE TCM_TRANSACTION.R_STATUS = 'A' AND TCM_TRANSACTION.BUSINESS_UNIT IN ( :businessUnitList ) ");
        if (historyList.size() > 0) {
            sql.append("AND TCM_TRANSACTION.TCM_TRANSACTION_PK NOT IN ( :historyList ) ");
        }
        sql.append("AND " + sqlCondition);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        if (historyList.size() > 0) {
            query.setParameterList("historyList", historyList);
        }
        qOptions.setQueryParameter(query, sql.toString());

        List<Object[]> queryResponse = query.list();
        List<ViewTransactionDTO> results = new ArrayList();

        for(Object item[] : queryResponse) {
            ViewTransactionDTO viewTransactionDTO = new ViewTransactionDTO();
            int it = 0;
            viewTransactionDTO.setTcmTransactionPk((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
            it++;
            viewTransactionDTO.setPartNumber((item[it] != null) ? (String)item[it] : null);
            it++;
            viewTransactionDTO.setShelfLifeExpirationDate((item[it] != null) ? (Date)item[it] : null);
            it++;
            viewTransactionDTO.setRoomTemperatureExpirationDate((item[it] != null) ? (Date)item[it] : null);
            it++;
            viewTransactionDTO.setBusinessUnit((item[it] != null) ? (String)item[it] : null);
            it++;
            viewTransactionDTO.setInventoryItemNumber((item[it] != null) ? (String)item[it] : null);
            results.add(viewTransactionDTO);
        }

        return results;
    }

    @Transactional
    public List<ViewAllocationDTO> getAllActiveViewAllocation(String sqlCondition, List<String> businessUnitList, List<Long> historyList, QueryOptionsDTO qOptions) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT IM_MATERIAL_ALLOCATION.IM_MATERIAL_ALLOCATION_PK, \n");
        sql.append("        TCM_INVENTORY.PART_NUMBER, \n");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, \n");
        sql.append("        IM_MATERIAL_ALLOCATION.COOLER_EXPIRATION_DATE, \n");
        sql.append("        IM_MATERIAL_ALLOCATION.REMAINING_COOLER_MINUTES, \n");
        sql.append("        TCM_TRANSACTION.ROOM_TEMP_EXPIRATION, \n");
        sql.append("        TCM_TRANSACTION.BUSINESS_UNIT, \n");
        sql.append("        IM_MATERIAL_ALLOCATION.WORK_ORDER, \n");
        sql.append("        IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER, \n");
        sql.append("        TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE \n");
        sql.append("FROM IM_MATERIAL_ALLOCATION \n");
        sql.append("LEFT JOIN TCM_INVENTORY \n");
        sql.append("        ON TCM_INVENTORY.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER \n");
        sql.append("        AND TCM_INVENTORY.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT \n");
        sql.append("        AND TCM_INVENTORY.R_STATUS = 'A' \n");
        sql.append("LEFT JOIN TCM_TRANSACTION \n");
        sql.append("        ON TCM_TRANSACTION.TRANSACTION_SN = TCM_INVENTORY.TRANSACTION_SN \n");
        sql.append("        AND TCM_TRANSACTION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT \n");
        sql.append("        AND TCM_TRANSACTION.R_STATUS = 'A' \n");
        sql.append("WHERE IM_MATERIAL_ALLOCATION.DATE_CURED IS NULL AND IM_MATERIAL_ALLOCATION.BUSINESS_UNIT IN ( :businessUnitList ) ");
        if (historyList.size() > 0) {
            sql.append("AND IM_MATERIAL_ALLOCATION.IM_MATERIAL_ALLOCATION_PK NOT IN ( :historyList ) ");
        }
        sql.append("AND " + sqlCondition);

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        if (historyList.size() > 0) {
            query.setParameterList("historyList", historyList);
        }
        qOptions.setQueryParameter(query, sql.toString());

        List<Object[]> queryResponse = query.list();
        List<ViewAllocationDTO> results = new ArrayList();

        for(Object item[] : queryResponse) {
            ViewAllocationDTO viewAllocationDTO = new ViewAllocationDTO();
            int it = 0;
            viewAllocationDTO.setImMaterialAllocationPk((item[it] != null) ? ((BigDecimal) item[it]).longValue() : 0);
            it++;
            viewAllocationDTO.setPartNumber((item[it] != null) ? (String)item[it] : null);
            it++;
            viewAllocationDTO.setShelfLifeExpirationDate((item[it] != null) ? (Date)item[it] : null);
            it++;
            viewAllocationDTO.setCoolerExpirationDate((item[it] != null) ? (Date)item[it] : null);
            it++;
            viewAllocationDTO.setRemainingCoolerMinutes((item[it] != null) ? ((BigDecimal) item[it]).longValue() : null);
            it++;
            viewAllocationDTO.setRoomTemperatureExpirationDate((item[it] != null) ? (Date)item[it] : null);
            it++;
            viewAllocationDTO.setBusinessUnit((item[it] != null) ? (String)item[it] : null);
            it++;
            viewAllocationDTO.setWorkOrder((item[it] != null) ? (String)item[it] : null);
            it++;
            viewAllocationDTO.setInventoryItemNumber((item[it] != null) ? (String)item[it] : null);
            it++;
            viewAllocationDTO.setShelfLifeWipExpirationDate((item[it] != null) ? (Date)item[it] : null);
            results.add(viewAllocationDTO);
        }

        return results;
    }

    @Transactional
    public List<MaterialAllocationDTO> getMaterialAllocationsWithDetailByPkList(List<Long> materialAllocationPkList) {
        Session session = sessionFactory.getCurrentSession();
        return getMaterialAllocationsWithDetailByPkList(session, materialAllocationPkList);
    }

    @Transactional
    public List<MaterialAllocationDTO> getMaterialAllocationsWithDetailByPkList(Session session, List<Long> materialAllocationPkList) {
        List<MaterialAllocationDTO> response = new ArrayList<>();
        if (materialAllocationPkList.isEmpty()) {
            return response;
        }

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT IM_MATERIAL_ALLOCATION.IM_MATERIAL_ALLOCATION_PK, \n");
        sql.append("    TCM_TRANSACTION.ROOM_TEMP_EXPIRATION \n");
        sql.append("FROM IM_MATERIAL_ALLOCATION \n");
        sql.append("LEFT JOIN TCM_TRANSACTION \n");
        sql.append("    ON TCM_TRANSACTION.TRANSACTION_SN = IM_MATERIAL_ALLOCATION.TRANSACTION_SN \n");
        sql.append("    AND TCM_TRANSACTION.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT \n");
        sql.append("    AND TCM_TRANSACTION.R_STATUS = 'A' \n");
        sql.append("WHERE IM_MATERIAL_ALLOCATION.IM_MATERIAL_ALLOCATION_PK IN ( :materialAllocationPkList ) \n");
        sql.append("ORDER BY IM_MATERIAL_ALLOCATION_PK ASC ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("materialAllocationPkList", materialAllocationPkList);

        List<Object[]> queryResponse = query.list();
        for(Object[] element: queryResponse){
            MaterialAllocationDTO newRecord = new MaterialAllocationDTO();
            int i = 0;
            newRecord.setImMaterialAllocationPk(((Number)element[i++]).longValue());
            newRecord.setRoomTemperatureExpirationDate((Date) element[i++]);
            response.add(newRecord);
        };

        return response;
    }

    @Transactional
    public Boolean checkWorkOrderAllocationStatus( String workOrder, String businessUnit, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return checkWorkOrderAllocationStatus(session, workOrder, businessUnit, businessUnitList);
    }
    @Transactional
    public Boolean checkWorkOrderAllocationStatus(Session session, String workOrder, String businessUnit, List<String> businessUnitList) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT 1 \n");
        sql.append("FROM IM_MATERIAL_ALLOCATION \n");
        sql.append("LEFT JOIN SN_LOWER_LEVEL ON IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK \n");
        sql.append("LEFT JOIN TCM_INVENTORY  ON TCM_INVENTORY.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER AND TCM_INVENTORY.BUSINESS_UNIT IN ( :businessUnitList ) \n");
        sql.append("AND TCM_INVENTORY.PART_NUMBER = SN_LOWER_LEVEL.LL_PART_NUMBER \n");
        sql.append("LEFT JOIN TCM_TRANSACTION ON TCM_TRANSACTION.TRANSACTION_SN = IM_MATERIAL_ALLOCATION.TRANSACTION_SN AND TCM_TRANSACTION.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN TCM_INV_STAT ON TCM_TRANSACTION.INVENTORY_STATUS = TCM_INV_STAT.INVENTORY_STATUS AND TCM_INV_STAT.BUSINESS_UNIT IN ( :businessUnitList ) \n");
        sql.append("WHERE IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND TCM_INVENTORY.R_STATUS = 'A' \n");
        sql.append("AND (SN_LOWER_LEVEL.LL_ULSN IS NULL OR SN_LOWER_LEVEL.UL_REV =  \n");
        sql.append("  (SELECT MAX(SN_UPPER_LEVEL.UL_REV)  \n");
        sql.append("  FROM SN_UPPER_LEVEL  \n");
        sql.append("  WHERE SN_LOWER_LEVEL.LL_ULSN = SN_UPPER_LEVEL.ULSN  \n");
        sql.append("  AND SN_LOWER_LEVEL.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT))  \n");
        sql.append("AND SN_LOWER_LEVEL.ISSUED_QUANTITY > 0\n");
        sql.append("AND IM_MATERIAL_ALLOCATION.WORK_ORDER = :workOrder  \n");
        sql.append("AND TCM_INV_STAT.STATUS IS NOT NULL  \n");
        sql.append("AND TCM_INV_STAT.STATUS <> 'OUT'  \n");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);

        List<Object[]> queryResponse = query.list();

        return queryResponse.size() > 0;

    }
}
