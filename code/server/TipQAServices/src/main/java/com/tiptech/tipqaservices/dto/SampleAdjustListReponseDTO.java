// LINT_TAG 2D79FCD2F48D9D4AAAF2D4A59602698543BA90024C1B460D96340FF8EC44AEA4
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GAutoLevelDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SampleAdjustListReponseDTO extends BaseDTO {

    private List<GAutoLevelDTO> autoLevelList;

    public SampleAdjustListReponseDTO() {
    }

    public List<GAutoLevelDTO> getAutoLevelList() {
        return autoLevelList;
    }

    public void setAutoLevelList(List<GAutoLevelDTO> autoLevelList) {
        this.autoLevelList = autoLevelList;
    }

}
