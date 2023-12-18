package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CH5WhyPopup;

import java.util.List;

public class Common5WhyPopupResponseListDTO extends  BaseDTO{
    List<Common5WhyPopupResponseDTO> whyPopUPList;

    public List<Common5WhyPopupResponseDTO> getWhyPopUPList() {
        return whyPopUPList;
    }

    public void setWhyPopUPList(List<Common5WhyPopupResponseDTO> whyPopUPList) {
        this.whyPopUPList = whyPopUPList;
    }
}
