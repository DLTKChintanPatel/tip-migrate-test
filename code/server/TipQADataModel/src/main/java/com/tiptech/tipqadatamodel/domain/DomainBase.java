// LINT_TAG A80B835194C41F9CE6B908048F4E3EBE929E60FFA0301B3C9FFC256F11942DD4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

/**
 *
 * @author tab
 */
public class DomainBase implements Serializable {
    private boolean partIsProprietary;
    private String partHasCountryCode;

    public boolean isPartIsProprietary() {
        return partIsProprietary;
    }

    public void setPartIsProprietary(boolean partIsProprietary) {
        this.partIsProprietary = partIsProprietary;
    }

    public String getPartHasCountryCode() {
        return partHasCountryCode;
    }

    public void setPartHasCountryCode(String partHasCountryCode) {
        this.partHasCountryCode = partHasCountryCode;
    }
}
