// LINT_TAG C530538ABB122A05A42E11C6D6217FB262E97E6EB208D107A6726A57C4214143
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqDeleteRequestDTO extends BaseRequestDTO {
    private long apqsn;

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }
}
