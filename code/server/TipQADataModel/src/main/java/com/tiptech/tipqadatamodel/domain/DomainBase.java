// LINT_TAG BBF003394503B646AAEFB734E4C8D380C1D9D57789FEBF05A1FA6A33466475F5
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
    private boolean partHasCountryCodeRestrictions;
    private boolean partIsProprietary;
    private String partHasCountryCode;

    public boolean isPartHasCountryCodeRestrictions() {
        return partHasCountryCodeRestrictions;
    }

    public void setPartHasCountryCodeRestrictions(boolean partHasCountryCodeRestrictions) {
        this.partHasCountryCodeRestrictions = partHasCountryCodeRestrictions;
    }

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
