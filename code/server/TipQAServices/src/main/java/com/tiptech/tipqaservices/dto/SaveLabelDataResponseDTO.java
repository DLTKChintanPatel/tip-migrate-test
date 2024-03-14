// LINT_TAG 6FEC12133E891E9BEAB34B42089A5B997553661DF5257563F459526CBBD74467
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.LabelCheckOutToolNum;
import com.tiptech.tipqadatamodel.domain.LabelGtCal;
import com.tiptech.tipqadatamodel.domain.LabelIpInsp;
import com.tiptech.tipqadatamodel.domain.LabelNcDfct;
import com.tiptech.tipqadatamodel.domain.LabelRiInsp;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class SaveLabelDataResponseDTO extends BaseDTO {
    private String businessUnit;
    private LabelIpInsp labelIpInsp;
    private LabelRiInsp labelRiInsp;
    private List<LabelCheckOutToolNum> labelCheckOutToolNumList;
    private LabelGtCal labelGtCal;
    private LabelNcDfct labelNcDfct;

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

    public LabelGtCal getLabelGtCal() {
        return labelGtCal;
    }

    public void setLabelGtCal(LabelGtCal labelGtCal) {
        this.labelGtCal = labelGtCal;
    }

    public LabelNcDfct getLabelNcDfct() {
        return labelNcDfct;
    }

    public void setLabelNcDfct(LabelNcDfct labelNcDfct) {
        this.labelNcDfct = labelNcDfct;
    }
}
