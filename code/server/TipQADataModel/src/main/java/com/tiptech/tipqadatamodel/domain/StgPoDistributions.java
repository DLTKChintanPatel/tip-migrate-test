// LINT_TAG 52122DA9FF3BF5BB728B6F45BB7C9381C21B0B275BC23856DDC14AC6AEC42045

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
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
    private BigDecimal quantityOrdered;
    private Date hostLastImportDate;
    private String hostOrganization;
    private Date hostLastModifiedDate;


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

    public BigDecimal getQuantityOrdered() {
        return quantityOrdered;
    }

    public void setQuantityOrdered(BigDecimal quantityOrdered) {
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

    public Date getHostLastModifiedDate() {
        return hostLastModifiedDate;
    }

    public void setHostLastModifiedDate(Date hostLastModifiedDate) {
        this.hostLastModifiedDate = hostLastModifiedDate;
    }

    @Override
    public String toString() {
        return "StgPoDistributions{" +
                "poDistributionsId=" + poDistributionsId +
                ", receiverNum='" + receiverNum + '\'' +
                ", poDistributionId=" + poDistributionId +
                ", project='" + project + '\'' +
                ", projectId=" + projectId +
                ", taskId=" + taskId +
                ", poNumber='" + poNumber + '\'' +
                ", poLine=" + poLine +
                ", quantityOrdered=" + quantityOrdered +
                ", hostLastImportDate=" + hostLastImportDate +
                ", hostOrganization='" + hostOrganization + '\'' +
                ", hostLastModifiedDate=" + hostLastModifiedDate +
                '}';
    }
}
