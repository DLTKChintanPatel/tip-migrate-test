// LINT_TAG A5EAA41326474C7AC92CB1A2CF05E5470C6605722F15C2B84BBB5061BFE4452E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ParentChileBuListResponseDTO extends BaseDTO {
    List<String> parentChildBuList;
    boolean parentBu;

    public List<String> getParentChildBuList() {

        return parentChildBuList;
    }

    public void setParentChildBuList(List<String> parentChileBuList) {

        this.parentChildBuList = parentChileBuList;
    }

    public boolean isParentBu() {
        return parentBu;
    }

    public void setParentBu(boolean parentBu) {
        this.parentBu = parentBu;
    }
}
