// LINT_TAG 52DA61994B68B04B67E09D68B6105BFD5F4D36FE68DF3599CF3804EAE5DCF53B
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
