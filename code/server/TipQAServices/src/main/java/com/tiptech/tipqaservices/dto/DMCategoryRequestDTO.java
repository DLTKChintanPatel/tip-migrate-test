// LINT_TAG 52639A894F876E7AF70D6061EA627C5B0C1298DD8D340FDA1A5A1F5BF78CB3A2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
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
    private String rstatus;
    private boolean isDeleted;
    private List<DmCatToAprovals> dmCatToAprovalsList;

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

    public String getRstatus() {
        return rstatus;
    }

    public void setRstatus(String rstatus) {
        this.rstatus = rstatus;
    }

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
    }

    public List<DmCatToAprovals> getDmCatToAprovalsList() {
        return dmCatToAprovalsList;
    }

    public void setDmCatToAprovalsList(List<DmCatToAprovals> dmCatToAprovalsList) {
        this.dmCatToAprovalsList = dmCatToAprovalsList;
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
