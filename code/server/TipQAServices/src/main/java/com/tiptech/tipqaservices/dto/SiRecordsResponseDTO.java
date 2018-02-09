/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineShipment;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SiRecordsResponseDTO extends BaseDTO {
    private RiPoLineItem siRecord;
    private GItemMaster siPartRecord;
    private GVendorSites vendorDetails;
    private List<RiPoLineShipment> shipmentList;
    private int createdQty;

    public GVendorSites getVendorDetails() {
        return vendorDetails;
    }

    public void setVendorDetails(GVendorSites vendorDetails) {
        this.vendorDetails = vendorDetails;
    }

    public GItemMaster getSiPartRecord() {
        return siPartRecord;
    }

    public void setSiPartRecord(GItemMaster siPartRecord) {
        this.siPartRecord = siPartRecord;
    }

    public RiPoLineItem getSiRecord() {
        return siRecord;
    }

    public void setSiRecord(RiPoLineItem siRecord) {
        this.siRecord = siRecord;
    }

    public List<RiPoLineShipment> getShipmentList() {
        return shipmentList;
    }

    public void setShipmentList(List<RiPoLineShipment> shipmentList) {
        this.shipmentList = shipmentList;
    }

    public int getCreatedQty() {
        return createdQty;
    }

    public void setCreatedQty(int createdQty) {
        this.createdQty = createdQty;
    }
}
