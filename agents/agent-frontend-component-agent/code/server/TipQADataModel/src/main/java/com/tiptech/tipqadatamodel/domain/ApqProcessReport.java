// LINT_TAG 1C880E9E77C578698BFD3C78E7FE18D3956E2F7C199D3046F6082D7B5435AAC6
package com.tiptech.tipqadatamodel.domain;

public class ApqProcessReport extends DomainBase {

    private long apqProcessReportPk;
    private String apqRptType;
    private long apqRptTypeOrder;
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
    private String introText;
    private String closeText;
    private String pageHeaderText;
    private String pageFooterText;

    public ApqProcessReport() {
    }

    public long getApqProcessReportPk() {
        return apqProcessReportPk;
    }

    public void setApqProcessReportPk(long apqProcessReportPk) {
        this.apqProcessReportPk = apqProcessReportPk;
    }

    public String getApqRptType() {
        return apqRptType;
    }

    public void setApqRptType(String apqRptType) {
        this.apqRptType = apqRptType;
    }

    public long getApqRptTypeOrder() {
        return apqRptTypeOrder;
    }

    public void setApqRptTypeOrder(long apqRptTypeOrder) {
        this.apqRptTypeOrder = apqRptTypeOrder;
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

    public String getIntroText() {
        return introText;
    }

    public void setIntroText(String introText) {
        this.introText = introText;
    }

    public String getCloseText() {
        return closeText;
    }

    public void setCloseText(String closeText) {
        this.closeText = closeText;
    }

    public String getPageHeaderText() {
        return pageHeaderText;
    }

    public void setPageHeaderText(String pageHeaderText) {
        this.pageHeaderText = pageHeaderText;
    }

    public String getPageFooterText() {
        return pageFooterText;
    }

    public void setPageFooterText(String pageFooterText) {
        this.pageFooterText = pageFooterText;
    }
}
