// LINT_TAG 867ADE9D7444B7821234175CF766A75D4148B3D579F0B8C1D22C40DEF93406B5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;

/**
 *
 * @author Paul
 */
public class AmApprovalResponseDTO extends BaseDTO {

    private Long amsn;
    private String businessUnit;
    private String auditApproved;
    private String whoApproved;
    private Date dateApproved;
    private String whoModified;
    private Date dateModified;

    public AmApprovalResponseDTO() {
    }

    public Long getAmsn() {
        return amsn;
    }

    public void setAmsn(Long amsn) {
        this.amsn = amsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAuditApproved() {
        return auditApproved;
    }

    public void setAuditApproved(String auditApproved) {
        this.auditApproved = auditApproved;
    }

    public String getWhoApproved() {
        return whoApproved;
    }

    public void setWhoApproved(String whoApproved) {
        this.whoApproved = whoApproved;
    }

    public Date getDateApproved() {
        return dateApproved;
    }

    public void setDateApproved(Date dateApproved) {
        this.dateApproved = dateApproved;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

}
