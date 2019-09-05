// LINT_TAG B66357FFE102A8D8B0D9A09C616CB48CF23B5BAD786AE7D3D96A281C56B13571
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class SaveOrUpdateBusinessUnitRequestDTO extends BaseDTO{
    private GBusinessUnit businessUnitObj;
    private BusinessUnitDTO businessUnitResponseObj;
    private boolean isCreating;
    private boolean isUpdating;
    private boolean isDeleting;
    private String strReportHeaderImage;
    private String gtType;
    private String gtTypeBusUnit;
    
    public GBusinessUnit getBusinessUnitObj() {
        return businessUnitObj;
    }

    public void setBusinessUnitObj(GBusinessUnit businessUnitObj) {
        this.businessUnitObj = businessUnitObj;
    }

    public boolean isIsCreating() {
        return isCreating;
    }

    public void setIsCreating(boolean isCreating) {
        this.isCreating = isCreating;
    }

    public boolean isIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(boolean isUpdating) {
        this.isUpdating = isUpdating;
    }

    public BusinessUnitDTO getBusinessUnitResponseObj() {
        return businessUnitResponseObj;
    }

    public void setBusinessUnitResponseObj(BusinessUnitDTO businessUnitResponseObj) {
        this.businessUnitResponseObj = businessUnitResponseObj;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public String getStrReportHeaderImage() {
        return strReportHeaderImage;
    }

    public void setStrReportHeaderImage(String strReportHeaderImage) {
        this.strReportHeaderImage = strReportHeaderImage;
    }

    public String getGtType() {
        return gtType;
    }

    public void setGtType(String gtType) {
        this.gtType = gtType;
    }

    public String getGtTypeBusUnit() {
        return gtTypeBusUnit;
    }

    public void setGtTypeBusUnit(String gtTypeBusUnit) {
        this.gtTypeBusUnit = gtTypeBusUnit;
    }    
}
