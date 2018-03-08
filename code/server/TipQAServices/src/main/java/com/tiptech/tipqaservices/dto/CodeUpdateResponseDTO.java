/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrPCodeStatus;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class CodeUpdateResponseDTO extends BaseDTO{
    private boolean isSuccess;
    private SrPCodeStatus srpCodeStatus;
    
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



    
}
