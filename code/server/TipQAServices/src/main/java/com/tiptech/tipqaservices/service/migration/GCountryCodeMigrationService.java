// LINT_TAG 643C749FAFD603A310C6D44DB93A1FFBF3507291DB7DC1DCD628856AE682C28F
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CountryCodeDAO;
import com.tiptech.tipqadatamodel.domain.GCountryCode;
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

@Service(value = "GCountryCodeMigrationService")
public class GCountryCodeMigrationService extends BaseMigrationService {
    final String recordType = "Country Code";
    final String ImportExportKeyForList = "gCountryCodeList";

    @Autowired
    CountryCodeDAO countryCodeDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> countryCodes) {
        Set<String> newCountryCodes = countryCodes.stream().filter(countryCode -> !exportTracker.getCountryCodeSet().contains(countryCode) && !StringHelper.isNullorEmpty(countryCode)).collect(Collectors.toSet());
        if (!newCountryCodes.isEmpty()) {
            try {
                List<GCountryCode> gCountryCodeList = countryCodeDAO.getGCountryCodeList(new ArrayList<>(newCountryCodes));
                exportTracker.getCountryCodeSet().addAll(newCountryCodes);
                for (GCountryCode countryCode : gCountryCodeList) {
                    resultantMigrationDTO.getCountryCodeList().add(countryCode);
                    newCountryCodes.remove(countryCode.getCountryCode());
                    exportTracker.logExportSuccess(recordType, countryCode.getCountryCode() + ", " + moduleType);
                }
                for (String countryCode : newCountryCodes) {
                    exportTracker.logNotFound(recordType, countryCode + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", newCountryCodes), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getCountryCodeList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Map<String, GCountryCode> existingCountryCode = getExistingCountryCodeMap(resultantMigrationDTO.getCountryCodeList());
                for (GCountryCode countryCode : resultantMigrationDTO.getCountryCodeList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingCountryCode.get(countryCode.getCountryCode()) != null, importTracker);
                    RecordAndStatus<GCountryCode> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getCountryCodeMap(), countryCode.getCountryCode(), countryCode);
                    if (!isNull(operationType)) {
                        try {
                            countryCode.setDateModified(currentDate);
                            countryCode.setWhoModified(userInfo.getLoginId());
                            if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                                GCountryCode previousRecord = existingCountryCode.get(countryCode.getCountryCode());
                                countryCode.setGCountryCodePk(previousRecord.getGCountryCodePk());
                            } else {
                                countryCode.setGCountryCodePk(0);
                            }
                            countryCodeDAO.saveOrUpdate(countryCode);
                            importTracker.logSaveSuccessful(recordType, countryCode.getCountryCode(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, countryCode.getCountryCode(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, countryCode.getCountryCode());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GCountryCode> getExistingCountryCodeMap(List<GCountryCode> countryCodeList) {
        List<GCountryCode> existingList = countryCodeDAO.getGCountryCodeList(
                countryCodeList.stream().map(GCountryCode::getCountryCode).collect(Collectors.toList())
        );
        Map<String, GCountryCode> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, GCountryCode::getCountryCode);
        }
        return existingMap;
    }
}
