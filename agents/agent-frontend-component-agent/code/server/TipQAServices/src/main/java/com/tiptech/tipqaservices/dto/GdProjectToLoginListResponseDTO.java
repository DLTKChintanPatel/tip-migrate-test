// LINT_TAG E3A65DE88D2DE2E302CE75A700D988B8094193CDA5A7057AC466FF905F51AC56

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GdProjectToLoginDTO;
import java.util.List;


public class GdProjectToLoginListResponseDTO extends BaseDTO{
    private List<GdProjectToLoginDTO> gdProjectToLoginList;

    public List<GdProjectToLoginDTO> getGdProjectToLoginList() {
        return gdProjectToLoginList;
    }

    public void setGdProjectToLoginList(List<GdProjectToLoginDTO> gdProjectToLoginList) {
        this.gdProjectToLoginList = gdProjectToLoginList;
    }
}
