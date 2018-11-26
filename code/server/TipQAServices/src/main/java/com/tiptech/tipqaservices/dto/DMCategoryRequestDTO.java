// LINT_TAG FE811F67097AFA32014BF7DA03582CAD747446DB49E0284CA608250478C439C2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;
/**
 *
 * @author Ryali
 */
public class DMCategoryRequestDTO extends RequestDTO {
    
    private long dmCategoryPk;
    private String dmCategory;
    private String businessUnit;
    private String dmCategoryDesc;
    private String forceLoginidUse;
    private String appliesToDmViewer;
    private String RStatus;

    public long getDmCategoryPk() {
        return dmCategoryPk;
    }

    public void setDmCategoryPk(long dmCategoryPk) {
        this.dmCategoryPk = dmCategoryPk;
    }
    
    public String getDmCategory() {
        return dmCategory;
    }

    public void setDmCategory(String dmCategory) {
        this.dmCategory = dmCategory;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDmCategoryDesc() {
        return dmCategoryDesc;
    }

    public void setDmCategoryDesc(String dmCategoryDesc) {
        this.dmCategoryDesc = dmCategoryDesc;
    }

    public String getForceLoginidUse() {
        return forceLoginidUse;
    }

    public void setForceLoginidUse(String forceLoginidUse) {
        this.forceLoginidUse = forceLoginidUse;
    }

    public String getAppliesToDmViewer() {
        return appliesToDmViewer;
    }

    public void setAppliesToDmViewer(String appliesToDmViewer) {
        this.appliesToDmViewer = appliesToDmViewer;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        return message;
    }
    
    
    
}
