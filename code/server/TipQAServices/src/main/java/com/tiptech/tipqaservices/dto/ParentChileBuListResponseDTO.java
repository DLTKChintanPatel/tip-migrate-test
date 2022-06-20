// LINT_TAG F3D4B9715083369B599AB596BC4C26C0414F5879E6F957921FDF8FEC22F40BAE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ParentChileBuListResponseDTO extends BaseDTO {
    List<String> parentChildBuList;
    public List<String> getParentChildBuList() {
        return parentChildBuList;
    }

    public void setParentChildBuList(List<String> parentChileBuList) {
        this.parentChildBuList = parentChileBuList;
    }
}
