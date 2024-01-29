// LINT_TAG 556872D31100C364E395363888AB897BDADCB3B89BE7B0DEF57D205A2F92485E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCharMngmntPartNumRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CharManagementPartNumbersDTO extends BaseDTO {
    List<GCharMngmntPartNumRel> partNumberList;

    public List<GCharMngmntPartNumRel> getPartNumberList() {
        return partNumberList;
    }

    public void setPartNumberList(List<GCharMngmntPartNumRel> partNumberList) {
        this.partNumberList = partNumberList;
    }
}
