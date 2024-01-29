// LINT_TAG 68664CC50387B98D896B620D2EDB9336C8FA417243090D6BC1F290B23DF94CA4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AvailableMaterialRecordDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class AvailableMaterialResponseDTO extends BaseDTO {
    List <AvailableMaterialRecordDTO> availableMaterialList;

    public List<AvailableMaterialRecordDTO> getAvailableMaterialList() {
        return availableMaterialList;
    }

    public void setAvailableMaterialList(List<AvailableMaterialRecordDTO> availableMaterialList) {
        this.availableMaterialList = availableMaterialList;
    }
    
    public void addToAvailableMaterialList(List<AvailableMaterialRecordDTO> availableMaterialList) {
        this.availableMaterialList.addAll(availableMaterialList);
    }
}
