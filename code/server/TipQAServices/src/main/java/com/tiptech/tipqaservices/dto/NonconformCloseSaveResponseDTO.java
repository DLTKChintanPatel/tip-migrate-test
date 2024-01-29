//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class NonconformCloseSaveResponseDTO extends BaseDTO{
     
    private long closeMtsn;
    private long revision;

    public long getCloseMtsn() {
        return closeMtsn;
    }

    public void setCloseMtsn(long closeMtsn) {
        this.closeMtsn = closeMtsn;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }
     
}
