package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GWorkOrdersWithPartDescription;
import com.tiptech.tipqadatamodel.dao.TCMWORelationDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationChildDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationDTO;
import com.tiptech.tipqaservices.error.ResourceNotFoundError;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
public class TCMWORelationsService {
    private final TCMWORelationDAO relationDAO;
    private final WorkOrderDAO workOrderDAO;
    private final BusinessUnitService unitService;
    private final UserInfo userInfo;

    @Autowired
    public TCMWORelationsService(
            TCMWORelationDAO relationDAO,
            WorkOrderDAO wordOrderDAO,
            BusinessUnitService unitService,
            UserInfo userInfo
    ) {
        this.relationDAO = relationDAO;
        this.workOrderDAO = wordOrderDAO;
        this.unitService = unitService;
        this.userInfo = userInfo;
    }

    List<String> getBusinessUnits() {
        return unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );
    }

    public TCMWORelationChildDTO getByChild(String uniqueName) {

        final GWorkOrdersWithPartDescription workOrder = relationDAO.getGWorkOrderWithPartDetails(uniqueName, getBusinessUnits());

        if (Objects.isNull(workOrder)) {
            throw new ResourceNotFoundError("The target resource was not found");
        }

        return new TCMWORelationChildDTO(workOrder);
    }

    public List<TCMWORelationDTO> getRelationsList(boolean active) {
        return this.relationDAO.getRelationsList(active, getBusinessUnits())
                .stream()
                .map(TCMWORelationDTO::new)
                .collect(Collectors.toList());
    }

    public TCMWORelationDTO validate(String parent, String child) {
        return null;
    }
}
