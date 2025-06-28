// LINT_TAG C0F7EA7F7E771F8612ED3FE980D6FEF80DBABD15A717F732E626708A1C4E1514
package com.tiptech.tipqadatamodel.dto;

public class RiPriorityListRequestDTO  extends BaseRequestDTO {

    private String partNumber;
    private String poNumber;
    private Long lineNumber;
    private String inspPriority;
    private String project;
    private Long riPrioritySn;
    private boolean onlyWithPartNumber;
    private boolean onlyWithPoLineNumber;
    private boolean onlyWithProject;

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

    public boolean isOnlyWithPartNumber() {
        return onlyWithPartNumber;
    }

    public void setOnlyWithPartNumber(boolean onlyWithPartNumber) {
        this.onlyWithPartNumber = onlyWithPartNumber;
    }

    public boolean isOnlyWithPoLineNumber() {
        return onlyWithPoLineNumber;
    }

    public void setOnlyWithPoLineNumber(boolean onlyWithPoLineNumber) {
        this.onlyWithPoLineNumber = onlyWithPoLineNumber;
    }

    public boolean isOnlyWithProject() {
        return onlyWithProject;
    }

    public void setOnlyWithProject(boolean onlyWithProject) {
        this.onlyWithProject = onlyWithProject;
    }

    @Override
    public String toString() {
        return "RiPriorityListRequestDTO{" + "partNumber=" + partNumber + ", poNumber=" + poNumber + ", lineNumber=" + lineNumber + ", inspPriority=" + inspPriority + ", project=" + project + ", riPrioritySn=" + riPrioritySn + '}';
    }
    
}


