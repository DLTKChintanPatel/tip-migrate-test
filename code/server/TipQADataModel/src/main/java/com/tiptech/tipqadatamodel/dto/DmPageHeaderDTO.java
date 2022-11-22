// LINT_TAG 39C12AF0328C174492B9167AE270B6F2FB19B63BA85EF0A27DD9EA7EF6B4A313

package com.tiptech.tipqadatamodel.dto;

import java.util.List;
import java.util.Date;

public class DmPageHeaderDTO {
    private String headerText;
    private String titleText;
    private Long dmsn;
    private String businessUnit;
    private String title;
    private String author;
    private String owner;
    private String typeCode;
    private String dmCategoryCode;
    private String departmentNumber;
    private String checkedOutBy;
    private Date dateCheckedIn;
    private Date dateCheckedOut;
    private String checkedInBy;
    private String documentRevision;
    private Date dateLastReleased;
    private String project;
    private String dmRevision;
    private String footerText;
    private String blankLinesHeader;
    private String blankLinesBody;
    private String blankLinesFooter;
    private List<DmApprovalForReportHeaderDTO> approvalList;

    public String getHeaderText() {
        return headerText;
    }

    public void setHeaderText(String headerText) {
        this.headerText = headerText;
    }

    public String getTitleText() {
        return titleText;
    }

    public void setTitleText(String titleText) {
        this.titleText = titleText;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public String getDmCategoryCode() {
        return dmCategoryCode;
    }

    public void setDmCategoryCode(String dmCategoryCode) {
        this.dmCategoryCode = dmCategoryCode;
    }

    public String getDepartmentNumber() {
        return departmentNumber;
    }

    public void setDepartmentNumber(String departmentNumber) {
        this.departmentNumber = departmentNumber;
    }

    public String getCheckedOutBy() {
        return checkedOutBy;
    }

    public void setCheckedOutBy(String checkedOutBy) {
        this.checkedOutBy = checkedOutBy;
    }

    public Date getDateCheckedIn() {
        return dateCheckedIn;
    }

    public void setDateCheckedIn(Date dateCheckedIn) {
        this.dateCheckedIn = dateCheckedIn;
    }

    public Date getDateCheckedOut() {
        return dateCheckedOut;
    }

    public void setDateCheckedOut(Date dateCheckedOut) {
        this.dateCheckedOut = dateCheckedOut;
    }

    public String getCheckedInBy() {
        return checkedInBy;
    }

    public void setCheckedInBy(String checkedInBy) {
        this.checkedInBy = checkedInBy;
    }

    public Date getDateLastReleased() {
        return dateLastReleased;
    }

    public void setDateLastReleased(Date dateLastReleased) {
        this.dateLastReleased = dateLastReleased;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getDmRevision() {
        return dmRevision;
    }

    public void setDmRevision(String dmRevision) {
        this.dmRevision = dmRevision;
    }

    public String getFooterText() {
        return footerText;
    }

    public void setFooterText(String footerText) {
        this.footerText = footerText;
    }

    public List<DmApprovalForReportHeaderDTO> getApprovalList() {
        return approvalList;
    }

    public void setApprovalList(List<DmApprovalForReportHeaderDTO> approvalList) {
        this.approvalList = approvalList;
    }  

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public String getDocumentRevision() {
        return documentRevision;
    }

    public void setDocumentRevision(String documentRevision) {
        this.documentRevision = documentRevision;
    }

    public String getBlankLinesHeader() {
        return blankLinesHeader;
    }

    public void setBlankLinesHeader(String blankLinesHeader) {
        this.blankLinesHeader = blankLinesHeader;
    }

    public String getBlankLinesBody() {
        return blankLinesBody;
    }

    public void setBlankLinesBody(String blankLinesBody) {
        this.blankLinesBody = blankLinesBody;
    }

    public String getBlankLinesFooter() {
        return blankLinesFooter;
    }

    public void setBlankLinesFooter(String blankLinesFooter) {
        this.blankLinesFooter = blankLinesFooter;
    }
    
}
