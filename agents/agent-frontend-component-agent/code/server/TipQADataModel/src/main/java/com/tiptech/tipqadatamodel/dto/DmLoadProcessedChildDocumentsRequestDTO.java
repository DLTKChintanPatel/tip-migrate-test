package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class DmLoadProcessedChildDocumentsRequestDTO extends BaseDTO {

    private List<Long> childDocSns;

    private String businessUnit;

    public DmLoadProcessedChildDocumentsRequestDTO() {

    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<Long> getChildDocSns() {
        return childDocSns;
    }

    public void setChildDocSns(List<Long> childDocSns) {
        this.childDocSns = childDocSns;
    }
}
