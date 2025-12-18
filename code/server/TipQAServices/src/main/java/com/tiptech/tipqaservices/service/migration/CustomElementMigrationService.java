// LINT_TAG 87BD6569B25F2317B9F618146A237010E5F2C194FCA1E11AEFADA7BE9045CB82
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
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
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
    private static final Logger LOGGER = LogManager.getLogger(CustomElementMigrationService.class);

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

    @Autowired
    private SessionFactory sessionFactory;

    public static String getKey(CustomElementDTO dto) {
        return Long.toString(dto.getElementId());
    }

    public void exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<Long> elementPks, String moduleType, List<String> businessUnitList) throws SQLException {
        Set<Long> filteredElementPks = elementPks.stream().filter(pk -> !exportTracker.getCustomElementPkSet().contains(pk) && !isNull(pk)).collect(Collectors.toSet());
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
                    exportTracker.logNotFound(recordType, pk + ", " + moduleType);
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
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getCustomElementsList())
                && !resultantMigrationDTO.getCustomElementsList().isEmpty()) {

            Date currentDate = dateUtils.getCurrentUTCDate();
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            try {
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

                                    // Register with Query Builder for all applicable modules
                                    registerImportedElementWithQueryBuilder(element, importTracker, operationType);
                                } else {
                                    importTracker.logException(recordType, element.getLabel() + " Cannot overwrite data segments of different type", operationType, null);
                                    recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                                }
                            } else {
                                createCustomElement(element, currentDate, importTracker, operationType);
                                importTracker.logSaveSuccessful(recordType, element.getLabel(), operationType);
                                recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);

                                // Register with Query Builder for all applicable modules
                                registerImportedElementWithQueryBuilder(element, importTracker, operationType);
                            }
                        } catch (Exception ex) {
                            importTracker.logException(recordType, element.getLabel(), operationType, ex);
                            recordAndStatus.setStatus(MigrationEnums.MigrationStatus.FAIL);
                        }
                    } else {
                        importTracker.logDuplicate(recordType, element.getLabel());
                        recordAndStatus.setStatus(MigrationEnums.MigrationStatus.PASS);
                        GUiElements prevElement = existingElementsMap.get(element.getLabel());
                        if (!isNull(prevElement)) {
                            importTracker.getElementExportIdToImportId().put(element.getElementId(), prevElement.getElementId());
                        }
                    }
                }
            } catch (Exception ex) {
                importTracker.logExceptionInBatch(recordType, ex);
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
            boolean customRecordSaved = false;
            ImportTracker.OPERATION_TYPE customRecordOperationType = ImportTracker.OPERATION_TYPE.INSERT;
            try {
                GUiCustomRecords lastRec = customElementDAO.getLatestCustomRecord(typePk, gUiCustomRecords.getModuleName());
                if (lastRec != null) {
                    customRecordOperationType = ImportTracker.OPERATION_TYPE.OVERWRITE;
                }
                gUiCustomRecords.setGUiCustomRecordsPk(0);
                gUiCustomRecords.setModuleFk(typePk);
                gUiCustomRecords.setModuleRev(typeRevForCustomRecord);
                gUiCustomRecords.setRevision(isNull(lastRec) ? 1 : lastRec.getRevision() + 1);
                gUiCustomRecords.setDateModified(currentDate);
                gUiCustomRecords.setWhoModified(userInfo.getLoginId());
                customElementDAO.saveOrUpdate(gUiCustomRecords);
                customRecordSaved = true;
                importTracker.logSaveSuccessful("Ui Custom Record", typeCode + ", " + typeRevForCustomRecord, customRecordOperationType);
            } catch (Exception ex) {
                importTracker.logException("Ui Custom Record", typeCode + ", " + typeRevForCustomRecord, customRecordOperationType, ex);
            }

            String[] modulesToSaveRevision = {"shopData", "specificInstructions", "logEvents", "logEventsViewEvent", "tcDetail",  "ipCommonCriteriaDetail", "ipSpecificCriteriaDetail",
                                              "riCommonCriteriaDetail", "riSpecificCriteriaDetail", "cmIdentification", "cmProcessing", "cmClosure", "itemMasterPartNumber", "specificCriteriaDetail"};
            // Custom Record To Elements
            if (customRecordSaved) {
                for (GUiRecordsToElements recToElem : gUiRecordsToElements) {
                    String oldUiElementPkAsString = String.valueOf(recToElem.getGUiElementsPk());
                    try {
                        Long newID = importTracker.getElementExportIdToImportId().get(recToElem.getGUiElementsPk());
                        boolean skipped = true;
                        if (!isNull(newID)) {
                            RecordAndStatus<CustomElementDTO> recordAndStatus = importTracker.getRecordMapForImport().getCustomElementMap().get(Long.toString(recToElem.getGUiElementsPk()));
                            if (isRecordStatusPassed(recordAndStatus)) {
                                recToElem.setGUiElementsPk(newID);
                                recToElem.setgUiElementsRevision(Arrays.stream(modulesToSaveRevision).anyMatch(recToElem.getScreenName()::equals) ? 1L : null);
                                recToElem.setGUiCustomRecordsPk(gUiCustomRecords.getGUiCustomRecordsPk());
                                customElementDAO.saveOrUpdate(recToElem);

                                // BUG FIX: Register imported data segments with Query Builder
                                // Without this, imported segments won't appear in Query Builder because
                                // Q_TYPE_FIELDS entries are not created during import
                                if ("T".equals(gUiCustomRecords.getEnableCustomDataCapture())) {
                                    try {
                                        Session session = sessionFactory.getCurrentSession();
                                        customDataCaptureService.registerElementWithQueryBuilder(
                                            session,
                                            newID,  // elementID
                                            gUiCustomRecords.getModuleName(),  // module name (NC, CA, AM, etc.)
                                            recToElem.getScreenName(),  // screen name (shopData, identification, etc.)
                                            recToElem.getgUiElementsRevision(),  // max revision
                                            businessUnit  // business unit
                                        );
                                        LOGGER.debug("Successfully registered element {} with Query Builder for module {}",
                                            newID, gUiCustomRecords.getModuleName());
                                    } catch (Throwable qbEx) {
                                        // Log but don't fail the entire import if Query Builder registration fails
                                        LOGGER.error("Failed to register element {} with Query Builder: {}",
                                            newID, qbEx.getMessage(), qbEx);
                                        importTracker.logException(
                                            "Query Builder registration for element ", newID.toString(), ImportTracker.OPERATION_TYPE.PROCESS, qbEx);
                                    }
                                }

                                skipped = false;
                                importTracker.logSaveSuccessful("UI Records To Element", oldUiElementPkAsString, ImportTracker.OPERATION_TYPE.INSERT);
                            }
                        }
                        if (skipped) {
                            importTracker.logSkipRecord("UI Records To Element", oldUiElementPkAsString, "UI Element");
                        }
                    } catch (Exception ex) {
                        importTracker.logException("UI Records To Element", oldUiElementPkAsString, ImportTracker.OPERATION_TYPE.INSERT, ex);
                    }
                }
            }
        }
        if (!isNull(gUiLayoutDTOS)) {
            // UI Layouts
            String type = "UI Layout/Configuration";
            for (GUiLayoutDTO dto : gUiLayoutDTOS) {
                String details = dto.getScreenName() + ", " + typeCode;
                try {
                    String modifiedLayoutString = uiLayoutService.replaceOldIdtoNewIdOfCustomElements(dto.getLayout(), importTracker.getElementExportIdToImportId());
                    importTracker.getMigrationLoggerService().info(type + "(" + details + ") has been successfully prepared for new setup.");

                    uiLayoutDAO.saveOrUpdateUILayout(userInfo.getLoginId(), dto.getScreenName(), typeCode, typeRevForUiLayout, businessUnit, modifiedLayoutString);
                    importTracker.logSaveSuccessful(type, details, ImportTracker.OPERATION_TYPE.INSERT);
                } catch (Exception ex) {
                    importTracker.logException(type, details, ImportTracker.OPERATION_TYPE.INSERT, ex);
                }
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

    /**
     * Register imported Data Segment with Query Builder for all applicable modules.
     * This ensures imported Data Segments appear immediately in Query Builder dropdowns.
     */
    private void registerImportedElementWithQueryBuilder(CustomElementDTO element,
                                                         ImportTracker importTracker,
                                                         ImportTracker.OPERATION_TYPE operationType) {
        Session session = null;
        org.hibernate.Transaction tx = null;
        try {
            Long newElementId = importTracker.getElementExportIdToImportId().get(element.getElementId());
            if (newElementId == null || newElementId == 0) {
                LOGGER.warn("Cannot register element {} with Query Builder - new element ID not found",
                           element.getLabel());
                return;
            }

            // Create our own session and transaction for Query Builder registration
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            String targetBusinessUnit = userInfo.getBusinessUnit();

            // Register for NC module
            if ("T".equals(element.getAppliesToNC())) {
                try {
                    customDataCaptureService.registerElementWithQueryBuilder(
                        session, newElementId, "NC", "shopData", null, targetBusinessUnit
                    );
                    LOGGER.debug("Registered imported element {} ({}) with NC Query Builder",
                               element.getLabel(), newElementId);
                } catch (Throwable ex) {
                    LOGGER.error("Failed to register element {} with NC Query Builder: {}",
                               element.getLabel(), ex.getMessage());
                    importTracker.logException("Query Builder registration (NC)",
                                             element.getLabel(), operationType, ex);
                }
            }

            // Register for CA module
            if ("T".equals(element.getAppliesToCA())) {
                try {
                    customDataCaptureService.registerElementWithQueryBuilder(
                        session, newElementId, "CA", "identification", null, targetBusinessUnit
                    );
                    LOGGER.debug("Registered imported element {} ({}) with CA Query Builder",
                               element.getLabel(), newElementId);
                } catch (Throwable ex) {
                    LOGGER.error("Failed to register element {} with CA Query Builder: {}",
                               element.getLabel(), ex.getMessage());
                }
            }

            // Register for AM module
            if ("T".equals(element.getAppliesToAM())) {
                try {
                    customDataCaptureService.registerElementWithQueryBuilder(
                        session, newElementId, "AM", "identification", null, targetBusinessUnit
                    );
                    LOGGER.debug("Registered imported element {} ({}) with AM Query Builder",
                               element.getLabel(), newElementId);
                } catch (Throwable ex) {
                    LOGGER.error("Failed to register element {} with AM Query Builder: {}",
                               element.getLabel(), ex.getMessage());
                }
            }

            // Register for CH module
            if ("T".equals(element.getAppliesToCH())) {
                try {
                    customDataCaptureService.registerElementWithQueryBuilder(
                        session, newElementId, "CH", "shopData", null, targetBusinessUnit
                    );
                    LOGGER.debug("Registered imported element {} ({}) with CH Query Builder",
                               element.getLabel(), newElementId);
                } catch (Throwable ex) {
                    LOGGER.error("Failed to register element {} with CH Query Builder: {}",
                               element.getLabel(), ex.getMessage());
                }
            }

            // Register for IP module
            if ("T".equals(element.getAppliesToIP())) {
                try {
                    customDataCaptureService.registerElementWithQueryBuilder(
                        session, newElementId, "IP", "shopData", null, targetBusinessUnit
                    );
                    LOGGER.debug("Registered imported element {} ({}) with IP Query Builder",
                               element.getLabel(), newElementId);
                } catch (Throwable ex) {
                    LOGGER.error("Failed to register element {} with IP Query Builder: {}",
                               element.getLabel(), ex.getMessage());
                }
            }

            // Register for RI module
            if ("T".equals(element.getAppliesToRI())) {
                try {
                    customDataCaptureService.registerElementWithQueryBuilder(
                        session, newElementId, "RI", "shopData", null, targetBusinessUnit
                    );
                    LOGGER.debug("Registered imported element {} ({}) with RI Query Builder",
                               element.getLabel(), newElementId);
                } catch (Throwable ex) {
                    LOGGER.error("Failed to register element {} with RI Query Builder: {}",
                               element.getLabel(), ex.getMessage());
                }
            }

            // Register for APQ module
            if ("T".equals(element.getAppliesToAPQ())) {
                try {
                    customDataCaptureService.registerElementWithQueryBuilder(
                        session, newElementId, "APQ", "shopData", null, targetBusinessUnit
                    );
                    LOGGER.debug("Registered imported element {} ({}) with APQ Query Builder",
                               element.getLabel(), newElementId);
                } catch (Throwable ex) {
                    LOGGER.error("Failed to register element {} with APQ Query Builder: {}",
                               element.getLabel(), ex.getMessage());
                }
            }

            // Register for FME module
            if ("T".equals(element.getAppliesToFME())) {
                try {
                    customDataCaptureService.registerElementWithQueryBuilder(
                        session, newElementId, "FME", "shopData", null, targetBusinessUnit
                    );
                    LOGGER.debug("Registered imported element {} ({}) with FME Query Builder",
                               element.getLabel(), newElementId);
                } catch (Throwable ex) {
                    LOGGER.error("Failed to register element {} with FME Query Builder: {}",
                               element.getLabel(), ex.getMessage());
                }
            }

            // Register for CM module
            if ("T".equals(element.getAppliesToCM())) {
                try {
                    customDataCaptureService.registerElementWithQueryBuilder(
                        session, newElementId, "CM", "identification", null, targetBusinessUnit
                    );
                    LOGGER.debug("Registered imported element {} ({}) with CM Query Builder",
                               element.getLabel(), newElementId);
                } catch (Throwable ex) {
                    LOGGER.error("Failed to register element {} with CM Query Builder: {}",
                               element.getLabel(), ex.getMessage());
                }
            }

            // Register for RSK module
            if ("T".equals(element.getAppliesToRSK())) {
                try {
                    customDataCaptureService.registerElementWithQueryBuilder(
                        session, newElementId, "RSK", "shopData", null, targetBusinessUnit
                    );
                    LOGGER.debug("Registered imported element {} ({}) with RSK Query Builder",
                               element.getLabel(), newElementId);
                } catch (Throwable ex) {
                    LOGGER.error("Failed to register element {} with RSK Query Builder: {}",
                               element.getLabel(), ex.getMessage());
                }
            }

            // Commit the transaction
            if (tx != null) {
                tx.commit();
                LOGGER.info("Successfully registered imported element {} with Query Builder", element.getLabel());
            }

        } catch (Exception ex) {
            LOGGER.error("Failed to register imported element {} with Query Builder: {}",
                       element.getLabel(), ex.getMessage(), ex);
            if (tx != null) {
                try {
                    tx.rollback();
                    LOGGER.debug("Transaction rolled back for element {}", element.getLabel());
                } catch (Exception rbEx) {
                    LOGGER.error("Failed to rollback transaction: {}", rbEx.getMessage());
                }
            }
            importTracker.logException("Query Builder registration",
                                     element.getLabel(), operationType, ex);
        } finally {
            // Always close the session
            if (session != null && session.isOpen()) {
                try {
                    session.close();
                } catch (Exception closeEx) {
                    LOGGER.error("Failed to close session: {}", closeEx.getMessage());
                }
            }
        }
    }
}
