// LINT_TAG 450F01E0A8684298C2AC85F6A4038C1FA78727068F06CA6ADD96261F7D82D946

package com.tiptech.tipqadatamodel.dto;

public class DmReportHeaderPrintRequestDTO extends BaseRequestDTO{
    private long dmsn;
    private String pageHeader;
    private boolean unAuthorizedDmViewer;

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getPageHeader() {
        return pageHeader;
    }

    public void setPageHeader(String pageHeader) {
        this.pageHeader = pageHeader;
    }

    public boolean isUnAuthorizedDmViewer() {
        return unAuthorizedDmViewer;
    }

    public void setUnAuthorizedDmViewer(boolean unAuthorizedDmViewer) {
        this.unAuthorizedDmViewer = unAuthorizedDmViewer;
    }
}
