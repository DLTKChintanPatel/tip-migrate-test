// LINT_TAG AA96DE3CA4336522D0F08ABAD4BA7FE65CDDEF063E983166B766DA798704CB5A

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskSubscriptionListRequestDTO extends BaseRequestDTO{
    private Long rsksn;

    public Long getRsksn() {
        return rsksn;
    }

    public void setRsksn(Long rsksn) {
        this.rsksn = rsksn;
    }
}
