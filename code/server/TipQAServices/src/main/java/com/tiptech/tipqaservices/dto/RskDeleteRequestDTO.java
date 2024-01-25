// LINT_TAG C530538ABB122A05A42E11C6D6217FB262E97E6EB208D107A6726A57C4214143
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskDeleteRequestDTO extends BaseRequestDTO {
    private long rsksn;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }
}
