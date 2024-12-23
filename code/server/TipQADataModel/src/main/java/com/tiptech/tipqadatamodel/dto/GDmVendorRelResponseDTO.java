// LINT_TAG 3A06CF10C33A710DB7E1F0F0E3336A5FC9514E248FCE5C965746959807887BE7
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;
import java.util.List;


public class GDmVendorRelResponseDTO extends BaseDTO {

    private boolean success;
    private Long pkValue;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dateRevised;
    private String revisedBy;
    private List<DmSupplierDTO> suppliers;

    public java.util.List<com.tiptech.tipqadatamodel.domain.DmNotifications> getDmNotifications() {
        return dmNotifications;
    }

    public void setDmNotifications(java.util.List<com.tiptech.tipqadatamodel.domain.DmNotifications> dmNotifications) {
        this.dmNotifications = dmNotifications;
    }

    private GDmVendorRel dmVendorRel;

    private java.util.List<com.tiptech.tipqadatamodel.domain.DmNotifications> dmNotifications;

    public GDmVendorRel getDmVendorRel() {
        return dmVendorRel;
    }

    public void setDmVendorRel(GDmVendorRel dmVendorRel) {
        this.dmVendorRel = dmVendorRel;
    }

    public GDmVendorRelResponseDTO() {
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public Long getPkValue() {
        return pkValue;
    }

    public void setPkValue(Long pkValue) {
        this.pkValue = pkValue;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public List<DmSupplierDTO> getSuppliers() {
        return suppliers;
    }

    public void setSuppliers(List<DmSupplierDTO> suppliers) {
        this.suppliers = suppliers;
    }
}
