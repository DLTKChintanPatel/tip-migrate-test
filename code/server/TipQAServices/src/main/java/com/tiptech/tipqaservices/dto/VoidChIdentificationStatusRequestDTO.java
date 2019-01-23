// LINT_TAG 810050DFEB8DEDA624258A81D17B44DB828E3C93553D12F5F1AFE4763033514F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class VoidChIdentificationStatusRequestDTO extends BaseRequestDTO{

    private long chsn;

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }
    
}
