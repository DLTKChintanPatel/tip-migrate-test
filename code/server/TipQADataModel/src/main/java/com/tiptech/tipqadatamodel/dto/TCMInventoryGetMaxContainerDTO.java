// LINT_TAG B41430D9D861D25937BA0926803B16762234C965BC2A933856BBC13FAF8290BF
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
