package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TCMAllocationStatusDAO;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@Scope(value = "singleton")
public class TCMCodeMaintenanceService {
    final static Logger logger = LogManager.getLogger(TCMCodeMaintenanceService.class);

    private final TCMAllocationStatusDAO allocationStatusDAO;

    @Autowired
    public TCMCodeMaintenanceService(TCMAllocationStatusDAO allocationStatusDAO) {
        this.allocationStatusDAO = allocationStatusDAO;
    }

    public List<TCMAllocationStatusDTO> getAllocationStatus(String businessUnit) {
        List<TCMAllocationStatusDTO> response = new ArrayList<>();
        List<TCMAllocationStatus> result = allocationStatusDAO.getAllocRecords(businessUnit);
        logger.info(result);

        for (TCMAllocationStatus r : result) {
            response.add(TCMAllocationStatusDTO.fromEntity(r));
        }
        return response;
    }
}
