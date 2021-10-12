// LINT_TAG C3AE2328E1144FC3298A39C6CE0B0CB80AAD13D96480AAAC4877D4AD4CDBF00D
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class CmReportRequestDTO extends  BaseRequestDTO {
    private long cmsn;
    private List<Long> cmsnList;
    private String reportType;
    private String reportOption;
    private boolean printRelatedAttachments;
    private boolean headerImage;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public List<Long> getCmsnList() {
        return cmsnList;
    }

    public void setCmsnList(List<Long> cmsnList) {
        this.cmsnList = cmsnList;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public String getReportOption() {
        return reportOption;
    }

    public void setReportOption(String reportOption) {
        this.reportOption = reportOption;
    }

    public boolean isPrintRelatedAttachments() {
        return printRelatedAttachments;
    }

    public void setPrintRelatedAttachments(boolean printRelatedAttachments) {
        this.printRelatedAttachments = printRelatedAttachments;
    }

    public boolean isHeaderImage() {
        return headerImage;
    }

    public void setHeaderImage(boolean headerImage) {
        this.headerImage = headerImage;
    }
}
