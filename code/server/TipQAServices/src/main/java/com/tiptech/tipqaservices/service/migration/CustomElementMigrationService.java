// LINT_TAG F9649D960B2C319833AEAF95CF6E2A0BAC526250ED9147C7E576FCCBB8A87B51
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.UiLayoutDAO;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.CustomElementCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementsRelDTO;
import com.tiptech.tipqaservices.dto.GUiLayoutDTO;
import com.tiptech.tipqaservices.dto.migration.BaseUiLayoutMigrationDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.RecordAndStatus;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.enums.MigrationEnums;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
import com.tiptech.tipqaservices.service.UiLayoutService;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

@Service(value = "CustomElementMigrationService")
public class CustomElementMigrationService extends BaseMigrationService {
    final String recordType = "Custom Elements (Data Segments)";
    final String ImportExportKeyForList = "customElementsList";

    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    UiLayoutService uiLayoutService;

    @Autowired
    UiLayoutDAO uiLayoutDAO;

    public static String getKey(CustomElementDTO dto) {
        return Long.toString(dto.getGUiElementsPk());
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<Long> elementPks, String moduleType, List<String> businessUnitList) throws SQLException {
        Set<Long> filteredElementPks = elementPks.stream().filter(pk -> !exportTracker.getCustomElementPkSet().contains(pk)).collect(Collectors.toSet());
        if (!filteredElementPks.isEmpty()) {
            try {
                List<GUiElements> elementsList = customElementDAO.getAllElementsByPk(new ArrayList<>(filteredElementPks));
                List<CustomElementDTO> elementDTOList = modifyGUIElementsList(elementsList);
                exportTracker.getCustomElementPkSet().addAll(filteredElementPks);

                for (CustomElementDTO element : elementDTOList) {
                    resultantMigrationDTO.getCustomElementsList().add(element);
                    filteredElementPks.remove(element.getGUiElementsPk());
                    exportTracker.logExportSuccess(recordType, element.getLabel() + " " + element.getGUiElementsPk() + ", " + moduleType);
                }
                for (Long pk : filteredElementPks) {
                    exportTracker.logExportFailure(recordType, pk + ", " + moduleType, null);
                }
            } catch (Exception ex) {
                exportTracker.logExportFailure(recordType + "(" + moduleType + ")", String.join(", ", filteredElementPks.toString()), ex);
                throw ex;
            }
        }
    }

    private List<CustomElementDTO> modifyGUIElementsList(List<GUiElements> elements) throws SQLException {
        List<CustomElementDTO> elementDTOList = new ArrayList<>();
        for (GUiElements gUiElements : elements) {
            CustomElementDTO elementDTO = new CustomElementDTO();
            String[] propertiesToIgnore = {"attributes"};
            copyProperties(gUiElements, elementDTO, propertiesToIgnore);
            if (!isNull(gUiElements.getAttributes())) {
                Clob clobObject = gUiElements.getAttributes();
                String clobString = clobObject.getSubString(1, (int) clobObject.length());
                elementDTO.setAttributes(clobString);
            }
            elementDTOList.add(elementDTO);
        }
        return elementDTOList;
    }

    private Map<String, GUiElements> getExisitingCustomElementsMap(List<CustomElementDTO> gUiElements, List<String> businessUnitList) {
        List<String> labels = gUiElements.stream().map(CustomElementDTO::getLabel).collect(Collectors.toList());
        List<GUiElements> existingElements = customElementDAO.getAllElementsByLabel(labels, businessUnitList);
        Map<String, GUiElements> existingElementsMap = new HashMap<>();
        if (!isNull(existingElements)) {
            existingElementsMap = ListUtils.listToMap(existingElements, GUiElements::getLabel);
        }
        return existingElementsMap;
    }

    private void createCustomElement(CustomElementDTO element, Date currentDate, ImportTracker importTracker, ImportTracker.OPERATION_TYPE operationType) throws SQLException, IOException {
        CustomElementCreateRequestDTO req = new CustomElementCreateRequestDTO();
        CustomElementCreateResponseDTO resp = new CustomElementCreateResponseDTO();
        copyProperties(element, req);
        req.setDateModified(currentDate);
        req.setWhoModified(userInfo.getLoginId());
        req.setBusinessUnit(userInfo.getBusinessUnit());
        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
            customDataCaptureService.updateElement(req, resp);
        } else {
            customDataCaptureService.createNewElement(req, resp);
        }
        importTracker.getElementExportIdToImportId().put(element.getElementId(), resp.getElement().getElementId());

