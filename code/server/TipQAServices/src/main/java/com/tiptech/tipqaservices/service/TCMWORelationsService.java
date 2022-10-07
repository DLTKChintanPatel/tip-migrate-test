// LINT_TAG 263B36A264B93FEC609E983D4A8B04E071A33320EB4C74C067EE0AA00ED88CEA
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GWorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import com.tiptech.tipqadatamodel.dao.TCMWORelationDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import com.tiptech.tipqadatamodel.dto.MaterialInfoQueryResultDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOChildRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOPatchRelationsRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOPatchRelationsResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOPatchRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationChildDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationsRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOValidateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ViewAllocationResponseDTO;
import com.tiptech.tipqadatamodel.dto.ViewAllocationsChildResponseDTO;
import com.tiptech.tipqadatamodel.dto.WOMaterialInfoResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.TCMWORelationChildResponseDTO;
import com.tiptech.tipqaservices.dto.TCMWORelationsResponseDTO;
import com.tiptech.tipqaservices.dto.TCMWOValidateResponseDTO;
import com.tiptech.tipqaservices.error.ResourceNotFound;
import com.tiptech.tipqaservices.error.UnsupportedBusinessUnit;
import org.apache.logging.log4j.util.Strings;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.exception.ConstraintViolationException;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.StringJoiner;
import java.util.stream.Collectors;

@Service(value = "TCMWORelationsService")
@Scope("singleton")
public class TCMWORelationsService {
    
    @Autowired
    private TCMWORelationDAO tCMWORelationDAO;
    
    @Autowired
    private GWorkOrderDAO workOrderDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private SessionFactory factory;
    
    @Autowired
    private DateUtils dateUtils;

    List<String> getBusinessUnits() {
        return businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
    }

    public TCMWORelationChildResponseDTO getByChild(TCMWOChildRequestDTO request) throws Exception {
        TCMWORelationChildResponseDTO response = new TCMWORelationChildResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GWorkOrdersWithPartDescription workOrder = tCMWORelationDAO.getGWorkOrderWithPartDetails(request.getChildIdentifier(), true,  businessUnitList);
        if (Objects.isNull(workOrder)) {
            throw new Exception("PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER");
        }
        response.setTcmWoRelationChild(new TCMWORelationChildDTO(workOrder));
        return response;
    }

    public TCMWORelationsResponseDTO getRelationsList(TCMWORelationsRequestDTO request) {
        TCMWORelationsResponseDTO response = new TCMWORelationsResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<TCMWORelation> tcmWoRelationList = tCMWORelationDAO.getRelationsList(request.getParentIdentifier(), request.getrStatus(), businessUnitList);
        List<TCMWORelationDTO> tcmWoRelDtoList = new ArrayList<TCMWORelationDTO>();
        for (TCMWORelation tcmWoRelation : tcmWoRelationList) {
            tcmWoRelDtoList.add(new TCMWORelationDTO(tcmWoRelation));
        }
        response.setTcmWoRelationList(tcmWoRelDtoList);
        return response;
    }

    public TCMWOValidateResponseDTO validate(TCMWOValidateRequestDTO request) throws Exception {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Transaction transaction;
        TCMWORelationDTO result = new TCMWORelationDTO();
        TCMWOValidateResponseDTO response = new TCMWOValidateResponseDTO();
        Session session = factory.openSession();
        try {
                transaction = session.beginTransaction();
                transaction.setTimeout(1000);

                final GWorkOrders parentWorkOrder = workOrderDAO.getByWorkOrder(request.getParent(), true, businessUnitList);
                if (Objects.isNull(parentWorkOrder)) {
                    throw new Exception("PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER");
                }

                final GWorkOrdersWithPartDescription childWorkOrder = tCMWORelationDAO.getGWorkOrderWithPartDetails(request.getChild(), ("A").equals(request.getrStatus()), businessUnitList);
                if (Objects.isNull(childWorkOrder)) {
                    throw new Exception("PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER");
                }

                final TCMWORelation relation = tCMWORelationDAO.getRelation(request.getParent(), request.getChild(), request.getrStatus(), businessUnitList);
                if (!Objects.isNull(relation)) {
                    throw new Exception("THE_TARGET_COMBINATION_ALREADY_EXISTS");
                }
                
                final TCMWORelation children = tCMWORelationDAO.getRelationByChildName(request.getChild());
                if (!Objects.isNull(children)) {
                    throw new Exception("The Child Work Order entered is already associated to a Parent Work Order ( "+children.getParentName()+" )");
                }
                
                result.setParent(parentWorkOrder);
                result.setChild(childWorkOrder);
                result.setActive("A");
            } finally {
                if (session != null) {
                    session.close();
                }
            }
        response.setTcmWoRelation(result);
        return response;
    }
    
