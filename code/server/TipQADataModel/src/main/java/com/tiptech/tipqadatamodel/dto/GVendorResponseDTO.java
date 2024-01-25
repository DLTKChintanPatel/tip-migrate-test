// LINT_TAG 12E8F6A28765BBB1C5FBF107D3870C317F3E2AC0EA746151E016EE5ABFB0771F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GVendor;

public class GVendorResponseDTO extends BaseDTO{
    private GVendor gvendor;

    public GVendor getGvendor() {
        return gvendor;
    }

    public void setGvendor(GVendor gvendor) {
        this.gvendor = gvendor;
    }
}
