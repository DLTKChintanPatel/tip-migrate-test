// LINT_TAG EA36EC8CC7323DA6DF81801EFB67D9698A0E73D9BBB1A62B9D2868E7E8556829
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TcmExcludedLocationCodeResponseDTO extends BaseDTO {
    private List<String> locateCodeList;

    public List<String> getLocateCodeList() {
        return locateCodeList;
    }

    public void setLocateCodeList(List<String> locateCodeList) {
        this.locateCodeList = locateCodeList;
    }
}
