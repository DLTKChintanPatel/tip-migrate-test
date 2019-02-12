// LINT_TAG 5129C91153D01E4E82BA4A733344E9D784728739E739FA9676082F6F5F322BA0
package com.tiptech.tipqadatamodel.dto;

public class RiPriorityListRequestDTO  extends BaseRequestDTO {

    private String partNumber;
    private String poNumber;
    private Long lineNumber;
    private String inspPriority;
    private String project;
    private Long riPrioritySn;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getInspPriority() {
        return inspPriority;
    }

    public void setInspPriority(String inspPriority) {
        this.inspPriority = inspPriority;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public Long getRiPrioritySn() {
        return riPrioritySn;
    }

    public void setRiPrioritySn(Long riPrioritySn) {
        this.riPrioritySn = riPrioritySn;
    }

    @Override
    public String toString() {
        return "RiPriorityListRequestDTO{" + "partNumber=" + partNumber + ", poNumber=" + poNumber + ", lineNumber=" + lineNumber + ", inspPriority=" + inspPriority + ", project=" + project + ", riPrioritySn=" + riPrioritySn + '}';
    }
    
}


