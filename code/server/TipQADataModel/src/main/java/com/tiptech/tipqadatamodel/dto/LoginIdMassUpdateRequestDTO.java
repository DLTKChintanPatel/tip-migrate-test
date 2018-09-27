// LINT_TAG 1BB06F8D903FD4E2E83F469F2E9248ECA831A40DADDB61DBABCBB26A6CF8558F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import java.util.List;

public class LoginIdMassUpdateRequestDTO {
    private List<AcIdsBum> selectedLoginids;
    private String jobCode;
    private String workCenter;
    private String supervisor;
    private String locationCode;
    private String departmentNumber;
    private String whenViewingScreen;
    private String whenPrintingReport;

    public LoginIdMassUpdateRequestDTO() {
    }

    public List<AcIdsBum> getSelectedLoginids() {
        return selectedLoginids;
    }

    public void setSelectedLoginids(List<AcIdsBum> selectedLoginids) {
        this.selectedLoginids = selectedLoginids;
    }

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getDepartmentNumber() {
        return departmentNumber;
    }

    public void setDepartmentNumber(String departmentNumber) {
        this.departmentNumber = departmentNumber;
    }

    public String getWhenViewingScreen() {
        return whenViewingScreen;
    }

    public void setWhenViewingScreen(String whenViewingScreen) {
        this.whenViewingScreen = whenViewingScreen;
    }

    public String getWhenPrintingReport() {
        return whenPrintingReport;
    }

    public void setWhenPrintingReport(String whenPrintingReport) {
        this.whenPrintingReport = whenPrintingReport;
    }
    
}
