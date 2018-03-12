/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GAppClass;
import com.tiptech.tipqadatamodel.domain.SrPCodeStatus;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class CodeUpdateResponseDTO extends BaseDTO{
    private boolean isSuccess;
    private SrPCodeStatus srpCodeStatus;
    private SrQICCodes srQICCodes;
    private SrVendorType srVendorType;
    private SrValidStatus srValidStatus;
    private GAppClass gAppClass;
    
    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

    public SrPCodeStatus getSrpCodeStatus() {
        return srpCodeStatus;
    }

    public void setSrpCodeStatus(SrPCodeStatus srpCodeStatus) {
        this.srpCodeStatus = srpCodeStatus;
    }

    public SrQICCodes getSrQICCodes() {
        return srQICCodes;
    }

    public void setSrQICCodes(SrQICCodes srQICCodes) {
        this.srQICCodes = srQICCodes;
    }

    public SrVendorType getSrVendorType() {
        return srVendorType;
    }

    public void setSrVendorType(SrVendorType srVendorType) {
        this.srVendorType = srVendorType;
    }

    public SrValidStatus getSrValidStatus() {
        return srValidStatus;
    }

    public void setSrValidStatus(SrValidStatus srValidStatus) {
        this.srValidStatus = srValidStatus;
    }

    public GAppClass getgAppClass() {
        return gAppClass;
    }

    public void setgAppClass(GAppClass gAppClass) {
        this.gAppClass = gAppClass;
    }
         
}
