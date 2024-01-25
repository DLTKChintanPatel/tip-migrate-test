// LINT_TAG 137F6C7EA5982693B001768342630D754464D0E97F814AE3E393D99A09F37A9E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GCharMangMentQueryDTO;

import java.util.List;

public class CharManagementQueryResponseDTO extends BaseDTO {

    private List<GCharMangMentQueryDTO> charManagementList;

    public List<GCharMangMentQueryDTO> getCharManagementList() {
        return charManagementList;
    }

    public void setCharManagementList(List<GCharMangMentQueryDTO> charManagementList) {
        this.charManagementList = charManagementList;
    }
}
