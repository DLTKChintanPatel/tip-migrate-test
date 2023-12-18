// LINT_TAG 93910020C00E296A6188ED154C248609761A0BA2693AE90EC75D1E2BA16A788D
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.MemoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.lang.reflect.Field;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Service(value = "CodeMaintenanceUtilService")
@Scope("singleton")
public class CodeMaintenanceUtilService {
    
    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @Autowired
    private MemoService memoService;

    /**
     * Before call this util method, we need to make sure that the 
     *      provided domain class contains the property 'RStatus' and 'businessUnit' with exact spelling
     *      'RStatus' or 'businessUnit' is not under <composite-id> in the <hibernate-mapping> file
     *      
     * @return If duplicate found returns the message-code else null
     */
    public <T> String isDuplicateCodeFound(Class<T> domain, String propertyName, Object propertyValue, String requestBusinessUnit, 
                         Boolean isNewRecord, Boolean isReactivating) throws Exception {
        
        List<String> businessUnits = getBusinessUnits(requestBusinessUnit);
        List<T> items = codeMaintenanceUtilDAO.queryCode(domain, propertyName, propertyValue, businessUnits);

        return checkIsDuplicate(domain, items, requestBusinessUnit, isNewRecord, isReactivating);
    }

    /**
     * Before call this util method, we need to make sure that the 
     *      provided domain class contains the property 'RStatus' and 'businessUnit' with exact spelling
     *      'RStatus' or 'businessUnit' is not under <composite-id> in the <hibernate-mapping> file
     *
     * @return If duplicate found returns the message-code else null
     */
    public <T> String isDuplicateCodeFoundWithMultipleProperty(Class<T> domain, Map<String, String> propertyPair, String requestBusinessUnit,
                                                               Boolean isNewRecord, Boolean isReactivating) throws Exception {

        List<String> businessUnits = getBusinessUnits(requestBusinessUnit);
        List<T> items = codeMaintenanceUtilDAO.queryWithMultipleProperty(domain, propertyPair, businessUnits);

        return checkIsDuplicate(domain, items, requestBusinessUnit, isNewRecord, isReactivating);
    }

    /**
     * Before call this util method, we need to make sure that the 
     *      provided domain class contains the property 'RStatus' and 'businessUnit' with exact spelling
     *      'RStatus' or 'businessUnit' is under <composite-id> in the <hibernate-mapping> file
     *
     * @return If duplicate found returns the message-code else null
     */
    public <T> String isDuplicateCodeFoundWithCompositeKeyField(Class<T> domain, String propertyName, Object propertyValue, String requestBusinessUnit,
                                           Boolean isNewRecord, Boolean isReactivating, String compositeKeyFieldName, boolean isPropertyPartOfCompositeKey) throws Exception {

        List<String> businessUnits = getBusinessUnits(requestBusinessUnit);
        List<T> items = codeMaintenanceUtilDAO.queryCodeWithCompositeKeyField(domain, propertyName, propertyValue, businessUnits, compositeKeyFieldName,
                isPropertyPartOfCompositeKey);

        return checkIsDuplicate(domain, items, requestBusinessUnit, isNewRecord, isReactivating);
    }
    
    private List<String> getBusinessUnits(String requestBusinessUnit) {
        return businessUnitService.getChildrenOrParentBusinessUnits(requestBusinessUnit);
    }
    
    private <T> String checkIsDuplicate(Class<T> domain, List<T> items, String requestBusinessUnit,
                                        Boolean isNewRecord, Boolean isReactivating) throws NoSuchFieldException, IllegalAccessException {
        String message = null;
        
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

    public boolean checkAnyMemoNullOrEmpty(List<Long> mtsns, String businessUnit, String moduleType) {
        for (Long mtsn: mtsns) {
            MemoRequestDTO mreq = new MemoRequestDTO(moduleType, "A", mtsn);
            MemoResponseDTO memo = memoService.getMemoText(mreq, businessUnit);
            if (isNullorEmpty(memo.getText())) {
                return true;
            }
        }
        return false;
    }
}
