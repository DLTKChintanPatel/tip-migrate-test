package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GWorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import com.tiptech.tipqadatamodel.dao.TCMWORelationDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import com.tiptech.tipqadatamodel.dto.MaterialInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOPatchRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationChildDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.error.Conflict;
import com.tiptech.tipqaservices.error.ResourceNotFound;
import com.tiptech.tipqaservices.error.UnsupportedBusinessUnit;
import org.apache.logging.log4j.util.Strings;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.exception.ConstraintViolationException;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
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
            throw new ResourceNotFound("The target resource was not found");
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

        Transaction transaction;
        TCMWORelationDTO result = new TCMWORelationDTO();

        try (Session session = factory.openSession()) {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            final GWorkOrders parentWorkOrder = workOrderDAO.getByWorkOrder(parent, true, units);

            if (Objects.isNull(parentWorkOrder)) {
                throw new ResourceNotFound("The target parent was not found");
            }

            final GWorkOrdersWithPartDescription childWorkOrder = relationDAO.getGWorkOrderWithPartDetails(child, active, units);

            if (Objects.isNull(childWorkOrder)) {
                throw new ResourceNotFound("The target child was not found");
            }

            final TCMWORelation relation = relationDAO.getRelation(parent, child, active, units);

            if (!Objects.isNull(relation)) {
                throw new Conflict("The target combination already exists");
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
                        .forEach(relationDAO::updateRelation);
            } catch (ConstraintViolationException e) {
                throw new Conflict("The target child already exists");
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
        e.setActive("A".equals(c.getActive()));

        return e;
    }

    private TCMWOPatchRequestDTO fetchEffectiveId(TCMWOPatchRequestDTO c) {
        final String previousChild = c.getMeta().getTarget();
        final String currentChild = c.getChildName();

        final String targetChild = !Strings.isBlank(previousChild) ? previousChild : currentChild;

        final TCMWORelation e = relationDAO.getRelation(c.getParentName(), targetChild, "A".equals(c.getActive()), getBusinessUnits());

        if (Objects.isNull(e)) {
            throw new ResourceNotFound("The target relation does not exist");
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
        c.setActive(true);
        return c;
    }

    private TCMWORelation deactivateRelation(TCMWORelation c) {
        c.setActive(false);
        return c;
    }

    public List<MaterialInfoResponseDTO> getMaterialInfo(String parentWorkOrder, boolean active) {
        StringBuilder builder = new StringBuilder(1024);

        builder.append("SELECT TCM_WO_RELATION.P_NAME, ");
        builder.append("(SELECT G_WORK_ORDERS.PART_NUMBER FROM G_WORK_ORDERS WHERE WORK_ORDER = P_NAME) P_PART, ");
        builder.append("TCM_WO_RELATION.C_NAME, ");
        builder.append("TCM_WO_RELATION.PART_NUMBER, ");
        builder.append("TCM_WO_RELATION.DESCRIPTION, ");
        builder.append("RI_PO_LINE_ITEM.SUPPLIER, ");
        builder.append("TCM_INVENTORY.INVENTORY_ITEM_NUMBER, ");
        builder.append("TCM_INVENTORY.SHELF_LIFE_EXPIRATION_DATE, ");
        builder.append("TCM_INVENTORY.REMAINING_ROOM_MINUTES, ");
        builder.append("TCM_INVENTORY.PRE_RELEASE_NUMBER, ");
        builder.append("TCM_INV_STAT.AUTHOR ");
        builder.append("FROM IM_MATERIAL_ALLOCATION ");
        builder.append("JOIN TCM_INVENTORY ON IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER = TCM_INVENTORY.INVENTORY_ITEM_NUMBER AND ");
        builder.append("IM_MATERIAL_ALLOCATION.BUSINESS_UNIT = TCM_INVENTORY.BUSINESS_UNIT ");
        builder.append("JOIN TCM_INV_STAT ON TCM_INV_STAT.INVENTORY_STATUS = TCM_INVENTORY.INVENTORY_STATUS AND ");
        builder.append("TCM_INV_STAT.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT ");
        builder.append("JOIN RI_PO_LINE_ITEM ON RI_PO_LINE_ITEM.PO_NUMBER = TCM_INVENTORY.PO_NUMBER AND ");
        builder.append("RI_PO_LINE_ITEM.PO_LINE = TCM_INVENTORY.PO_LINE ");
        builder.append("JOIN G_ITEM_MASTER ON RI_PO_LINE_ITEM.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND ");
        builder.append("RI_PO_LINE_ITEM.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT ");
        builder.append("JOIN G_ITEM_MASTER_EXT ON G_ITEM_MASTER_EXT.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND ");
        builder.append("G_ITEM_MASTER_EXT.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT ");
        builder.append("RIGHT JOIN TCM_WO_RELATION ON TCM_WO_RELATION.C_NAME = IM_MATERIAL_ALLOCATION.WORK_ORDER AND ");
        builder.append("TCM_WO_RELATION.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT ");
        builder.append("WHERE TCM_WO_RELATION.P_NAME = :workOrder AND TCM_WO_RELATION.R_STATUS = :rStatus");


        Session session = factory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(builder.toString());
        query.setParameter("workOrder", parentWorkOrder);
        query.setParameter("rStatus", String.valueOf(active ? 1 : 0));


        List<MaterialInfoResponseDTO> results = new ArrayList<>();
        for (Object item : query.getResultList()) {
            Object[] raw = (Object[]) item;
            results.add(new MaterialInfoResponseDTO(raw));
        }
        return results;
    }
}
