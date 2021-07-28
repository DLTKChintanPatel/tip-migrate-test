// LINT_TAG E10ECB5F12B7C656988450C382ED4E53117B37101A492E3949B66EF36641C588
package com.tiptech.tipqaservices.service.migration;

import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.domain.GUiElements;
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
    final String ImportExportKeyForList = "gUiElementsList";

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
        Set<Long> filteredElementPks = elementPks.stream().filter(pk -> !exportTracker.getCustomeElementPkSet().contains(pk)).collect(Collectors.toSet());
        if (!filteredElementPks.isEmpty()) {
            try {
                List<GUiElements> elementsList = customElementDAO.getAllElementsByPk(new ArrayList<>(filteredElementPks));
                for (GUiElements element : elementsList) {
                    resultantMigrationDTO.getgUiElementsList().add(element);
                    exportTracker.getCustomeElementPkSet().add(element.getGUiElementsPk());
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

    private Map<String, GUiElements> getExisitingCustomElementsMap(List<GUiElements> gUiElements, List<String> businessUnitList) {
        List<String> labels = gUiElements.stream().map(GUiElements::getLabel).collect(Collectors.toList());
        List<GUiElements> existingElements = customElementDAO.getAllElementsByLabel(labels, businessUnitList);
        Map<String, GUiElements> existingElementsMap = new HashMap<>();
        if (!isNull(existingElements)) {
            existingElementsMap = existingElements.stream().collect(Collectors.toMap(GUiElements::getLabel, Function.identity()));
        }
        return existingElementsMap;
    }

    private void createCustomElement(GUiElements element, Date currentDate, ImportTracker importTracker) throws SQLException, IOException {
        CustomElementCreateRequestDTO req = new CustomElementCreateRequestDTO();
        CustomElementCreateResponseDTO resp = new CustomElementCreateResponseDTO();
        copyProperties(element, req);
        req.setDateModified(currentDate);
        req.setWhoModified(userInfo.getLoginId());
        req.setBusinessUnit(userInfo.getBusinessUnit());
        customDataCaptureService.createNewElement(req, resp);
        importTracker.getExportElementPkToImportPk().put(element.getGUiElementsPk(), resp.getElement().getGUiElementsPk());
    }

    public void importBatch(ImportTracker importTracker, ResultantMigrationDTO resultantMigrationDTO, List<String> businessUnitList) throws Throwable {
        if (!importTracker.getImportedNodeSet().contains(ImportExportKeyForList)
                && !isNull(resultantMigrationDTO.getgUiElementsList())
                && !resultantMigrationDTO.getgUiElementsList().isEmpty()) {

            Date currentDate = dateUtils.getCurrentDBDate();
            importTracker.getImportedNodeSet().add(ImportExportKeyForList);
            Map<String, GUiElements> existingElementsMap = getExisitingCustomElementsMap(resultantMigrationDTO.getgUiElementsList(), businessUnitList);

            for (GUiElements element : resultantMigrationDTO.getgUiElementsList()) {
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
