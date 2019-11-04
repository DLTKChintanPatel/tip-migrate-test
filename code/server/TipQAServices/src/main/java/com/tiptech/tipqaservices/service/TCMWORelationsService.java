// LINT_TAG 5BE79118FF58D0B4F24100D5EF9EBA1FB91D07F3D9D1833C9F0C30268BB9D013
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GWorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import com.tiptech.tipqadatamodel.dao.TCMWORelationDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import com.tiptech.tipqadatamodel.dto.MaterialInfoQueryResultDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOPatchRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationChildDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationDTO;
import com.tiptech.tipqadatamodel.dto.WOMaterialInfoResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.error.Conflict;
import com.tiptech.tipqaservices.error.ResourceNotFound;
import com.tiptech.tipqaservices.error.UnsupportedBusinessUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.StringJoiner;
import org.apache.logging.log4j.util.Strings;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.exception.ConstraintViolationException;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

@Service
public class TCMWORelationsService {
    private final TCMWORelationDAO relationDAO;
    private final GWorkOrderDAO workOrderDAO;
    private final BusinessUnitService unitService;
    private final UserInfo userInfo;
    private final SessionFactory factory;
    private final DateUtils dateUtils;

    @Autowired
    public TCMWORelationsService(
            TCMWORelationDAO relationDAO,
            BusinessUnitService unitService,
            GWorkOrderDAO workOrderDAO,
            SessionFactory factory,
            UserInfo userInfo,
            DateUtils dateUtils
    ) {
        this.relationDAO = relationDAO;
        this.unitService = unitService;
        this.userInfo = userInfo;
        this.workOrderDAO = workOrderDAO;
        this.factory = factory;
        this.dateUtils = dateUtils;
    }

