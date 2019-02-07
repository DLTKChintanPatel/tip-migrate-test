// LINT_TAG B85EA357BDC0098DBDF893649299EB8C7B8DB4B6BF903E0488BB1468D8EFFEE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToCauseCodeListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
