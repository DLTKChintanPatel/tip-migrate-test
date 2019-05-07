// LINT_TAG DE936390BE2348E2D074E8CF44B416EBE5BB01103A71DBB21A740561AC032E22
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rafiul
 */
public class TCMInventoryGetMaxContainerDTO extends BaseDTO {
    private long maxContainerValue;

    public TCMInventoryGetMaxContainerDTO() {
    }

    public TCMInventoryGetMaxContainerDTO(long maxContainerValue) {
        this.maxContainerValue = maxContainerValue;
    }

    public long getMaxContainerValue() {
        return maxContainerValue;
    }

    public void setMaxContainerValue(long maxContainerValue) {
        this.maxContainerValue = maxContainerValue;
    }
}
