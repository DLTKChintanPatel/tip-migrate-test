// LINT_TAG 59EF0C724126DA2F2BE4BCFBBBF7F3BDE7622270D95AF5134ED308AF939CFDD2
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GSampleLevelsDAO;
import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import com.tiptech.tipqadatamodel.domain.GSampleLettersExt;
import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSampleLevelsExt;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GSampleLetterMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.GSampleLevelMigrationDTO;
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

@Service(value = "GSampleLevelMigrationService")
public class GSampleLevelMigrationService extends BaseMigrationService {
    final String ImportExportKeyForList = "gSampleLevelList";
    final String recordType = "Sample Level";

    @Autowired
    GSampleLevelsDAO gSampleLevelsDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public static String getKey(GSampleLevelMigrationDTO dto) {
        return dto.getgSampleLevel().getInspectionLevel();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> sampleLevelList, List<String> businessUnitList) {
        sampleLevelList = sampleLevelList.stream().filter(sampleLevel -> !exportTracker.getgSampleLevelSet().contains(sampleLevel) && !StringHelper.isNullorEmpty(sampleLevel)).collect(Collectors.toSet());
        if (!sampleLevelList.isEmpty()) {
            try {
                List<GSampleLevels> gSampleLevelObjList = gSampleLevelsDAO.getGSampleLevelList(new ArrayList<>(sampleLevelList), businessUnitList);
                List<Long> sampleLevelPkList = gSampleLevelObjList.stream().map(GSampleLevels::getGSampleLevelsPk).collect(Collectors.toList());
                List<GSampleLevelsExt> gSampleLevelExtObjList = gSampleLevelsDAO.getGSampleLevelExtListByPkList(sampleLevelPkList, businessUnitList);
                Map<Long, GSampleLevelsExt> extLevelMapper = ListUtils.listToMap(gSampleLevelExtObjList, GSampleLevelsExt::getGSampleLevelsPk);

                List<GSampleLetters> gSampleLettersList = gSampleLevelsDAO.getGSampleLettersList(new ArrayList<>(sampleLevelList), businessUnitList);
                Map<String, List<GSampleLetters>> levelToLetterMap = ListUtils.groupList(gSampleLettersList, GSampleLetters::getInspectionLevel);
                List<Long> letterPks = gSampleLettersList.stream().map(GSampleLetters::getgSampleLettersPk).collect(Collectors.toList());
                List<GSampleLettersExt> gSampleLettersExts = gSampleLevelsDAO.getGSampleLettersExtListByPkList(letterPks, businessUnitList);
                Map<Long, GSampleLettersExt> extLetterMap = ListUtils.listToMap(gSampleLettersExts, GSampleLettersExt::getGSampleLettersPk);

                for (GSampleLevels sampleLevels : gSampleLevelObjList) {
                    GSampleLevelMigrationDTO gSampleLevelObj = new GSampleLevelMigrationDTO();
                    gSampleLevelObj.setgSampleLevel(sampleLevels);
                    gSampleLevelObj.setgSampleLevelExt(extLevelMapper.get(sampleLevels.getGSampleLevelsPk()));
                    setSampleLetters(gSampleLevelObj, levelToLetterMap, extLetterMap);

                    resultantMigrationDTO.getgSampleLevelList().add(gSampleLevelObj);
                    exportTracker.getgSampleLevelSet().add(sampleLevels.getInspectionLevel());
                    sampleLevelList.remove(sampleLevels.getInspectionLevel());
                    exportTracker.logExportSuccess(recordType + "(" + moduleType + ")", sampleLevels.getInspectionLevel());
                }
                for (String sampleLevel : sampleLevelList) {
                    exportTracker.logNotFound(recordType, sampleLevel + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", sampleLevelList), ex);
                throw ex;
            }
        }
    }

    private void setSampleLetters(GSampleLevelMigrationDTO levelDto, Map<String, List<GSampleLetters>> levelToLetterMap, Map<Long, GSampleLettersExt> extLetterMap) {
        List<GSampleLetterMigrationDTO> letterDtoList = new ArrayList<>();
        for (GSampleLetters sampleLetters : levelToLetterMap.getOrDefault(levelDto.getgSampleLevel().getInspectionLevel(), new ArrayList<>())) {
            GSampleLetterMigrationDTO letterDto = new GSampleLetterMigrationDTO();
            letterDto.setgSampleLetters(sampleLetters);
            letterDto.setgSampleLettersExt(extLetterMap.get(sampleLetters.getgSampleLettersPk()));
            letterDtoList.add(letterDto);
        }
        levelDto.setgSampleLetterDTOList(letterDtoList);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getgSampleLevelList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GSampleLevels> existingSampleLevels = getExistingSampleLevelsMap(resultantMigrationDTO.getgSampleLevelList(), businessUnitList);

                for (GSampleLevelMigrationDTO dto : resultantMigrationDTO.getgSampleLevelList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingSampleLevels.get(dto.getgSampleLevel().getInspectionLevel()) != null, importTracker);
                    RecordAndStatus<GSampleLevelMigrationDTO> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getgSampleLevelMap(), getKey(dto), dto);
                    if (!isNull(operationType)) {
                        try {
                            importGSampleLevel(dto, currentDate, operationType, existingSampleLevels, importTracker);
                            importTracker.logSaveSuccessful(recordType, getKey(dto), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, getKey(dto), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, getKey(dto));
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GSampleLevels> getExistingSampleLevelsMap(List<GSampleLevelMigrationDTO> dtoList, List<String> businessUnitList) {
        List<GSampleLevels> existingLevels = gSampleLevelsDAO.getGSampleLevelList(
                dtoList.stream().map(GSampleLevelMigrationDTO::getgSampleLevel).map(GSampleLevels::getInspectionLevel).collect(Collectors.toList()),
                businessUnitList
        );
        Map<String, GSampleLevels> existingLevelsMap = new HashMap<>();
        if (!isNull(existingLevels)) {
            existingLevelsMap = ListUtils.listToMap(existingLevels, GSampleLevels::getInspectionLevel);
        }
        return existingLevelsMap;
    }

    private void importGSampleLevel(GSampleLevelMigrationDTO dto, Date currentDate,
                                    ImportTracker.OPERATION_TYPE operationType, Map<String, GSampleLevels> existingSampleLevels, ImportTracker importTracker) {

        GSampleLevels sampleLevels = dto.getgSampleLevel();
        String relationLabel = "Sample Level to Sample Letter";
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            GSampleLevels previousRecord = existingSampleLevels.get(sampleLevels.getInspectionLevel());
            sampleLevels.setGSampleLevelsPk(previousRecord.getGSampleLevelsPk());
            sampleLevels.setBusinessUnit(previousRecord.getBusinessUnit());
            try {
                gSampleLevelsDAO.deleteSampleLettersByInspectionLevel(previousRecord.getInspectionLevel(), previousRecord.getBusinessUnit());
                importTracker.logSaveSuccessful(makeExistingRelationLabel(relationLabel), null, ImportTracker.OPERATION_TYPE.DELETE, true);
            } catch (Exception ex) {
                importTracker.logException(makeExistingRelationLabel(relationLabel), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
            }
        } else {
            sampleLevels.setGSampleLevelsPk(0);
            sampleLevels.setBusinessUnit(userInfo.getBusinessUnit());
        }
        gSampleLevelsDAO.saveOrUpdate(sampleLevels);
        GSampleLevelsExt ext = isNull(dto.getgSampleLevelExt()) ? new GSampleLevelsExt() : dto.getgSampleLevelExt();
        ext.setGSampleLevelsPk(sampleLevels.getGSampleLevelsPk());
        ext.setBusinessUnit(sampleLevels.getBusinessUnit());
        ext.setRevisedBy(userInfo.getLoginId());
        ext.setDateRevised(currentDate);
        gSampleLevelsDAO.saveOrUpdate(ext);

        if (!isNull(dto.getgSampleLetterDTOList())) {
            for (GSampleLetterMigrationDTO letterDto : dto.getgSampleLetterDTOList()) {
                String details = letterDto.getgSampleLetters().getCodeLetter();
                try {
                    GSampleLetters sampleLetters = letterDto.getgSampleLetters();
                    sampleLetters.setgSampleLettersPk(0);
                    sampleLetters.setrStatus("A");
                    sampleLetters.setBusinessUnit(sampleLevels.getBusinessUnit());
                    gSampleLevelsDAO.saveOrUpdate(sampleLetters);
                    GSampleLettersExt lettersExt = isNull(letterDto.getgSampleLettersExt()) ? new GSampleLettersExt() : letterDto.getgSampleLettersExt();
                    lettersExt.setGSampleLettersPk(sampleLevels.getGSampleLevelsPk());
                    lettersExt.setBusinessUnit(sampleLevels.getBusinessUnit());
                    lettersExt.setRevisedBy(userInfo.getLoginId());
                    lettersExt.setDateRevised(currentDate);
                    gSampleLevelsDAO.saveOrUpdate(lettersExt);
                    importTracker.logSaveSuccessful(relationLabel, details, ImportTracker.OPERATION_TYPE.INSERT);
                } catch (Exception ex) {
                    importTracker.logException(relationLabel, details, ImportTracker.OPERATION_TYPE.INSERT, ex);
                }
            }
        }
    }
}
