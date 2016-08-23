/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author lgh
 */
public class PortalSummaryResponseDTO extends BaseDTO {
    private PortalNcSummaryDTO ncSummary;
    private PortalCaSummaryDTO caSummary;
    private PortalVendorSummaryDTO vendorSummary;
    private List<PortalChartSummaryDTO> deliverySummary;
    private List<PortalChartSummaryDTO> qualitySummary;

    public PortalNcSummaryDTO getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(PortalNcSummaryDTO ncSummary) {
        this.ncSummary = ncSummary;
    }

    public PortalCaSummaryDTO getCaSummary() {
        return caSummary;
    }

    public void setCaSummary(PortalCaSummaryDTO caSummary) {
        this.caSummary = caSummary;
    }

    public PortalVendorSummaryDTO getVendorSummary() {
        return vendorSummary;
    }

    public void setVendorSummary(PortalVendorSummaryDTO vendorSummary) {
        this.vendorSummary = vendorSummary;
    }

    public List<PortalChartSummaryDTO> getDeliverySummary() {
        return deliverySummary;
    }

    public void setDeliverySummary(List<PortalChartSummaryDTO> deliverySummary) {
        this.deliverySummary = deliverySummary;
    }

    public List<PortalChartSummaryDTO> getQualitySummary() {
        return qualitySummary;
    }

    public void setQualitySummary(List<PortalChartSummaryDTO> qualitySummary) {
        this.qualitySummary = qualitySummary;
    }
}
