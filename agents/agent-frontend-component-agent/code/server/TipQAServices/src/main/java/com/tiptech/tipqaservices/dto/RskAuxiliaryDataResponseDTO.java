// LINT_TAG AD543B6FDA9E459FCEF2F840B182FB981DE242DA7181F69D2D37ECC5146E1075
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.RskPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RskAuxiliaryDataResponseDTO extends BaseDTO {
    private RskPwadmin rskPwadmin;
    private List<GCategory> categoryList;

    public RskPwadmin getRskPwadmin() {
        return rskPwadmin;
    }

    public void setRskPwadmin(RskPwadmin rskPwadmin) {
        this.rskPwadmin = rskPwadmin;
    }

    public List<GCategory> getCategoryList() {
        return categoryList;
    }

    public void setCategoryList(List<GCategory> categoryList) {
        this.categoryList = categoryList;
    }
}
