// LINT_TAG 323B3C55871738DB8309226775AB5A982E2FECBDB5EE1B64B3BE07C35A97DB9E
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.lang.reflect.Field;
import java.util.List;

@Service(value = "CodeMaintenanceUtil")
@Scope("singleton")
public class CodeMaintenanceUtil {
    
    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    /**
     * Before call this util method, we need to make sure that the provided domain class contains the property 'RStatus' and 'businessUnit'
     * @return If duplicate found returns the message-code else null
     */
    public <T> String isDuplicateCodeFound(Class<T> domain, String propertyName, String propertyValue, String requestBusinessUnit, 
                         Boolean isNewRecord, Boolean isReactivating) throws NoSuchFieldException, IllegalAccessException {
        String message = null;
        
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(requestBusinessUnit);
        List<T> items = codeMaintenanceUtilDAO.queryCode(domain, propertyName, propertyValue, businessUnits);

        Field rStatusField = domain.getDeclaredField("RStatus");
        rStatusField.setAccessible(true);

        Field businessUnitField = domain.getDeclaredField("businessUnit");
        businessUnitField.setAccessible(true);

        for (T item : items) {
            String rStatus = (String) rStatusField.get(item);
            String businessUnit = (String) businessUnitField.get(item);

            if (isNewRecord) {
                if (businessUnit.equals(requestBusinessUnit)) {
                    message = "DUPLICATE_RECORD_IN_SAME_BU";
                    break;
                } else if ("A".equals(rStatus)) {
                    message = "DUPLICATE_RECORD_IN_OTHER_BU";
                    break;
                }
            } else if (isReactivating && "A".equals(rStatus)) {
                message = "DUPLICATE_ACTIVE_RECORD";
                break;
            }
        }

        return message;
    }
}
