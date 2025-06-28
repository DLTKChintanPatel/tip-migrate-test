// LINT_TAG 155C5594FBEDD0C46E8BEC264FE238DAE0AF66B585379ABD0E60E3D9F218604A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author CSD5596
 */
public class DmProcessReportRequestDTO extends BaseDTO {

    private long dmProcessReportPk;
    private String rptHeader;
    private long rptOrder;
    private Long dfltLinesHeader;
    private Long dfltLinesBody;
    private Long dfltLinesFooter;
    private String showReportTitle;
    private String reportTitle;
    private String showAuthor;
    private String showOwner;
    private String showTitle;
    private String showProject;
    private String showType;
    private String showCategory;
    private String showDepartment;
    private String showRevision;
    private String showDateReleased;
    private String addPageHeader;
    private String addPageFooter;
    private String showApprovals;
    private String businessUnit;
    private String reportApprovalType;
    private Long pageHeaderMtsn;
    private Long pageFooterMtsn;
    private String showChkoutinDetails;
    private String showDmRevision;
    private boolean pageHeaderTextUpdated;
    private boolean pageFooterTextUpdated;
    private String pageHeaderText;
    private String pageFooterText;
    
    /**
     * @return the pageHeaderText
     */
    public String getPageHeaderText() {
        return pageHeaderText;
    }

    /**
     * @param pageHeaderText the pageHeaderText to set
     */
    public void setPageHeaderText(String pageHeaderText) {
        this.pageHeaderText = pageHeaderText;
    }

    /**
     * @return the pageFooterText
     */
    public String getPageFooterText() {
        return pageFooterText;
    }

    /**
     * @param pageFooterText the pageFooterText to set
     */
    public void setPageFooterText(String pageFooterText) {
        this.pageFooterText = pageFooterText;
    }

    /**
     * @return the pageHeaderTextUpdated
     */
    public boolean isPageHeaderTextUpdated() {
        return pageHeaderTextUpdated;
    }

    /**
     * @param pageHeaderTextUpdated the pageHeaderTextUpdated to set
     */
    public void setPageHeaderTextUpdated(boolean pageHeaderTextUpdated) {
        this.pageHeaderTextUpdated = pageHeaderTextUpdated;
    }

    /**
     * @return the pageFooterTextUpdated
     */
    public boolean isPageFooterTextUpdated() {
        return pageFooterTextUpdated;
    }

    /**
     * @param pageFooterTextUpdated the pageFooterTextUpdated to set
     */
    public void setPageFooterTextUpdated(boolean pageFooterTextUpdated) {
        this.pageFooterTextUpdated = pageFooterTextUpdated;
    }

    /**
     * @return the rptHeader
     */
    public String getRptHeader() {
        return rptHeader;
    }

    /**
     * @param rptHeader the rptHeader to set
     */
    public void setRptHeader(String rptHeader) {
        this.rptHeader = rptHeader;
    }

    /**
     * @return the rptOrder
     */
    public long getRptOrder() {
        return rptOrder;
    }

    /**
     * @param rptOrder the rptOrder to set
     */
    public void setRptOrder(long rptOrder) {
        this.rptOrder = rptOrder;
    }

    /**
     * @return the dfltLinesHeader
     */
    public Long getDfltLinesHeader() {
        return dfltLinesHeader;
    }

    /**
     * @param dfltLinesHeader the dfltLinesHeader to set
     */
    public void setDfltLinesHeader(Long dfltLinesHeader) {
        this.dfltLinesHeader = dfltLinesHeader;
    }

    /**
     * @return the dfltLinesBody
     */
    public Long getDfltLinesBody() {
        return dfltLinesBody;
    }

    /**
     * @param dfltLinesBody the dfltLinesBody to set
     */
    public void setDfltLinesBody(Long dfltLinesBody) {
        this.dfltLinesBody = dfltLinesBody;
    }

    /**
     * @return the dfltLinesFooter
     */
    public Long getDfltLinesFooter() {
        return dfltLinesFooter;
    }

    /**
     * @param dfltLinesFooter the dfltLinesFooter to set
     */
    public void setDfltLinesFooter(Long dfltLinesFooter) {
        this.dfltLinesFooter = dfltLinesFooter;
    }

    /**
     * @return the showReportTitle
     */
    public String getShowReportTitle() {
        return showReportTitle;
    }

    /**
     * @param showReportTitle the showReportTitle to set
     */
    public void setShowReportTitle(String showReportTitle) {
        this.showReportTitle = showReportTitle;
    }

    /**
     * @return the reportTitle
     */
    public String getReportTitle() {
        return reportTitle;
    }

    /**
     * @param reportTitle the reportTitle to set
     */
    public void setReportTitle(String reportTitle) {
        this.reportTitle = reportTitle;
    }

    /**
     * @return the showAuthor
     */
    public String getShowAuthor() {
        return showAuthor;
    }

    /**
     * @param showAuthor the showAuthor to set
     */
    public void setShowAuthor(String showAuthor) {
        this.showAuthor = showAuthor;
    }