    List<String> getBusinessUnits() {
        return unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );
    }

    public TCMWORelationChildDTO getByChild(String uniqueName) {

        final GWorkOrdersWithPartDescription workOrder = relationDAO.getGWorkOrderWithPartDetails(uniqueName, true, getBusinessUnits());

        if (Objects.isNull(workOrder)) {
            throw new ResourceNotFound("PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER");
        }

        return new TCMWORelationChildDTO(workOrder);
    }

    public List<TCMWORelationDTO> getRelationsList(String parent, boolean active) {
        return this.relationDAO.getRelationsList(parent, active, getBusinessUnits())
                .stream()
                .map(TCMWORelationDTO::new)
                .collect(Collectors.toList());
    }

    public TCMWORelationDTO validate(String parent, String child, boolean active) {
        final List<String> units = getBusinessUnits();
        units.removeAll(java.util.Collections.singleton(null));

        Transaction transaction;
        TCMWORelationDTO result = new TCMWORelationDTO();

        try (Session session = factory.openSession()) {
                transaction = session.beginTransaction();
                transaction.setTimeout(1000);

                final GWorkOrders parentWorkOrder = workOrderDAO.getByWorkOrder(parent, true, units);

                if (Objects.isNull(parentWorkOrder)) {
                    throw new ResourceNotFound("PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER");
                }

                final GWorkOrdersWithPartDescription childWorkOrder = relationDAO.getGWorkOrderWithPartDetails(child, active, units);

                if (Objects.isNull(childWorkOrder)) {
                    throw new ResourceNotFound("PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER");
                }

                final TCMWORelation relation = relationDAO.getRelation(parent, child, active, units);

                if (!Objects.isNull(relation)) {
                    throw new Conflict("THE_TARGET_COMBINATION_ALREADY_EXISTS");
                }
                final TCMWORelation children = relationDAO.getRelationByChildName(child);

                if(!Objects.isNull(children)) {
                    throw new Conflict("The Child Work Order entered is already associated to a Parent Work Order ( "+children.getParentName()+" )");
                }

                result.setParent(parentWorkOrder);
                result.setChild(childWorkOrder);
                result.setActive("A");
            }

        return result;
    }

    public void patchRelations(List<TCMWOPatchRequestDTO> patch) {
        Transaction transaction;
        try (Session session = factory.openSession()) {
            transaction = session.beginTransaction();
            transaction.setTimeout(2000);

            try {
                patch.stream()
                        .filter(it -> "C".equals(it.getMeta().getIntent()))
                        .map(this::mapToEntity)
                        .map(this::setAuthor)
                        .map(this::activateRelation)
                        .forEach(relationDAO::createRelation);

                patch.stream()
                        .filter(it -> "U".equals(it.getMeta().getIntent()))
                        .map(this::fetchEffectiveId)
                        .map(this::mapToEntity)
                        .map(this::setAuthor)
                        .map(this::validateBusinessUnit)
                        .forEach(relationDAO::updateRelation);

                patch.stream()
                        .filter(it -> "D".equals(it.getMeta().getIntent()))
                        .map(this::fetchEffectiveId)
                        .map(this::mapToEntity)
                        .map(this::setAuthor)
                        .map(this::deactivateRelation)
                        .map(this::validateBusinessUnit)
                        .forEach(relationDAO::deleteRelation);
            } catch (ConstraintViolationException e) {
                throw new Conflict("THE_TARGET_CHILD_ALREADY_EXISTS");
            }
        }
    }

    private TCMWORelation mapToEntity(TCMWOPatchRequestDTO c) {
        TCMWORelation e = new TCMWORelation();
        e.setId(c.getId());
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
        final String previousChild = c.getMeta().getTarget();
        final String currentChild = c.getChildName();

        final String targetChild = !Strings.isBlank(previousChild) ? previousChild : currentChild;

        final TCMWORelation e = relationDAO.getRelation(c.getParentName(), targetChild, "A".equals(c.getActive()), getBusinessUnits());

        if (Objects.isNull(e)) {
            throw new ResourceNotFound("THE_TARGET_RELATION_DOES_NOT_EXIST");
        }

        c.setId(e.getId());
        return c;
    }

    private TCMWORelation setAuthor(TCMWORelation c) {
        c.setAuthor(userInfo.getLoginId());
        c.setAuthoredAt(dateUtils.getDateTime());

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

    public WOMaterialInfoResponseDTO getMaterialInfo(String parentWorkOrder, boolean active) {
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
                .add("IM_MATERIAL_ALLOCATION.OVEN_AUTOCLAVE");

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
        WOMaterialInfoResponseDTO result = new WOMaterialInfoResponseDTO();
        try(Session session = factory.openSession()) {
            NativeQuery query = session.createNativeQuery(sql.toString());

            query.setParameter("workOrder", parentWorkOrder);
            query.setParameter("rStatus", active ? "A" : "I");
            query.setParameterList("businessUnits", unitService.getBusinessUnitList(userInfo.getBusinessUnit()));

            List<MaterialInfoQueryResultDTO> results = new ArrayList<>();
            for (Object item : query.getResultList()) {
                Object[] raw = (Object[]) item;
                results.add(new MaterialInfoQueryResultDTO(raw));
            }

            result = new WOMaterialInfoResponseDTO(parentWorkOrder);

            if ((long) results.size() < 1) {
                return result;
            }

            MaterialInfoQueryResultDTO first = results.get(0);
            result.setPartNumber(first.getParentPartNumber());
            results.forEach(result::appendChild);

            if (results.stream().filter(k -> !Objects.isNull(k.getAuthor())).noneMatch(k -> k.getAuthor().isEmpty())) {
                result.setCured(true);
                return result;
            }

            result.setCured(false);
            result.setEarliestNonCuredAt(results.stream()
                    .filter(k -> !Objects.isNull(k.getAuthor()))
                    .filter(k -> k.getAuthor().isEmpty())
                    .filter(k -> !Objects.isNull(k.getRoomExpiresAt()))
                    .min(Comparator.comparing(k -> k.getRoomExpiresAt().getTime()))
                    .map(k -> k.getRoomExpiresAt().getTime())
                    .orElse(0L)
            );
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
        try(Session session = factory.openSession()) {
            NativeQuery query = session.createNativeQuery(sql.toString());

            query.setParameter("workOrder", parentWorkOrder);
            query.setParameterList("businessUnits", unitService.getBusinessUnitList(userInfo.getBusinessUnit()));

            List<MaterialInfoQueryResultDTO> results = new ArrayList<>();
            for (Object item : query.getResultList()) {
                Object[] raw = (Object[]) item;
                results.add(new MaterialInfoQueryResultDTO(raw));
            }

            result = new WOMaterialInfoResponseDTO(parentWorkOrder);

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
        }
        return result;
    }
}
