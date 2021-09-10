// LINT_TAG 337BC2D7C3D3ADE04EA1BEC25F329F86E1E6FBAE922FB86431FEB4C99AFE99CF
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.GAqlSampleDAO;
import com.tiptech.tipqadatamodel.dao.GSamplePlanDAO;
import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GAqlSampleExt;
import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GSamplePlansExt;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.GAqlSampleMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.GSamplePlanMigrationDTO;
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

@Service(value = "GSamplePlanMigrationService")
public class GSamplePlanMigrationService extends BaseMigrationService {
    final String ImportExportKeyForList = "gSamplePlanList";
    final String recordType = "Sample Plan";

    @Autowired
    GSamplePlanDAO gSamplePlanDAO;

    @Autowired
    GAqlSampleDAO gAqlSampleDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public static String getKey(GSamplePlanMigrationDTO dto) {
        return dto.getgSamplePlans().getPlanCode();
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, String moduleType, Set<String> samplePlanList, List<String> businessUnitList) {
        samplePlanList = samplePlanList.stream().filter(samplePlan -> !exportTracker.getgSamplePlanSet().contains(samplePlan) && !StringHelper.isNullorEmpty(samplePlan)).collect(Collectors.toSet());
        if (!samplePlanList.isEmpty()) {
            try {
                // GSamplePlan
                List<GSamplePlans> gSamplePlanObjList = gSamplePlanDAO.getSamplePlanList(new ArrayList<>(samplePlanList), businessUnitList);
                List<Long> samplePlanPkList = gSamplePlanObjList.stream().map(GSamplePlans::getGSamplePlansPk).collect(Collectors.toList());
                List<GSamplePlansExt> gSampleLevelExtObjList = new ArrayList<>();
                if (!samplePlanPkList.isEmpty()) {
                    gSampleLevelExtObjList = gSamplePlanDAO.getSamplePlanExtListByPkList(samplePlanPkList, businessUnitList);
                }
                Map<Long, GSamplePlansExt> extSamplePlanMapper = ListUtils.listToMap(gSampleLevelExtObjList, GSamplePlansExt::getGSamplePlansPk);

                List<Long> aqlSamplePkList = new ArrayList<>();
                Map<String, List<GAqlSample>> samplePlanToAqlMap = new HashMap<>();
                List<GAqlSampleExt> gAqlSampleExtObjList = new ArrayList<>();
                Map<Long, GAqlSampleExt> extAqlMapper = new HashMap<>();
                boolean isAqlPresent = true;
                // GAqlSample Relation
                List<GAqlSample> gAqlSampleObjList = gAqlSampleDAO.getGAqlSampleListByPlanCodes(new ArrayList<>(samplePlanList), businessUnitList);
                if (!isNull(gAqlSampleObjList) && !gAqlSampleObjList.isEmpty()) {
                    aqlSamplePkList = gAqlSampleObjList.stream().map(GAqlSample::getgAqlSamplePk).collect(Collectors.toList());
                    samplePlanToAqlMap = ListUtils.groupList(gAqlSampleObjList, GAqlSample::getPlanCode);
                    gAqlSampleExtObjList = gAqlSampleDAO.getGAqlSampleExtListByPkList(aqlSamplePkList, businessUnitList);
                    extAqlMapper = ListUtils.listToMap(gAqlSampleExtObjList, GAqlSampleExt::getgAqlSamplePk);
                } else {
                    isAqlPresent = false;
                }

                exportTracker.getgSamplePlanSet().addAll(samplePlanList);

                for (GSamplePlans samplePlans : gSamplePlanObjList) {
                    GSamplePlanMigrationDTO gSamplePlanObj = new GSamplePlanMigrationDTO();
                    gSamplePlanObj.setgSamplePlans(samplePlans);
                    gSamplePlanObj.setgSamplePlansExt(extSamplePlanMapper.get(samplePlans.getGSamplePlansPk()));
                    if (isAqlPresent) {
                        setGAqlForSamplePlan(gSamplePlanObj, samplePlanToAqlMap, extAqlMapper);
                    }
                    resultantMigrationDTO.getgSamplePlanList().add(gSamplePlanObj);
                    samplePlanList.remove(samplePlans.getPlanCode());
                    exportTracker.logExportSuccess(recordType + "(" + moduleType + ")", samplePlans.getPlanCode());
                }
                for (String samplePlan : samplePlanList) {
                    exportTracker.logNotFound(recordType, samplePlan + ", " + moduleType);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", samplePlanList), ex);
                throw ex;
            }
        }
    }

    private void setGAqlForSamplePlan(GSamplePlanMigrationDTO gSamplePlanMigrationDTO, Map<String, List<GAqlSample>> samplePlanToAqlMap, Map<Long, GAqlSampleExt> extAqlMapper) {
        List<GAqlSampleMigrationDTO> aqlDtoList = new ArrayList<>();
        for (GAqlSample aql : samplePlanToAqlMap.getOrDefault(gSamplePlanMigrationDTO.getgSamplePlans().getPlanCode(), new ArrayList<>())) {
            GAqlSampleMigrationDTO aqlDto = new GAqlSampleMigrationDTO();
            aqlDto.setgAqlSample(aql);
            aqlDto.setgAqlSampleExt(extAqlMapper.get(aql.getgAqlSamplePk()));
            aqlDtoList.add(aqlDto);
        }
        gSamplePlanMigrationDTO.setgAqlSampleMigrationDTOList(aqlDtoList);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getgSamplePlanList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GSamplePlans> existingSamplePlans = getExistingSamplePlans(resultantMigrationDTO.getgSamplePlanList(), businessUnitList);

                for (GSamplePlanMigrationDTO samplePlans : resultantMigrationDTO.getgSamplePlanList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingSamplePlans.get(samplePlans.getgSamplePlans().getPlanCode()) != null, importTracker);
                    RecordAndStatus<GSamplePlanMigrationDTO> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getgSamplePlanMap(), getKey(samplePlans), samplePlans);
                    if (!isNull(operationType)) {
                        try {
                            importSamplePlans(samplePlans, currentDate, existingSamplePlans, operationType, importTracker);
                            importTracker.logSaveSuccessful(recordType, getKey(samplePlans), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, getKey(samplePlans), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, getKey(samplePlans));
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GSamplePlans> getExistingSamplePlans(List<GSamplePlanMigrationDTO> samplePlans, List<String> businessUnitList) {
        List<GSamplePlans> existingPlanList = gSamplePlanDAO.getSamplePlanList(
            samplePlans.stream().map(GSamplePlanMigrationDTO::getgSamplePlans).map(GSamplePlans::getPlanCode).collect(Collectors.toList()),
            businessUnitList
        );
        Map<String, GSamplePlans> existingPlans = new HashMap<>();
        if (!isNull(existingPlanList)) {
            existingPlans = ListUtils.listToMap(existingPlanList, GSamplePlans::getPlanCode);
        }
        return existingPlans;
    }

    private void importSamplePlans(GSamplePlanMigrationDTO dto, Date currentDate, Map<String, GSamplePlans> existingSamplePlans, ImportTracker.OPERATION_TYPE operationType, ImportTracker importTracker) {
        GSamplePlans samplePlans = dto.getgSamplePlans();
        String relationLabel = "Sample Plan to AQL Sample Relation";
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            GSamplePlans previousRecord = existingSamplePlans.get(samplePlans.getPlanCode());
            samplePlans.setGSamplePlansPk(previousRecord.getGSamplePlansPk());
            samplePlans.setBusinessUnit(previousRecord.getBusinessUnit());
            try {
                gAqlSampleDAO.deleteGAqlSamplByPlanCode(previousRecord.getPlanCode(), previousRecord.getBusinessUnit());
                importTracker.logSaveSuccessful(makeExistingRelationLabel(relationLabel), null, ImportTracker.OPERATION_TYPE.DELETE, true);
            } catch (Exception ex) {
                importTracker.logException(makeExistingRelationLabel(relationLabel), null, ImportTracker.OPERATION_TYPE.DELETE, ex);
            }
        } else {
            samplePlans.setGSamplePlansPk(0);
            samplePlans.setBusinessUnit(userInfo.getBusinessUnit());
        }
        gSamplePlanDAO.saveOrUpdate(samplePlans);
        GSamplePlansExt ext = isNull(dto.getgSamplePlansExt()) ? new GSamplePlansExt() : dto.getgSamplePlansExt();
        ext.setGSamplePlansPk(samplePlans.getGSamplePlansPk());
        ext.setBusinessUnit(samplePlans.getBusinessUnit());
        ext.setRevisedBy(userInfo.getLoginId());
        ext.setDateRevised(currentDate);
        gSamplePlanDAO.saveOrUpdate(ext);

        if (!isNull(dto.getgAqlSampleMigrationDTOList())) {
            for (GAqlSampleMigrationDTO aqlDto : dto.getgAqlSampleMigrationDTOList()) {
                String details = "AQL: " + aqlDto.getgAqlSample().getAql() + ", Sample Code: " + aqlDto.getgAqlSample().getSampleCode();
                try {
                    GAqlSample gAqlSample = aqlDto.getgAqlSample();
                    gAqlSample.setgAqlSamplePk(0);
                    gAqlSample.setBusinessUnit(samplePlans.getBusinessUnit());
                    gAqlSampleDAO.saveOrUpdate(gAqlSample);
                    GAqlSampleExt aqlExt = isNull(aqlDto.getgAqlSampleExt()) ? new GAqlSampleExt() : aqlDto.getgAqlSampleExt();
                    aqlExt.setgAqlSamplePk(0);
                    aqlExt.setDateRevised(currentDate);
                    aqlExt.setRevisedBy(userInfo.getLoginId());
                    aqlExt.setBusinessUnit(samplePlans.getBusinessUnit());
                    gAqlSampleDAO.saveOrUpdate(aqlExt);
                    importTracker.logSaveSuccessful(relationLabel, details, ImportTracker.OPERATION_TYPE.INSERT);
                } catch (Exception ex) {
                    importTracker.logException(relationLabel, details, ImportTracker.OPERATION_TYPE.INSERT, ex);
                }
            }
        }
    }
}
