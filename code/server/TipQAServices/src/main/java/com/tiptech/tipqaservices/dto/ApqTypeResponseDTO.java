// LINT_TAG C1FEB67C3EE0FA8C909BD28777EFBAA5BE7DD85A8DD2686F8887670A3F3D151E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class ApqTypeResponseDTO extends BaseDTO {
    private List<ApqType> apqTypeList;
    private List<ApqTypeHist> apqTypeHistList;

    public List<ApqType> getApqTypeList() {
        return apqTypeList;
    }

    public void setApqTypeList(List<ApqType> apqTypeList) {
        this.apqTypeList = apqTypeList;
    }

    public List<ApqTypeHist> getApqTypeHistList() {
        return apqTypeHistList;
    }

    public void setApqTypeHistList(List<ApqTypeHist> apqTypeHistList) {
        this.apqTypeHistList = apqTypeHistList;
    }
}
