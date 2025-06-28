// LINT_TAG A21FEFAED5F30F97D1C50CE0A60227F859BA8D411341073E219B513CF2BD60E2
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqType;

import java.util.List;

public class ApqTypeListResponseDTO extends BaseDTO{
    private List<ApqType> apqTypeList;

    public List<ApqType> getApqTypeList() {
        return apqTypeList;
    }

    public void setApqTypeList(List<ApqType> apqTypeList) {
        this.apqTypeList = apqTypeList;
    }
}
