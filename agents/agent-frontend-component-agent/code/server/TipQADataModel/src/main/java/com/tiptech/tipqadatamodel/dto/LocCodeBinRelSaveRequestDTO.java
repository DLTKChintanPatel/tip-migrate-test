// LINT_TAG C19BFB39DD1828633D03B21821C2F630FC78FAC107891FDD33D2C42C16252F5A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLocToBinLocRel;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import java.util.List;

/**
 *
 * @author rs
 */
public class LocCodeBinRelSaveRequestDTO extends BaseRequestDTO{
    
    private GLocationCodes locationCode;
    private List<GLocToBinLocRel> locToBinLocRel;
    private boolean isDeleting;

    public List<GLocToBinLocRel> getLocToBinLocRel() {
        return locToBinLocRel;
    }

    public void setLocToBinLocRel(List<GLocToBinLocRel> locToBinLocRel) {
        this.locToBinLocRel = locToBinLocRel;
    }

    public GLocationCodes getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(GLocationCodes locationCode) {
        this.locationCode = locationCode;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
}
