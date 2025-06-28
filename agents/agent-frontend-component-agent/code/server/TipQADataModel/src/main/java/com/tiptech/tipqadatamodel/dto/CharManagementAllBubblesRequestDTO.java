// LINT_TAG 22816F2F3387C7FE6434EC8374811F2D1002CD71833ADA874D185ADF04CF9CF5
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class CharManagementAllBubblesRequestDTO extends BaseRequestDTO{
    List<Long> gCharManagementPkList;

    public List<Long> getgCharManagementPkList() {
        return gCharManagementPkList;
    }

    public void setgCharManagementPkList(List<Long> gCharManagementPkList) {
        this.gCharManagementPkList = gCharManagementPkList;
    }
}