    public TCMWOPatchRelationsResponseDTO patchRelations(TCMWOPatchRelationsRequestDTO request) throws Exception {
        Transaction transaction;
        List<TCMWOPatchRequestDTO> patch = request.getTcmWoPatchList();
        TCMWOPatchRelationsResponseDTO response = new TCMWOPatchRelationsResponseDTO();
        Session session = factory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(2000);
             List<TCMWORelation> createList = null;
             List<TCMWORelation> updateList = null;
             List<TCMWORelation> deleteList = null;
            try {
                createList = patch.stream()
                        .filter(it -> "C".equals(it.getMeta().getIntent()))
                        .map(this::mapToEntity)
                        .map(this::setAuthor)
                        .map(this::activateRelation)
                        .collect(Collectors.toList());
                
                tCMWORelationDAO.saveOrUpdateObjects(createList);

                updateList = patch.stream()
                        .filter(it -> "U".equals(it.getMeta().getIntent()))
                        .map(this::fetchEffectiveId)
                        .map(this::mapToEntity)
                        .map(this::setAuthor)
                        .map(this::validateBusinessUnit)
                        .collect(Collectors.toList());
                
                tCMWORelationDAO.saveOrUpdateObjects(updateList);

                deleteList = patch.stream()
                        .filter(it -> "D".equals(it.getMeta().getIntent()))
                        .map(this::fetchEffectiveId)
                        .map(this::mapToEntity)
                        .map(this::setAuthor)
                        .map(this::deactivateRelation)
                        .map(this::validateBusinessUnit)
                        .collect(Collectors.toList());
                
                tCMWORelationDAO.deleteObjects(deleteList);
                
            } catch (ConstraintViolationException e) {
                throw new Exception("THE_TARGET_CHILD_ALREADY_EXISTS");
            }
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    private TCMWORelation mapToEntity(TCMWOPatchRequestDTO c) {
        TCMWORelation e = new TCMWORelation();
        e.setTcmWoRelationPk(c.getTcmWoRelationPk());
        e.setBusinessUnit(userInfo.getBusinessUnit());
        e.setParentName(c.getParentName());
        e.setChildName(c.getChildName());
        e.setPartNumber(c.getPartNumber());
        e.setDescription(c.getDescription());
        e.setQuantity(c.getQuantity().longValue());
        e.setScheduledDate(c.getScheduledDate());
        e.setReleaseDate(c.getReleaseDate());
        e.setActive(c.getActive());
        return e;
    }

    private TCMWOPatchRequestDTO fetchEffectiveId(TCMWOPatchRequestDTO c) {
        final String previousChild = c.getMeta().getChildWorkOrder();
        final String currentChild = c.getChildName();
        final String targetChild = !Strings.isBlank(previousChild) ? previousChild : currentChild;
        final TCMWORelation e = tCMWORelationDAO.getRelation(c.getParentName(), targetChild, c.getActive(), getBusinessUnits());
        if (Objects.isNull(e)) {
            throw new ResourceNotFound("THE_TARGET_RELATION_DOES_NOT_EXIST");
        }
        c.setTcmWoRelationPk(e.getTcmWoRelationPk());
        return c;
    }

    private TCMWORelation setAuthor(TCMWORelation c) {
        try {
                c.setAuthor(userInfo.getLoginId());
                c.setAuthoredAt(dateUtils.getDateTime());
        } catch(SQLException sqe) {
            sqe.printStackTrace();
        }
        return c;
    }

    public TCMWORelation validateBusinessUnit(TCMWORelation e) {
        if (!e.getBusinessUnit().equals(userInfo.getBusinessUnit())) {
            throw new UnsupportedBusinessUnit("Expected {" + userInfo.getBusinessUnit() + "}, Found " + e.getBusinessUnit());
        }
        return e;
    }

    private TCMWORelation activateRelation(TCMWORelation c) {
        c.setActive("A");
        return c;
    }

    private TCMWORelation deactivateRelation(TCMWORelation c) {
        c.setActive("I");
        return c;
    }
    
    // WO Material Info
    
    public ViewAllocationResponseDTO getMaterialInfo(String parentWorkOrder, boolean active) {
        StringJoiner sql = new StringJoiner(" ");
        sql.add("SELECT DISTINCT")
                .add("TCM_WO_RELATION.P_NAME,")
                .add("(SELECT G_WORK_ORDERS.PART_NUMBER FROM G_WORK_ORDERS WHERE WORK_ORDER = P_NAME AND BUSINESS_UNIT IN (:businessUnits)) P_PART,")
                .add("TCM_WO_RELATION.C_NAME,")
                .add("TCM_WO_RELATION.PART_NUMBER,")
                .add("TCM_WO_RELATION.DESCRIPTION,")
                .add("RI_PO_LINE_ITEM.SUPPLIER,")
                .add("TCM_INVENTORY.INVENTORY_ITEM_NUMBER,")
                .add("TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE,")
                .add("TCM_TRANSACTION.ROOM_TEMP_EXPIRATION,")
                .add("TCM_INVENTORY.PRE_RELEASE_NUMBER,")
                .add("IM_MATERIAL_ALLOCATION.CURE_LOGIN_ID,")
                .add("IM_MATERIAL_ALLOCATION.OVEN_AUTOCLAVE, ")
                .add("IM_MATERIAL_ALLOCATION.MAT_HANDLING_LIFE_EXP_DATE, ")
                .add("TCM_TRANSACTION.REMAINING_ROOM_MINUTES");

        sql.add("FROM TCM_WO_RELATION");

        sql.add("LEFT JOIN IM_MATERIAL_ALLOCATION ON (")
                .add("IM_MATERIAL_ALLOCATION.WORK_ORDER = TCM_WO_RELATION.C_NAME")
                .add("AND")
                .add("IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = TCM_WO_RELATION.BUSINESS_UNIT)");

        sql.add("LEFT JOIN TCM_INVENTORY ON (")
                .add("TCM_INVENTORY.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER")
                .add("AND")
                .add("TCM_INVENTORY.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT)");

        sql.add("LEFT JOIN TCM_TRANSACTION ON (")
                .add("TCM_TRANSACTION.TRANSACTION_SN  = TCM_INVENTORY.TRANSACTION_SN")
                .add("AND")
                .add("TCM_TRANSACTION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT)");

        sql.add("LEFT JOIN RI_PO_LINE_ITEM ON (")
                .add("RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER")
                .add("AND")
                .add("RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE")
                .add("AND")
                .add("RI_PO_LINE_ITEM.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT)");

        sql.add("WHERE TCM_WO_RELATION.P_NAME = :workOrder")
                .add("AND")
                .add("TCM_WO_RELATION.R_STATUS = :rStatus")
                .add("AND")
                .add("TCM_WO_RELATION.BUSINESS_UNIT IN (:businessUnits)");
        ViewAllocationResponseDTO result = new ViewAllocationResponseDTO();
        Session session = factory.openSession();
        try {
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("workOrder", parentWorkOrder);
            query.setParameter("rStatus", active ? "A" : "I");
            query.setParameterList("businessUnits", businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit()));

            List<MaterialInfoQueryResultDTO> results = new ArrayList<>();
            for (Object item : query.getResultList()) {
                Object[] raw = (Object[]) item;
                MaterialInfoQueryResultDTO record = new MaterialInfoQueryResultDTO(raw, userInfo.getLoginId());
                if (!Objects.isNull(raw[13])) {
                    BigDecimal remainingTime = (BigDecimal) raw[13];
                    String remainingRoomMinutes = remainingTime.toString() + "Min. (" +
                            (remainingTime.divide(BigDecimal.valueOf(60),1, BigDecimal.ROUND_HALF_EVEN)) + " HRS)";
                    record.setRemainingRoomMinutes(remainingRoomMinutes);
                }
                
                if (record.getMaterialHandlingExpirationDate() != null) {
                    record.setMaterialHandlingExpirationDate(
                            dateUtils.convertToBuTimeZone(record.getMaterialHandlingExpirationDate(), userInfo.getTimeZoneInfo().getTimeZone())
                    );
                }
                results.add(record);
            }

            result = new ViewAllocationResponseDTO(parentWorkOrder, dateUtils.getCurrentUTCDate());

            if ((long) results.size() < 1) {
                return result;
            }

            MaterialInfoQueryResultDTO first = results.get(0);
            result.setPartNumber(first.getParentPartNumber());
            for (MaterialInfoQueryResultDTO record : results) {
                DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
                String shelfLifeExpirationDate = new String();
                if(record.getShelfExpiresAt() != null){
                    shelfLifeExpirationDate = df.format(record.getShelfExpiresAt());
                }
                result.getChildrenWO().add(new ViewAllocationsChildResponseDTO(record, shelfLifeExpirationDate));
            }
            
            boolean isCured = true;
            for(MaterialInfoQueryResultDTO record : results) {
                if(StringHelper.isNullorEmpty(record.getAuthor())) {
                    isCured = false;
                }
            }
            result.setCured(isCured);
            result.setEarliestNonCuredAt(results.stream()
                    .filter(k -> !Objects.isNull(k.getAuthor()))
                    .filter(k -> k.getAuthor().isEmpty())
                    .filter(k -> !Objects.isNull(k.getRoomExpiresAt()))
                    .min(Comparator.comparing(k -> k.getRoomExpiresAt().getTime()))
                    .map(k -> k.getRoomExpiresAt().getTime())
                    .orElse(0L)
            );
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return result;
    }
    
    public WOMaterialInfoResponseDTO getMaterialInfoForMaterialAllocation(String parentWorkOrder, boolean active) {
        StringJoiner sql = new StringJoiner(" ");
        sql.add("SELECT DISTINCT")
                .add("IM_MATERIAL_ALLOCATION.WORK_ORDER PARENT_WORK_ORDER,")
                .add("G_WORK_ORDERS.PART_NUMBER PARENT_PART_NUMBER,")
                .add("TCM_INVENTORY.WORK_ORDER,")
                .add("TCM_INVENTORY.PART_NUMBER,")
                .add("G_ITEM_MASTER.PART_DESC,")
                .add("RI_PO_LINE_ITEM.SUPPLIER,")
                .add("TCM_INVENTORY.INVENTORY_ITEM_NUMBER,")
                .add("TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE,")
                .add("TCM_TRANSACTION.ROOM_TEMP_EXPIRATION,")
                .add("TCM_INVENTORY.PRE_RELEASE_NUMBER,")
                .add("IM_MATERIAL_ALLOCATION.CURE_LOGIN_ID,")
                .add("IM_MATERIAL_ALLOCATION.OVEN_AUTOCLAVE ");

        sql.add("FROM IM_MATERIAL_ALLOCATION");

        sql.add("LEFT JOIN TCM_INVENTORY ON (")
                .add("TCM_INVENTORY.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER")
                .add("AND")
                .add("TCM_INVENTORY.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT)");

        sql.add("LEFT JOIN TCM_TRANSACTION ON (")
                .add("TCM_TRANSACTION.TRANSACTION_SN  = TCM_INVENTORY.TRANSACTION_SN")
                .add("AND")
                .add("TCM_TRANSACTION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT)");

        sql.add("LEFT JOIN RI_PO_LINE_ITEM ON (")
                .add("RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER")
                .add("AND")
                .add("RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE")
                .add("AND")
                .add("RI_PO_LINE_ITEM.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT)");
        
        sql.add("LEFT JOIN G_WORK_ORDERS ON (")
                .add("G_WORK_ORDERS.WORK_ORDER = IM_MATERIAL_ALLOCATION.WORK_ORDER")
                .add("AND")
                .add("G_WORK_ORDERS.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT)");
        
        sql.add("LEFT JOIN G_ITEM_MASTER ON (")
                .add("TCM_INVENTORY.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER")
                .add("AND")
                .add("G_WORK_ORDERS.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT)");
                

        sql.add("WHERE IM_MATERIAL_ALLOCATION.WORK_ORDER = :workOrder")
                .add("AND")
                .add("IM_MATERIAL_ALLOCATION.BUSINESS_UNIT IN (:businessUnits)");
        WOMaterialInfoResponseDTO result = new WOMaterialInfoResponseDTO();
        Session session = factory.openSession();
        try {
            NativeQuery query = session.createNativeQuery(sql.toString());

            query.setParameter("workOrder", parentWorkOrder);
            query.setParameterList("businessUnits", businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit()));

            List<MaterialInfoQueryResultDTO> results = new ArrayList<>();
            for (Object item : query.getResultList()) {
                Object[] raw = (Object[]) item;
                results.add(new MaterialInfoQueryResultDTO(raw, null));
            }

            result = new WOMaterialInfoResponseDTO(parentWorkOrder, dateUtils.getCurrentUTCDate());

            if ((long) results.size() < 1) {
                return result;
            }

            MaterialInfoQueryResultDTO first = results.get(0);
            result.setPartNumber(first.getParentPartNumber());
            results.forEach(result::appendChild);
            
            boolean isCured = true;
            for(MaterialInfoQueryResultDTO record : results) {
                if(StringHelper.isNullorEmpty(record.getAuthor())) {
                   isCured = false;
                }
            }
            if(isCured) {
                result.setCured(isCured);
                return result;
            }

            result.setCured(false);
            result.setEarliestNonCuredAt(results.stream()
                    .filter(k -> Objects.isNull(k.getAuthor()) || k.getAuthor().isEmpty())
                    .filter(k -> !Objects.isNull(k.getRoomExpiresAt()))
                    .min(Comparator.comparing(k -> k.getRoomExpiresAt().getTime()))
                    .map(k -> k.getRoomExpiresAt().getTime())
                    .orElse(0L)
            );
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return result;
    }

    public ViewAllocationResponseDTO getMaterialInfoForMaterialAllocationReport(String parentWorkOrder, boolean active) {
        StringJoiner sql = new StringJoiner(" ");
        sql.add("SELECT DISTINCT")
                .add("IM_MATERIAL_ALLOCATION.WORK_ORDER PARENT_WORK_ORDER,")
                .add("G_WORK_ORDERS.PART_NUMBER PARENT_PART_NUMBER,")
                .add("TCM_INVENTORY.WORK_ORDER,")
                .add("TCM_INVENTORY.PART_NUMBER,")
                .add("G_ITEM_MASTER.PART_DESC,")
                .add("RI_PO_LINE_ITEM.SUPPLIER,")
                .add("TCM_INVENTORY.INVENTORY_ITEM_NUMBER,")
                .add("TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE,")
                .add("TCM_TRANSACTION.ROOM_TEMP_EXPIRATION,")
                .add("TCM_INVENTORY.PRE_RELEASE_NUMBER,")
                .add("IM_MATERIAL_ALLOCATION.CURE_LOGIN_ID,")
                .add("IM_MATERIAL_ALLOCATION.OVEN_AUTOCLAVE, ")
                .add("IM_MATERIAL_ALLOCATION.MAT_HANDLING_LIFE_EXP_DATE, ")
                .add("TCM_TRANSACTION.REMAINING_ROOM_MINUTES");
        

        sql.add("FROM IM_MATERIAL_ALLOCATION");

        sql.add(" LEFT JOIN SN_LOWER_LEVEL ")
                .add(" ON IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK ");

        sql.add("LEFT JOIN TCM_INVENTORY ON (")
                .add("TCM_INVENTORY.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER")
                .add("AND")
                .add("TCM_INVENTORY.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT")
                .add("AND")
                .add("TCM_INVENTORY.PART_NUMBER = SN_LOWER_LEVEL.LL_PART_NUMBER)");

        sql.add("LEFT JOIN TCM_TRANSACTION ON (")
                .add("TCM_TRANSACTION.TRANSACTION_SN  = IM_MATERIAL_ALLOCATION.TRANSACTION_SN")
                .add("AND")
                .add("TCM_TRANSACTION.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT)");

        sql.add("LEFT JOIN RI_PO_LINE_ITEM ON (")
                .add("RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER")
                .add("AND")
                .add("RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE")
                .add("AND")
                .add("RI_PO_LINE_ITEM.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT)");

        sql.add("LEFT JOIN G_WORK_ORDERS ON (")
                .add("G_WORK_ORDERS.WORK_ORDER = IM_MATERIAL_ALLOCATION.WORK_ORDER")
                .add("AND")
                .add("G_WORK_ORDERS.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT)");

        sql.add("LEFT JOIN G_ITEM_MASTER ON (")
                .add("TCM_INVENTORY.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER")
                .add("AND")
                .add("G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))");


        sql.add("WHERE IM_MATERIAL_ALLOCATION.WORK_ORDER = :workOrder")
                .add("AND")
                .add("IM_MATERIAL_ALLOCATION.BUSINESS_UNIT IN (:businessUnits)");

        sql.add(" AND (SN_LOWER_LEVEL.LL_ULSN IS NULL OR SN_LOWER_LEVEL.UL_REV = (SELECT MAX(SN_UPPER_LEVEL.UL_REV) ")
                .add("FROM SN_UPPER_LEVEL WHERE SN_LOWER_LEVEL.LL_ULSN = SN_UPPER_LEVEL.ULSN AND SN_LOWER_LEVEL.BUSINESS_UNIT = SN_UPPER_LEVEL.BUSINESS_UNIT)) ");
        ViewAllocationResponseDTO result = new ViewAllocationResponseDTO();
        Session session = factory.openSession();
        try {
            NativeQuery query = session.createNativeQuery(sql.toString());
             List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
            query.setParameter("workOrder", parentWorkOrder);
            query.setParameterList("businessUnits", businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit()));
            query.setParameterList("businessUnitList", businessUnitList);

            List<MaterialInfoQueryResultDTO> results = new ArrayList<>();
            for (Object item : query.getResultList()) {
                Object[] raw = (Object[]) item;
                MaterialInfoQueryResultDTO record = new MaterialInfoQueryResultDTO(raw, userInfo.getLoginId());
                if (!Objects.isNull(raw[13])) {
                    BigDecimal remainingTime = (BigDecimal) raw[13]; 
                    String remainingRoomMinutes = remainingTime.toString() + "Min. (" + 
                            (remainingTime.divide(BigDecimal.valueOf(60),1, BigDecimal.ROUND_HALF_EVEN)) + " HRS)";
                    record.setRemainingRoomMinutes(remainingRoomMinutes);
                }

                if (record.getMaterialHandlingExpirationDate() != null) {
                    record.setMaterialHandlingExpirationDate(
                            dateUtils.convertToBuTimeZone(record.getMaterialHandlingExpirationDate(), userInfo.getTimeZoneInfo().getTimeZone())
                    );
                }
                results.add(record);
            }

            result = new ViewAllocationResponseDTO(parentWorkOrder, dateUtils.getCurrentUTCDate());

            if ((long) results.size() < 1) {
                return result;
            }

            MaterialInfoQueryResultDTO first = results.get(0);
            result.setPartNumber(first.getParentPartNumber());
            for (MaterialInfoQueryResultDTO record : results) {
                DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
                String shelfLifeExpirationDate = new String();
                if(record.getShelfExpiresAt() != null){
                    shelfLifeExpirationDate = df.format(record.getShelfExpiresAt());
                }
                result.getChildrenWO().add(new ViewAllocationsChildResponseDTO(record, shelfLifeExpirationDate));
            }
            

            boolean isCured = true;
            for(MaterialInfoQueryResultDTO record : results) {
                if(StringHelper.isNullorEmpty(record.getAuthor())) {
                    isCured = false;
                }
            }
            result.setCured(isCured);
            result.setEarliestNonCuredAt(results.stream()
                    .filter(k -> !Objects.isNull(k.getRoomExpiresAt()))
                    .min(Comparator.comparing(k -> k.getRoomExpiresAt().getTime()))
                    .map(k -> k.getRoomExpiresAt().getTime())
                    .orElse(0L)
            );
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return result;
    }
}
