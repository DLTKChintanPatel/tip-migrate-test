/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author avmin
 */
public class SnProcResponseDTO extends BaseDTO{
    private List<Long> snTransCurrSn;
    private List<Long> snTransHistSn;
    private boolean isSuccess;
    
    public SnProcResponseDTO(){
        snTransCurrSn = new ArrayList<>();
        snTransHistSn = new ArrayList<>();
        isSuccess = true;
    }
    public List<Long> getSnTransCurrSn() {
        return snTransCurrSn;
    }

    public void setSnTransCurrSn(List<Long> snTransCurrSn) {
        this.snTransCurrSn = snTransCurrSn;
    }

    public List<Long> getSnTransHistSn() {
        return snTransHistSn;
    }

    public void setSnTransHistSn(List<Long> snTransHistSn) {
        this.snTransHistSn = snTransHistSn;
    }

    public boolean isIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(boolean isSuccess) {
        this.isSuccess = isSuccess;
    }

}
