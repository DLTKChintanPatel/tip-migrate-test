//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SpecInstructionsDTO extends BaseDTO{

    private Long specInstSn;
    private Long specInstRev;

    public Long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(Long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public Long getSpecInstRev() {
        return specInstRev;
    }

    public void setSpecInstRev(Long specInstRev) {
        this.specInstRev = specInstRev;
    }
    
}