        Long key = resp.getElement().getElementId();
        CustomElementDTO val = resp.getElement();
        RecordAndStatus<CustomElementDTO> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getCustomElementMap(), key.toString(), val);
        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
        importTracker.getRecordMapForImport().getCustomElementMap().put(key.toString(), recordAndStatus);
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getCustomElementsList())
                && !resultantMigrationDTO.getCustomElementsList().isEmpty()) {

            Date currentDate = dateUtils.getCurrentDBDate();
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Map<String, GUiElements> existingElementsMap = getExisitingCustomElementsMap(resultantMigrationDTO.getCustomElementsList(), businessUnitList);

            for (CustomElementDTO element : resultantMigrationDTO.getCustomElementsList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingElementsMap.get(element.getLabel()) != null, importTracker);
                RecordAndStatus<CustomElementDTO> recordAndStatus = getRecordAndStatus(importTracker.getRecordMapForImport().getCustomElementMap(), getKey(element), element);
                if (!isNull(operationType)) {
                    try {
                        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                            GUiElements previousRecord = existingElementsMap.get(element.getLabel());
                            if (previousRecord.getElementType().equals(element.getElementType())) {
                                element.setGUiElementsPk(previousRecord.getGUiElementsPk());
                                element.setAttributes(previousRecord.getAttributes().getSubString(1, (int) previousRecord.getAttributes().length()));
                                createCustomElement(element, currentDate, importTracker, operationType);
                                importTracker.logSaveSuccessful(recordType, element.getLabel(), operationType);
                                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                            } else {
                                importTracker.logException(recordType, element.getLabel() + "Cannot overwrite data segements of different type", operationType, null);
                                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                            }
                        } else {
                            createCustomElement(element, currentDate, importTracker, operationType);
                            importTracker.logSaveSuccessful(recordType, element.getLabel(), operationType);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        }
                    } catch (Exception ex) {
                        importTracker.logException(recordType, element.getLabel(), operationType, ex);
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                    }
                } else {
                    importTracker.logDuplicate(recordType, element.getLabel());
                    recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                }
            }
        }
    }

    public void saveCustomElementRelRecordsAndUILayout(ResultantMigrationDTO migrationDTO, String typeCode,
                                            long typePk,
                                            long typeRevForCustomRecord,
                                            long typeRevForUiLayout,
                                            String businessUnit,
                                            Date currentDate,
                                            GUiCustomRecords gUiCustomRecords,
                                            List<GUiRecordsToElements> gUiRecordsToElements,
                                            List<GUiLayoutDTO> gUiLayoutDTOS, ImportTracker importTracker) {
        importBatch(importTracker, migrationDTO, importTracker.getConfiguration().getBusinessUnitList());
        if (!isNull(gUiCustomRecords)) {
            // Custom Record
            GUiCustomRecords lastRec = customElementDAO.getLatestCustomRecord(typePk, gUiCustomRecords.getModuleName());

            gUiCustomRecords.setGUiCustomRecordsPk(0);
            gUiCustomRecords.setModuleFk(typePk);
            gUiCustomRecords.setModuleRev(typeRevForCustomRecord);
            gUiCustomRecords.setRevision(isNull(lastRec) ? 1 : lastRec.getRevision() + 1);
            gUiCustomRecords.setDateModified(currentDate);
            gUiCustomRecords.setWhoModified(userInfo.getLoginId());
            customElementDAO.saveOrUpdate(gUiCustomRecords);

            // Custom Record To Elements
            for (GUiRecordsToElements recToElem : gUiRecordsToElements) {
                Long newID = importTracker.getElementExportIdToImportId().get(recToElem.getGUiElementsPk());
                if (!isNull(newID)) {
                    RecordAndStatus<CustomElementDTO> recordAndStatus = importTracker.getRecordMapForImport().getCustomElementMap().get(Long.toString(recToElem.getGUiElementsPk()));
                    if (isRecordStatusPassed(recordAndStatus)) {
                        recToElem.setGUiElementsPk(newID);
                        recToElem.setgUiElementsRevision(1L);
                        recToElem.setGUiCustomRecordsPk(gUiCustomRecords.getGUiCustomRecordsPk());
                        customElementDAO.saveOrUpdate(recToElem);
                    }
                }
            }
        }
        if (!isNull(gUiLayoutDTOS)) {
            // UI Layouts
            for (GUiLayoutDTO dto : gUiLayoutDTOS) {
                String modifiedLayoutString = uiLayoutService.replaceOldIdtoNewIdOfCustomElements(dto.getLayout(), importTracker.getElementExportIdToImportId());
                uiLayoutDAO.saveOrUpdateUILayout(userInfo.getLoginId(), dto.getScreenName(), typeCode, typeRevForUiLayout, businessUnit, modifiedLayoutString);
            }
        }
    }

    public void populateUiLayoutInMigrationDTO(ResultantMigrationDTO resultantMigrationDTO,
                                               ExportTracker exportTracker,
                                               BaseUiLayoutMigrationDTO typeMigrationDTO,
                                               String type,
                                               long moduleFk,
                                               long typeRevForCustomRecord, //typeRevForCustomRecord and typeRevForUiLayout can be different
                                               long typeRevForUiLayout,
                                               String moduleName,
                                               List<String> uiScreenNames,
                                               String businessUnit,
                                               List<String> businessUnitList) throws SQLException {
        CustomElementsRelDTO relation = customDataCaptureService.getCustomElementsRelData(
                type,
                moduleFk,
                typeRevForCustomRecord,
                typeRevForUiLayout,
                moduleName,
                uiScreenNames,
                businessUnit);

        if (!relation.getCustomElements().isEmpty() && "T".equals(exportTracker.getRequestParams().getExportDataSegments())) {
            Set<Long> elementPks = relation.getCustomElements().stream().map(CustomElementDTO::getGUiElementsPk).collect(Collectors.toSet());
            exportBatch(resultantMigrationDTO, exportTracker, elementPks, moduleName, businessUnitList);
            typeMigrationDTO.setgUiCustomRecords(relation.getgUiCustomRecords());
            typeMigrationDTO.setgUiRecordsToElementsList(relation.getgUiRecordsToElementsList());
        }
        if ("T".equals(exportTracker.getRequestParams().getIncludeUiConfig())) {
            typeMigrationDTO.setgUiLayoutList(relation.getgUiLayoutList());
        }
    }
}
