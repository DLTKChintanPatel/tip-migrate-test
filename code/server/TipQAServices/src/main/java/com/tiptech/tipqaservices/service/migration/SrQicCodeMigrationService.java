package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.SrQICCodesDAO;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service(value = "SrQicCodeMigrationService")
public class SrQicCodeMigrationService {
    final String ImportExportKeyForList = "chSourceList";
    final String recordType = "Sr QIC Code";

    @Autowired
    SrQICCodesDAO srQICCodesDAO;

    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker resultantExportSet, ExportTracker exportTracker, String moduleType, Set<String> srQicCodeList, List<String> businessUnitList) {
        boolean success = true;
        srQicCodeList = srQicCodeList.stream().filter(srQicCode -> !resultantExportSet.getSrQicCodeSet().contains(srQicCode)).collect(Collectors.toSet());
        if(!srQicCodeList.isEmpty()) {
            try {
                List<SrQICCodes> sqQicCodeObjList = srQICCodesDAO.getSrQicCodeList(new ArrayList<>(srQicCodeList), businessUnitList);

                for (SrQICCodes srQICCodes : sqQicCodeObjList) {
                    resultantMigrationDTO.getSrQicCodeList().add(srQICCodes);
                    resultantExportSet.getSrQicCodeSet().add(srQICCodes.getQicCode());
                    srQicCodeList.remove(srQICCodes);
                }

                for (String srQICCodes : srQicCodeList) {
                    exportTracker.logExportFailure(recordType, srQICCodes + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                success = false;
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", srQicCodeList), ex);
            }
        }
        return success;
    }
}
