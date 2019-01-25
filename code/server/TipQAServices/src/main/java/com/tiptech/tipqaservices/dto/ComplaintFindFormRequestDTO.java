// LINT_TAG D039A3C8392B74BD06C23A0B1091B4B1F10ABC2CE56B9EF7193A33F9CB065928
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.Date;


public class ComplaintFindFormRequestDTO extends BaseRequestDTO{
    private String chnumber;
    private String chSummary;
    private String customerNumber;
    private Date chDateCreatFrom;
    private Date chDateCreatTo;
    private Date dateModifiedFrom;
    private Date dateModifiedTo;
    private String partNumber;
    private String productGroup;
    private String project;
    private String programCode;

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public void setChSummary(String chSummary) {
        this.chSummary = chSummary;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public void setChDateCreatFrom(Date chDateCreatFrom) {
        this.chDateCreatFrom = chDateCreatFrom;
    }

    public void setChDateCreatTo(Date chDateCreatTo) {
        this.chDateCreatTo = chDateCreatTo;
    }

    public void setDateModifiedFrom(Date dateModifiedFrom) {
        this.dateModifiedFrom = dateModifiedFrom;
    }

    public void setDateModifiedTo(Date dateModifiedTo) {
        this.dateModifiedTo = dateModifiedTo;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getChnumber() {
        return chnumber;
    }

    public String getChSummary() {
        return chSummary;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public Date getChDateCreatFrom() {
        return chDateCreatFrom;
    }

    public Date getChDateCreatTo() {
        return chDateCreatTo;
    }

    public Date getDateModifiedFrom() {
        return dateModifiedFrom;
    }

    public Date getDateModifiedTo() {
        return dateModifiedTo;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public String getProject() {
        return project;
    }

    public String getProgramCode() {
        return programCode;
    }
}
