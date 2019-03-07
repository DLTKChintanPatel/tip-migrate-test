// LINT_TAG 67794A013684E9E6B292F8C39CA67BAB385D546CD074E766E3542446FF5AB82B

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;


public class SaveGtTransactionInTransferInResponseDTO extends BaseDTO{
    Map<String, Map<String, String> > failsList;

    public Map<String, Map<String, String>> getFailsList() {
        return failsList;
    }

    public void setFailsList(Map<String, Map<String, String>> failsList) {
        this.failsList = failsList;
    }
}