    /**
     * @return the showOwner
     */
    public String getShowOwner() {
        return showOwner;
    }

    /**
     * @param showOwner the showOwner to set
     */
    public void setShowOwner(String showOwner) {
        this.showOwner = showOwner;
    }

    /**
     * @return the showTitle
     */
    public String getShowTitle() {
        return showTitle;
    }

    /**
     * @param showTitle the showTitle to set
     */
    public void setShowTitle(String showTitle) {
        this.showTitle = showTitle;
    }

    /**
     * @return the showProject
     */
    public String getShowProject() {
        return showProject;
    }

    /**
     * @param showProject the showProject to set
     */
    public void setShowProject(String showProject) {
        this.showProject = showProject;
    }

    /**
     * @return the showType
     */
    public String getShowType() {
        return showType;
    }

    /**
     * @param showType the showType to set
     */
    public void setShowType(String showType) {
        this.showType = showType;
    }

    /**
     * @return the showCategory
     */
    public String getShowCategory() {
        return showCategory;
    }

    /**
     * @param showCategory the showCategory to set
     */
    public void setShowCategory(String showCategory) {
        this.showCategory = showCategory;
    }

    /**
     * @return the showDepartment
     */
    public String getShowDepartment() {
        return showDepartment;
    }

    /**
     * @param showDepartment the showDepartment to set
     */
    public void setShowDepartment(String showDepartment) {
        this.showDepartment = showDepartment;
    }

    /**
     * @return the showRevision
     */
    public String getShowRevision() {
        return showRevision;
    }

    /**
     * @param showRevision the showRevision to set
     */
    public void setShowRevision(String showRevision) {
        this.showRevision = showRevision;
    }

    /**
     * @return the showDateReleased
     */
    public String getShowDateReleased() {
        return showDateReleased;
    }

    /**
     * @param showDateReleased the showDateReleased to set
     */
    public void setShowDateReleased(String showDateReleased) {
        this.showDateReleased = showDateReleased;
    }

    /**
     * @return the addPageHeader
     */
    public String getAddPageHeader() {
        return addPageHeader;
    }

    /**
     * @param addPageHeader the addPageHeader to set
     */
    public void setAddPageHeader(String addPageHeader) {
        this.addPageHeader = addPageHeader;
    }

    /**
     * @return the addPageFooter
     */
    public String getAddPageFooter() {
        return addPageFooter;
    }

    /**
     * @param addPageFooter the addPageFooter to set
     */
    public void setAddPageFooter(String addPageFooter) {
        this.addPageFooter = addPageFooter;
    }

    /**
     * @return the showApprovals
     */
    public String getShowApprovals() {
        return showApprovals;
    }

    /**
     * @param showApprovals the showApprovals to set
     */
    public void setShowApprovals(String showApprovals) {
        this.showApprovals = showApprovals;
    }

    /**
     * @return the businessUnit
     */
    public String getBusinessUnit() {
        return businessUnit;
    }

    /**
     * @param businessUnit the businessUnit to set
     */
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    /**
     * @return the reportApprovalType
     */
    public String getReportApprovalType() {
        return reportApprovalType;
    }

    /**
     * @param reportApprovalType the reportApprovalType to set
     */
    public void setReportApprovalType(String reportApprovalType) {
        this.reportApprovalType = reportApprovalType;
    }

    /**
     * @return the pageHeaderMtsn
     */
    public Long getPageHeaderMtsn() {
        return pageHeaderMtsn;
    }

    /**
     * @param pageHeaderMtsn the pageHeaderMtsn to set
     */
    public void setPageHeaderMtsn(Long pageHeaderMtsn) {
        this.pageHeaderMtsn = pageHeaderMtsn;
    }

    /**
     * @return the pageFooterMtsn
     */
    public Long getPageFooterMtsn() {
        return pageFooterMtsn;
    }

    /**
     * @param pageFooterMtsn the pageFooterMtsn to set
     */
    public void setPageFooterMtsn(Long pageFooterMtsn) {
        this.pageFooterMtsn = pageFooterMtsn;
    }

    /**
     * @return the showChkoutinDetails
     */
    public String getShowChkoutinDetails() {
        return showChkoutinDetails;
    }

    /**
     * @param showChkoutinDetails the showChkoutinDetails to set
     */
    public void setShowChkoutinDetails(String showChkoutinDetails) {
        this.showChkoutinDetails = showChkoutinDetails;
    }

    /**
     * @return the showDmRevision
     */
    public String getShowDmRevision() {
        return showDmRevision;
    }

    /**
     * @param showDmRevision the showDmRevision to set
     */
    public void setShowDmRevision(String showDmRevision) {
        this.showDmRevision = showDmRevision;
    }

    public long getDmProcessReportPk() {
        return dmProcessReportPk;
    }

    public void setDmProcessReportPk(long dmProcessReportPk) {
        this.dmProcessReportPk = dmProcessReportPk;
    }

}
