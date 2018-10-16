// LINT_TAG EDB6192863B66C40449697FF88360034AFE2C1A9DA98A4621DDB47F808279188
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author aef
 */
public class NcTypeObjectResponseDTO extends BaseDTO{
    NcType ncType;
    NcTypeHist ncTypeHist;

    public NcType getNcType() {
        return ncType;
    }

    public void setNcType(NcType ncType) {
        this.ncType = ncType;
    }

    public NcTypeHist getNcTypeHist() {
        return ncTypeHist;
    }

    public void setNcTypeHist(NcTypeHist ncTypeHist) {
        this.ncTypeHist = ncTypeHist;
    }
    
    
    
}
