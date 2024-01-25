// LINT_TAG F881BF70FD3DA6AAE2B81D7E43271C1C568EA4678075647B160ABDE2B2F20962
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SupplierPartCertificationDTO;
import java.util.List;


public class SupplierPartCertificationListDTO extends BaseSupplierRequestDTO{
    
    private List<SupplierPartCertificationDTO> partCertifications;
    private String useInSkipLot;
    private String skipLotUseSupplier; 
    private Long skipFrequency;
    private Long qualLotsReq;
    private Long overrideDays;

    public List<SupplierPartCertificationDTO> getPartCertifications() {
        return partCertifications;
    }

    public void setPartCertifications(List<SupplierPartCertificationDTO> partCertifications) {
        this.partCertifications = partCertifications;
    }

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
        return "SupplierPartCertificationListDTO{" + "partCertifications=" + partCertifications + ", useInSkipLot=" + useInSkipLot + ", skipLotUseSupplier=" + skipLotUseSupplier + ", skipFrequency=" + skipFrequency + ", qualLotsReq=" + qualLotsReq + ", overrideDays=" + overrideDays + '}';
    }
   
}
