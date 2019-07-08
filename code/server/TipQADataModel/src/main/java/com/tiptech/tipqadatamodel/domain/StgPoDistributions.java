// LINT_TAG FC323BC0C75F1CECBE679360D09E1C4D15E781FF523BD27921310E5FE37FCEC7

package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class StgPoDistributions extends StgBase{
    private long poDistributionsId;
    private String receiverNum;
    private long poDistributionId;
    private String project;
    private Long projectId;
    private Long taskId;
    private String poNumber;
    private Long poLine;
    private long quantityOrdered;
    private Date hostLastImportDate;
    private String hostOrganization;


    public long getPoDistributionsId() {
        return poDistributionsId;
    }

    public void setPoDistributionsId(long poDistributionsId) {
        this.poDistributionsId = poDistributionsId;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public long getPoDistributionId() {
        return poDistributionId;
    }

    public void setPoDistributionId(long poDistributionId) {
        this.poDistributionId = poDistributionId;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }

    public long getQuantityOrdered() {
        return quantityOrdered;
    }

    public void setQuantityOrdered(long quantityOrdered) {
        this.quantityOrdered = quantityOrdered;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

}
