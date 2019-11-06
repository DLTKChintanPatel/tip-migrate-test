// LINT_TAG B186CBB9635556587AC2FBFD3FD9B89F56652E6E35FA8657245BDC3349DECF82
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;
/**
 *
 * @author Ryali
 */
public class DMCategoryRequestDTO extends BaseRequestDTO {
    
    private long dmCategoryPk;
    private String dmCategory;
    private String businessUnit;
    private String dmCategoryDesc;
    private String forceLoginidUse;
    private String appliesToDmViewer;
    private String dmType;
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

    public String getDmType() {
        return dmType;
    }

    public void setDmType(String dmType) {
        this.dmType = dmType;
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
}
