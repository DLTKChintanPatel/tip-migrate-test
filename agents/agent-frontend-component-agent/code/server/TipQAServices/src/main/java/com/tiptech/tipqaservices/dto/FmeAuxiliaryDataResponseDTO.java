// LINT_TAG FFE850967E9DA2228A1321D5F54CEE627E884D5B670259B6D4E005D79D1AD3ED
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmePwadmin;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeAuxiliaryDataResponseDTO extends BaseDTO {
    private FmePwadmin fmePwadmin;
    private List<GCategory> categoryList;

    public FmePwadmin getFmePwadmin() {
        return fmePwadmin;
    }

    public void setFmePwadmin(FmePwadmin fmePwadmin) {
        this.fmePwadmin = fmePwadmin;
    }

    public List<GCategory> getCategoryList() {
        return categoryList;
    }

    public void setCategoryList(List<GCategory> categoryList) {
        this.categoryList = categoryList;
    }
}
