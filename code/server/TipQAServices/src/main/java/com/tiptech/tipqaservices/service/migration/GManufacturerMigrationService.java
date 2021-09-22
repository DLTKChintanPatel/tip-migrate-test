// LINT_TAG 595261B9DA75A7DBD2C3B2B946356477D48FB2E50C51840A0421BB77F910D2A
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GManufacturerDAO;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GManufacturerExt;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GManufacturerMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GManufacturerMigrationService")
public class GManufacturerMigrationService extends BaseMigrationService {
    final String recordType = "Manufacturer";
    final String ImportExportKeyForList = "gManufacturerList";

    @Autowired
    GManufacturerDAO gManufacturerDAO;

    @Autowired
    UserInfo userInfo;

    @Autowired
    GCountryCodeMigrationService gCountryCodeMigrationService;

    public static String getKey(GManufacturerMigrationDTO dto) {
        return dto.getgManufacturer().getManufacturer();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType,
                            Set<String> manufacturers, List<String> businessUnitList) {

        Set<String> newManufacturers = manufacturers.stream().filter(x -> !exportTracker.getManufacturerSet().contains(x) && !StringHelper.isNullorEmpty(x)).collect(Collectors.toSet());
        if (!newManufacturers.isEmpty()) {
            try {
                Set<String> countryCodeSet = new HashSet<>();
                List<GManufacturer> gManufacturerList = gManufacturerDAO.getGManufacturerList(new ArrayList<>(newManufacturers), businessUnitList);
                List<Long> pkList = gManufacturerList.stream().map(GManufacturer::getGManufacturerPk).collect(Collectors.toList());
                Map<Long, GManufacturerExt> extMap = ListUtils.listToMap(gManufacturerDAO.getGManufacturerExtList(pkList), GManufacturerExt::getGManufacturerPk);
                exportTracker.getManufacturerSet().addAll(newManufacturers);

                for (GManufacturer manufacturer : gManufacturerList) {
                    countryCodeSet.add(manufacturer.getCountry());
                    GManufacturerMigrationDTO dto = new GManufacturerMigrationDTO();
                    dto.setgManufacturer(manufacturer);
                    dto.setgManufacturerExt(extMap.get(manufacturer.getGManufacturerPk()));
                    resultantMigrationDTO.getgManufacturerList().add(dto);
                    newManufacturers.remove(manufacturer.getManufacturer());
                    exportTracker.logExportSuccess(recordType, manufacturer.getManufacturer() + ", " + moduleType);
                }
                gCountryCodeMigrationService.exportBatch(resultantMigrationDTO, exportTracker, moduleType, countryCodeSet);
                for (String manufacturer : newManufacturers) {
                    exportTracker.logNotFound(recordType, manufacturer + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailureInBatch(recordType + "(" + moduleType + ")", newManufacturers, ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getgManufacturerList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GManufacturer> existingManufacturer = getExistingManufacturerMap(resultantMigrationDTO.getgManufacturerList(), businessUnitList);
                gCountryCodeMigrationService.importBatch(importTracker, resultantMigrationDTO);

                for (GManufacturerMigrationDTO manufacturer : resultantMigrationDTO.getgManufacturerList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingManufacturer.get(getKey(manufacturer)) != null, importTracker);
                    RecordAndStatus<GManufacturerMigrationDTO> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getManufacturerMap(), getKey(manufacturer), manufacturer);
                    if (!isNull(operationType)) {
                        try {
                            importManufacturerRecord(manufacturer, operationType, importTracker, existingManufacturer);
                            importTracker.logSaveSuccessful(recordType, getKey(manufacturer), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, getKey(manufacturer), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, getKey(manufacturer));
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GManufacturer> getExistingManufacturerMap(List<GManufacturerMigrationDTO> manufacturerList, List<String> businessUnitList) {
        List<GManufacturer> existingList = gManufacturerDAO.getGManufacturerList(
                manufacturerList.stream().map(GManufacturerMigrationDTO::getgManufacturer).map(GManufacturer::getManufacturer).collect(Collectors.toList()),
                businessUnitList
        );
        Map<String, GManufacturer> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, GManufacturer::getManufacturer);
        }
        return existingMap;
    }

    private void importManufacturerRecord(GManufacturerMigrationDTO dto, ImportTracker.OPERATION_TYPE operationType,
                                          ImportTracker importTracker, Map<String, GManufacturer> existingManufacturer) {
        GManufacturer manufacturer = dto.getgManufacturer();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            GManufacturer previousRecord = existingManufacturer.get(manufacturer.getManufacturer());
            manufacturer.setGManufacturerPk(previousRecord.getGManufacturerPk());
            manufacturer.setBusinessUnit(previousRecord.getBusinessUnit());
        } else {
            manufacturer.setGManufacturerPk(0);
            manufacturer.setBusinessUnit(userInfo.getBusinessUnit());
        }
        manufacturer.setCountry(validateImportedRecord(
                importTracker.getRecordMapForImport().getCountryCodeMap(),
                manufacturer.getCountry(),
                manufacturer.getCountry())
        );
        gManufacturerDAO.saveOrUpdate(manufacturer);
        GManufacturerExt ext = dto.getgManufacturerExt();
        if(ext != null) {
            ext.setGManufacturerPk(manufacturer.getGManufacturerPk());
            ext.setBusinessUnit(manufacturer.getBusinessUnit());
            gManufacturerDAO.saveOrUpdate(ext);
        } else {
            importTracker.getMigrationLoggerService().warning("Manufacturer record (" + getKey(dto) + ") has been saved without extension record as it does not exist in imported file.");
        }
    }
}
