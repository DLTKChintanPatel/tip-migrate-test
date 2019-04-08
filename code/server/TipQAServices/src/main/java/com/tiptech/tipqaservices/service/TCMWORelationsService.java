package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GWorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import com.tiptech.tipqadatamodel.dao.TCMWORelationDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.TCMWORelation;
import com.tiptech.tipqadatamodel.dto.TCMWORelationChildDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationDTO;
import com.tiptech.tipqaservices.error.Conflict;
import com.tiptech.tipqaservices.error.ResourceNotFound;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
public class TCMWORelationsService {
    private final TCMWORelationDAO relationDAO;
    private final GWorkOrderDAO workOrderDAO;
    private final BusinessUnitService unitService;
    private final UserInfo userInfo;

    @Autowired
    public TCMWORelationsService(
            TCMWORelationDAO relationDAO,
            BusinessUnitService unitService,
            UserInfo userInfo,
            GWorkOrderDAO workOrderDAO
    ) {
        this.relationDAO = relationDAO;
        this.unitService = unitService;
        this.userInfo = userInfo;
        this.workOrderDAO = workOrderDAO;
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

    public List<TCMWORelationDTO> getRelationsList(boolean active) {
        return this.relationDAO.getRelationsList(active, getBusinessUnits())
                .stream()
                .map(TCMWORelationDTO::new)
                .collect(Collectors.toList());
    }

    public TCMWORelationDTO validate(String parent, String child, boolean active) {
        final List<String> units = getBusinessUnits();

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

        TCMWORelationDTO result = new TCMWORelationDTO();
        result.setParent(parentWorkOrder);
        result.setChild(childWorkOrder);
        return result;
    }
}
