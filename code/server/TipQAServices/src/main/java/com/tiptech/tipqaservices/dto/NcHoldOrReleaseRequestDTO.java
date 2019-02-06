// LINT_TAG 997234CBC6903E5DA50CA88662844AB703F395BB7146FF2CC5A58095F7316CCD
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
