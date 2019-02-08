// LINT_TAG D5321D3D5BF6CC8F730096DBCA2B2833DC54604033209004EA7E5BA6317BE491
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SrPnCertParamsResponseDTO extends BaseDTO{
    
    private String useInSkipLot;
    private String skipLotUseSupplier;
    private Long skipFrequency;
    private Long qualLotsReq;
    private Long overrideDays;

    public String getUseInSkipLot() {
        return useInSkipLot;
    }

    public void setUseInSkipLot(String useInSkipLot) {
        this.useInSkipLot = useInSkipLot;
    }

    public String getSkipLotUseSupplier() {
        return skipLotUseSupplier;
    }

    public void setSkipLotUseSupplier(String skipLotUseSupplier) {
        this.skipLotUseSupplier = skipLotUseSupplier;
    }

    public Long getSkipFrequency() {
        return skipFrequency;
    }

    public void setSkipFrequency(Long skipFrequency) {
        this.skipFrequency = skipFrequency;
    }

    public Long getQualLotsReq() {
        return qualLotsReq;
    }

    public void setQualLotsReq(Long qualLotsReq) {
        this.qualLotsReq = qualLotsReq;
    }

    public Long getOverrideDays() {
        return overrideDays;
    }

    public void setOverrideDays(Long overrideDays) {
        this.overrideDays = overrideDays;
    }

    @Override
    public String toString() {
        return "SrPnCertParamsResponseDTO{" + "useInSkipLot=" + useInSkipLot + ", skipLotUseSupplier=" + skipLotUseSupplier + ", skipFrequency=" + skipFrequency + ", qualLotsReq=" + qualLotsReq + ", overrideDays=" + overrideDays + '}';
    }

}
