// LINT_TAG 1F7CA91AB3631905165B456FD63090F2F73CD768721219DEFD9A25A0B5712817
package com.tiptech.tipqadatamodel.domain;

public class FmeProcessReport extends DomainBase {

    private long fmeProcessReportPk;
    private String fmeRptType;
    private long fmeRptTypeOrder;
    private String showProcessing;
    private String showApprovals;
    private String showClosure;
    private String showActionHist;
    private Long dfltLinesHeader;
    private Long dfltLinesBody;
    private Long dfltLinesFooter;
    private String attention;
    private String showAttention;
    private String reportTitle;
    private String showReportTitle;
    private Long introMtsn;
    private String showIntroMtsn;
    private Long closeMtsn;
    private String showCloseMtsn;
    private String author;
    private String showAuthor;
    private String authTitle;
    private String showAuthTitle;
    private String businessUnit;
    private String showBlankApproval;
    private String showBlankClosure;
    private Long pageHeaderMtsn;
    private Long pageFooterMtsn;
    private String addPageHeader;
    private String addPageFooter;

    // Non-DB Fields
    private String introMtsnText;
    private String closeMtsnText;
    private String pageHeaderMtsnText;
    private String pageFooterMtsnText;

    public FmeProcessReport() {
    }

    public long getFmeProcessReportPk() {
        return fmeProcessReportPk;
    }

    public void setFmeProcessReportPk(long fmeProcessReportPk) {
        this.fmeProcessReportPk = fmeProcessReportPk;
    }

    public String getFmeRptType() {
        return fmeRptType;
    }

    public void setFmeRptType(String fmeRptType) {
        this.fmeRptType = fmeRptType;
    }

    public long getFmeRptTypeOrder() {
        return fmeRptTypeOrder;
    }

    public void setFmeRptTypeOrder(long fmeRptTypeOrder) {
        this.fmeRptTypeOrder = fmeRptTypeOrder;
    }

    public String getShowProcessing() {
        return showProcessing;
    }

    public void setShowProcessing(String showProcessing) {
        this.showProcessing = showProcessing;
    }

    public String getShowApprovals() {
        return showApprovals;
    }

    public void setShowApprovals(String showApprovals) {
        this.showApprovals = showApprovals;
    }

    public String getShowClosure() {
        return showClosure;
    }

    public void setShowClosure(String showClosure) {
        this.showClosure = showClosure;
    }

    public String getShowActionHist() {
        return showActionHist;
    }

    public void setShowActionHist(String showActionHist) {
        this.showActionHist = showActionHist;
    }

    public Long getDfltLinesHeader() {
        return dfltLinesHeader;
    }

    public void setDfltLinesHeader(Long dfltLinesHeader) {
        this.dfltLinesHeader = dfltLinesHeader;
    }

    public Long getDfltLinesBody() {
        return dfltLinesBody;
    }

    public void setDfltLinesBody(Long dfltLinesBody) {
        this.dfltLinesBody = dfltLinesBody;
    }

    public Long getDfltLinesFooter() {
        return dfltLinesFooter;
    }

    public void setDfltLinesFooter(Long dfltLinesFooter) {
        this.dfltLinesFooter = dfltLinesFooter;
    }

    public String getAttention() {
        return attention;
    }

    public void setAttention(String attention) {
        this.attention = attention;
    }

    public String getShowAttention() {
        return showAttention;
    }

    public void setShowAttention(String showAttention) {
        this.showAttention = showAttention;
    }

    public String getReportTitle() {
        return reportTitle;
    }

    public void setReportTitle(String reportTitle) {
        this.reportTitle = reportTitle;
    }

    public String getShowReportTitle() {
        return showReportTitle;
    }

    public void setShowReportTitle(String showReportTitle) {
        this.showReportTitle = showReportTitle;
    }

    public Long getIntroMtsn() {
        return introMtsn;
    }

    public void setIntroMtsn(Long introMtsn) {
        this.introMtsn = introMtsn;
    }

    public String getShowIntroMtsn() {
        return showIntroMtsn;
    }

    public void setShowIntroMtsn(String showIntroMtsn) {
        this.showIntroMtsn = showIntroMtsn;
    }

    public Long getCloseMtsn() {
        return closeMtsn;
    }

    public void setCloseMtsn(Long closeMtsn) {
        this.closeMtsn = closeMtsn;
    }

    public String getShowCloseMtsn() {
        return showCloseMtsn;
    }

    public void setShowCloseMtsn(String showCloseMtsn) {
        this.showCloseMtsn = showCloseMtsn;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getShowAuthor() {
        return showAuthor;
    }

    public void setShowAuthor(String showAuthor) {
        this.showAuthor = showAuthor;
    }

    public String getAuthTitle() {
        return authTitle;
    }

    public void setAuthTitle(String authTitle) {
        this.authTitle = authTitle;
    }

    public String getShowAuthTitle() {
        return showAuthTitle;
    }

    public void setShowAuthTitle(String showAuthTitle) {
        this.showAuthTitle = showAuthTitle;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getShowBlankApproval() {
        return showBlankApproval;
    }

    public void setShowBlankApproval(String showBlankApproval) {
        this.showBlankApproval = showBlankApproval;
    }

    public String getShowBlankClosure() {
        return showBlankClosure;
    }

    public void setShowBlankClosure(String showBlankClosure) {
        this.showBlankClosure = showBlankClosure;
    }

    public Long getPageHeaderMtsn() {
        return pageHeaderMtsn;
    }

    public void setPageHeaderMtsn(Long pageHeaderMtsn) {
        this.pageHeaderMtsn = pageHeaderMtsn;
    }

    public Long getPageFooterMtsn() {
        return pageFooterMtsn;
    }

    public void setPageFooterMtsn(Long pageFooterMtsn) {
        this.pageFooterMtsn = pageFooterMtsn;
    }

    public String getAddPageHeader() {
        return addPageHeader;
    }

    public void setAddPageHeader(String addPageHeader) {
        this.addPageHeader = addPageHeader;
    }

    public String getAddPageFooter() {
        return addPageFooter;
    }

    public void setAddPageFooter(String addPageFooter) {
        this.addPageFooter = addPageFooter;
    }

    public String getIntroMtsnText() {
        return introMtsnText;
    }

    public void setIntroMtsnText(String introMtsnText) {
        this.introMtsnText = introMtsnText;
    }

    public String getCloseMtsnText() {
        return closeMtsnText;
    }

    public void setCloseMtsnText(String closeMtsnText) {
        this.closeMtsnText = closeMtsnText;
    }

    public String getPageHeaderMtsnText() {
        return pageHeaderMtsnText;
    }

    public void setPageHeaderMtsnText(String pageHeaderMtsnText) {
        this.pageHeaderMtsnText = pageHeaderMtsnText;
    }

    public String getPageFooterMtsnText() {
        return pageFooterMtsnText;
    }

    public void setPageFooterMtsnText(String pageFooterMtsnText) {
        this.pageFooterMtsnText = pageFooterMtsnText;
    }
}
