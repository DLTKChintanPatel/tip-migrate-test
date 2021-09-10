// LINT_TAG 7538218CB992209E498794EB759510E2A4C31DFE084D03FECA3C67F293E952AE
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "ChEventLocationMigrationService")
public class ChEventLocationMigrationService extends BaseMigrationService {
    final String recordType = "CH Event Location";
    final String ImportExportKeyForList = "chEventLocationList";

    @Autowired
    ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<String> eventLocations, List<String> businessUnitList) {
        Set<String> newEventLocations = eventLocations.stream().filter(loc -> !exportTracker.getChEventLocationSet().contains(loc)  && !StringHelper.isNullorEmpty(loc)).collect(Collectors.toSet());
        if (!newEventLocations.isEmpty()) {
            try {
                List<ChEventLocation> eventLocationList = complaintHandlingDAO.getChTypeRelData(
                        new ArrayList<>(newEventLocations),
                        businessUnitList,
                        "eventLocation",
                        ChEventLocation.class);
                exportTracker.getChEventLocationSet().addAll(newEventLocations);
                for (ChEventLocation eventLocation : eventLocationList) {
                    resultantMigrationDTO.getChEventLocationList().add(eventLocation);
                    exportTracker.logExportSuccess(recordType, eventLocation.getEventLocation());
                    newEventLocations.remove(eventLocation.getEventLocation());
                }
                for (String eventLocation : newEventLocations) {
                    exportTracker.logNotFound(recordType, eventLocation);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newEventLocations), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getChEventLocationList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, ChEventLocation> existingChEventLocation = getExistingEventLocationMap(resultantMigrationDTO.getChEventLocationList(), businessUnitList);
                for (ChEventLocation eventLocation : resultantMigrationDTO.getChEventLocationList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingChEventLocation.get(eventLocation.getEventLocation()) != null, importTracker);
                    RecordAndStatus<ChEventLocation> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getChEventLocationMap(), eventLocation.getEventLocation(), eventLocation);
                    if (!isNull(operationType)) {
                        try {
                            eventLocation.setDateRevised(currentDate);
                            eventLocation.setRevisedBy(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                ChEventLocation previousRecord = existingChEventLocation.get(eventLocation.getEventLocation());
                                eventLocation.setChEventLocationPk(previousRecord.getChEventLocationPk());
                                eventLocation.setBusinessUnit(previousRecord.getBusinessUnit());
                            } else {
                                eventLocation.setChEventLocationPk(0);
                                eventLocation.setBusinessUnit(userInfo.getBusinessUnit());
                            }
                            complaintHandlingDAO.saveOrUpdate(eventLocation);
                            importTracker.logSaveSuccessful(recordType, eventLocation.getEventLocation(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, eventLocation.getEventLocation(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, eventLocation.getEventLocation());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, ChEventLocation> getExistingEventLocationMap(List<ChEventLocation> eventLocationList, List<String> businessUnitList) {
        List<ChEventLocation> existingEventLocationList = complaintHandlingDAO.getChTypeRelData(
                eventLocationList.stream().map(ChEventLocation::getEventLocation).collect(Collectors.toList()),
                businessUnitList,
                "eventLocation",
                ChEventLocation.class);
        Map<String, ChEventLocation> existingEventLocation = new HashMap<>();
        if (!isNull(existingEventLocationList)) {
            existingEventLocation = ListUtils.listToMap(existingEventLocationList, ChEventLocation::getEventLocation);
        }
        return existingEventLocation;
    }
}
