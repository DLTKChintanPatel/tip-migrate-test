// LINT_TAG 226026F81D0C1D6AF0F8144135990334F53BABC24ED5D4D4587014261D43DF6A
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.StandardDispDAO;
import com.tiptech.tipqadatamodel.domain.GStandardDisp;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "GStandardDispMigrationService")
public class GStandardDispMigrationService extends BaseMigrationService {
    final String recordType = "Standard Disposition";
    final String ImportExportKeyForList = "gStandardDispList";

    @Autowired
    StandardDispDAO standardDispDAO;

    @Autowired
    AttachmentMigrationService attachmentMigrationService;

    @Autowired
    MemoService memoService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    UserInfo userInfo;

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker,
                            Set<String> shortDescList, List<String> businessUnitList) throws SQLException {

        Set<String> newShortDescs = shortDescList.stream().filter(x -> !exportTracker.getStandardDispSet().contains(x) && !StringHelper.isNullorEmpty(x)).collect(Collectors.toSet());
        if (!newShortDescs.isEmpty()) {
            try {
                List<GStandardDisp> standardDispList = standardDispDAO.getGStandardDispList(new ArrayList<>(newShortDescs), businessUnitList);
                exportTracker.getStandardDispSet().addAll(newShortDescs);
                for (GStandardDisp standardDisp : standardDispList) {
                    attachmentMigrationService.exportAttachmentGrp(
                            resultantMigrationDTO,
                            exportTracker,
                            standardDisp.getAttachmentGrp(),
                            "NC",
                            standardDisp.getBusinessUnit()
                    );
                    attachmentMigrationService.exportAttachmentGrp(
                            resultantMigrationDTO,
                            exportTracker,
                            standardDisp.getAttachmentGrpTemplate(),
                            "NC",
                            standardDisp.getBusinessUnit()
                    );
                    standardDisp.setStandDispMtsnText(memoService.getMemoTextHtml(
                            standardDisp.getStandDispMtsn(),
                            "NC",
                            "A",
                            standardDisp.getBusinessUnit()
                    ));
                    resultantMigrationDTO.getgStandardDispList().add(standardDisp);
                    newShortDescs.remove(standardDisp.getShortDesc());
                    exportTracker.logExportSuccess(recordType, standardDisp.getShortDesc());
                }
                for (String standardDisp : newShortDescs) {
                    exportTracker.logNotFound(recordType, standardDisp);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType, String.join(", ", newShortDescs), ex);
                throw ex;
            }
        }
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList) && !resultantMigrationDTO.getgStandardDispList().isEmpty()) {
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
                Date currentDate = dateUtils.getCurrentUTCDate();
                List<String> businessUnitList = importTracker.getConfiguration().getBusinessUnitList();
                Map<String, GStandardDisp> existingStandardDisp = getExistingStandardDispMap(resultantMigrationDTO.getgStandardDispList(), businessUnitList);

                for (GStandardDisp standardDisp : resultantMigrationDTO.getgStandardDispList()) {
                    ImportTracker.OPERATION_TYPE operationType = getOperationType(existingStandardDisp.get(standardDisp.getShortDesc()) != null, importTracker);
                    RecordAndStatus<GStandardDisp> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getStandardDispMap(), standardDisp.getShortDesc(), standardDisp);
                    if (!isNull(operationType)) {
                        try {
                            importGStandardDisp(standardDisp, currentDate, importTracker, operationType, existingStandardDisp);
                            importTracker.logSaveSuccessful(recordType, standardDisp.getShortDesc(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        } catch (Exception ex) {
                            importTracker.logException(recordType, standardDisp.getShortDesc(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, standardDisp.getShortDesc());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
            }
        }
    }

    private Map<String, GStandardDisp> getExistingStandardDispMap(List<GStandardDisp> standardDispList, List<String> businessUnitList) {
        List<GStandardDisp> existingList = standardDispDAO.getGStandardDispList(
                standardDispList.stream().map(GStandardDisp::getShortDesc).collect(Collectors.toList()),
                businessUnitList
        );
        Map<String, GStandardDisp> existingMap = new HashMap<>();
        if (!isNull(existingList)) {
            existingMap = ListUtils.listToMap(existingList, GStandardDisp::getShortDesc);
        }
        return existingMap;
    }

    private void importGStandardDisp(GStandardDisp standardDisp, Date currentDate, ImportTracker importTracker,
                                     ImportTracker.OPERATION_TYPE operationType, Map<String, GStandardDisp> existingStandardDisp) throws Exception {

        String srcBusinessUnit = standardDisp.getBusinessUnit();
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            GStandardDisp previousRecord = existingStandardDisp.get(standardDisp.getShortDesc());
            standardDisp.setGStandardDispPk(previousRecord.getGStandardDispPk());
            standardDisp.setBusinessUnit(previousRecord.getBusinessUnit());
            standardDisp.setUniquesn(previousRecord.getUniquesn());
        } else {
            standardDisp.setGStandardDispPk(0);
            standardDisp.setBusinessUnit(userInfo.getBusinessUnit());
        }
        standardDisp.setLoginid(userInfo.getLoginId());
        standardDisp.setNdate(currentDate);
        standardDisp.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(
                importTracker,
                standardDisp.getAttachmentGrp(),
                "NC",
                srcBusinessUnit,
                standardDisp.getBusinessUnit()
        ));
        standardDisp.setAttachmentGrp(attachmentMigrationService.importAttachmentGrp(
                importTracker,
                standardDisp.getAttachmentGrpTemplate(),
                "NC",
                srcBusinessUnit,
                standardDisp.getBusinessUnit()
        ));
        standardDisp.setStandDispMtsn(memoService.saveMemoHtml(
                "NC",
                standardDisp.getBusinessUnit(),
                standardDisp.getStandDispMtsnText(),
                standardDisp.getStandDispMtsn()
        ));
        standardDispDAO.updateSaveStandardDisposition(standardDisp, operationType != ImportTracker.OPERATION_TYPE.OVERWRITE);
    }
}
