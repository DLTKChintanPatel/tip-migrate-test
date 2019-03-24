package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TCMAllocationStatusDAO;
import com.tiptech.tipqadatamodel.dto.IterableResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Scope(value = "singleton")
public class TCMCodeMaintenanceService {
    final static Logger logger = LogManager.getLogger(TCMCodeMaintenanceService.class);

    private final TCMAllocationStatusDAO allocationStatusDAO;

    @Autowired
    public TCMCodeMaintenanceService(TCMAllocationStatusDAO allocationStatusDAO) {
        this.allocationStatusDAO = allocationStatusDAO;
    }

    /**
     * @param u BusinessUnit
     * @return List<TCMAllocationStatusDTO></>
     */
    public IterableResponseDTO<List<TCMAllocationStatusDTO>> getAllocationStatus(List<String> u) {
        return new IterableResponseDTO<>(allocationStatusDAO
                .getAllocRecords(u).stream().map(TCMAllocationStatusDTO::new)
                .collect(Collectors.toList())
        );
    }
}
