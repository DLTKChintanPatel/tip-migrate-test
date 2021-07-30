// LINT_TAG 165BD67FD7C1353875E503C3CD670C0B8CDEBD42A52012145CDF34C1B6B81945
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CustomElementCreateRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementCreateResponseDTO;
import com.tiptech.tipqaservices.dto.migration.ExportTracker;
import com.tiptech.tipqaservices.dto.migration.ImportTracker;
import com.tiptech.tipqaservices.dto.migration.ResultantMigrationDTO;
import com.tiptech.tipqaservices.service.CustomDataCaptureService;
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
import java.util.function.Function;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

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


    public boolean exportBatch(ResultantMigrationDTO resultantMigrationDTO, ExportTracker exportTracker, Set<Long> elementPks, String moduleType, List<String> businessUnitList) {
        boolean success = true;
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
                success = false;
            }
        }
        return success;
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
            existingElementsMap = existingElements.stream().collect(Collectors.toMap(GUiElements::getLabel, Function.identity()));
        }
        return existingElementsMap;
    }

    private void createCustomElement(CustomElementDTO element, Date currentDate, ImportTracker importTracker) throws SQLException, IOException {
        CustomElementCreateRequestDTO req = new CustomElementCreateRequestDTO();
        CustomElementCreateResponseDTO resp = new CustomElementCreateResponseDTO();
        copyProperties(element, req);
        req.setDateModified(currentDate);
        req.setWhoModified(userInfo.getLoginId());
        req.setBusinessUnit(userInfo.getBusinessUnit());
        customDataCaptureService.createNewElement(req, resp);
        importTracker.getElementExportIdToImportId().put(element.getElementId(), resp.getElement().getElementId());
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) throws Throwable {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getCustomElementsList())
                && !resultantMigrationDTO.getCustomElementsList().isEmpty()) {

            Date currentDate = dateUtils.getCurrentDBDate();
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Map<String, GUiElements> existingElementsMap = getExisitingCustomElementsMap(resultantMigrationDTO.getCustomElementsList(), businessUnitList);

            for (CustomElementDTO element : resultantMigrationDTO.getCustomElementsList()) {
                ImportTracker.OPERATION_TYPE operationType = getOperationType(existingElementsMap.get(element.getLabel()) != null, importTracker);
                if (!isNull(operationType)) {
                    try {
                        if (operationType == ImportTracker.OPERATION_TYPE.OVERWRITE) {
                            importTracker.logDuplicate(recordType, element.getLabel());
                        } else {
                            createCustomElement(element, currentDate, importTracker);
                            importTracker.logSaveSuccessful(recordType, element.getLabel(), operationType);
                        }
                    } catch (Exception ex) {
                        importTracker.logException(recordType, element.getLabel(), operationType, ex);
                    }
                }
            }
        }
    }
}
