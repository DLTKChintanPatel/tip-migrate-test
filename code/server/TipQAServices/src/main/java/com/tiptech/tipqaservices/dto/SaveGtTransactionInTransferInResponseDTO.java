// LINT_TAG C99DA23D93FA211EC2D817366E8CE3F8995716FE02321464C904468AAC47061B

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
