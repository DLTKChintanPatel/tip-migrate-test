// LINT_TAG 77E3B78FCBA8F64B66B64B92F6ADE43DBC1B0AB8FBED6D15B30553BD7C8B17F4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.LabelCheckOutToolNum;
import com.tiptech.tipqadatamodel.domain.LabelIpInsp;
import com.tiptech.tipqadatamodel.domain.LabelRiInsp;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class SaveLabelDataResponseDTO extends BaseDTO {
    private String businessUnit;
    private LabelIpInsp labelIpInsp;
    private LabelRiInsp labelRiInsp;
    private List<LabelCheckOutToolNum> labelCheckOutToolNumList;

    public LabelIpInsp getLabelIpInsp() {
        return labelIpInsp;
    }

    public void setLabelIpInsp(LabelIpInsp labelIpInsp) {
        this.labelIpInsp = labelIpInsp;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public LabelRiInsp getLabelRiInsp() {
        return labelRiInsp;
    }

    public void setLabelRiInsp(LabelRiInsp labelRiInsp) {
        this.labelRiInsp = labelRiInsp;
    }

    public List<LabelCheckOutToolNum> getLabelCheckOutToolNumList() {
        return labelCheckOutToolNumList;
    }

    public void setLabelCheckOutToolNumList(List<LabelCheckOutToolNum> labelCheckOutToolNumList) {
        this.labelCheckOutToolNumList = labelCheckOutToolNumList;
    }
}
