// LINT_TAG CB98018704E061C634DB1B430C98EB550A83F689826683DF20D3DB1E5B9824D4
package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class LoginIdQueryResponseDTO extends BaseDTO {
    private List<LoginIdDTO> loginIdList;
    private Long totalCount;

    public void setLoginIdList(List<LoginIdDTO> loginIdList) {
        this.loginIdList = loginIdList;
    }

    public List<LoginIdDTO> getLoginIdList() {
        return loginIdList;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }
}
