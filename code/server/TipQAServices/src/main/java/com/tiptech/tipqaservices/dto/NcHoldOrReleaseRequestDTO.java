// LINT_TAG C6EA60EA8EF194A762B641788DF03569D7F07322F9229A626AF9135B56F15B4B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcHoldRel;

/**
 *
 * @author Anand
 */
public class NcHoldOrReleaseRequestDTO extends NcBaseDTO{
    private NcHoldRel ncHoldRel;

    public NcHoldRel getNcHoldRel() {
        return ncHoldRel;
    }

    public void setNcHoldRel(NcHoldRel ncHoldRel) {
        this.ncHoldRel = ncHoldRel;
    }

    @Override
    public String toString() {
        return "NcHoldOrReleaseRequestDTO{" + "ncHoldRel=" + ncHoldRel + '}';
    }
    
}
