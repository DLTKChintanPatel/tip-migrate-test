// LINT_TAG 6C04BB9B274CB5F291A5A59D27F70C78E79AA7FACC4AF1CDCE068E468A5746AA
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
