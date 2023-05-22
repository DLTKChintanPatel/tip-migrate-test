package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dto.BusinessUnitDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import org.hamcrest.core.IsNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.*;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "AcBusinessUnitMigrationService")
public class AcBusinessUnitMigrationService {
    final String recordType = "AC BusinessUnit";

    @Autowired
    private BusinessUnitService businessUnitService;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> businessUnitList, boolean useAllBu) throws SQLException {
        try {
            Set<String> newBusinessUnits = businessUnitList.stream().filter(bu -> !isNull(bu) && !exportTracker.getAcBusinessUnitSet().contains(bu)).collect(Collectors.toSet());
            List<BusinessUnitDTO> businessUnits = businessUnitService.getAllBusinessUnitList().getBusinessUnitList();
            Set<BusinessUnitDTO> filteredBusinessUnits = useAllBu ?
                    businessUnits.stream().filter(bu -> !isNull(bu) && !exportTracker.getAcBusinessUnitSet().contains(bu)).collect(Collectors.toSet())
                    : businessUnits.stream().filter(bu ->  newBusinessUnits.contains(bu.getBusinessUnit())).collect(Collectors.toSet());

            exportTracker.getAcBusinessUnitSet().addAll(filteredBusinessUnits.stream().map(bu -> bu.getBusinessUnit()).collect(Collectors.toSet()));

            resultantMigrationDTO.getAcBusinessUnitList().addAll(filteredBusinessUnits);
            exportTracker.getAcBusinessUnitSet().addAll(newBusinessUnits);
        }
        catch (Exception ex) {
            exportTracker.logExportFailureInBatch(recordType, businessUnitList, ex);
            throw ex;
        }
    }
}
