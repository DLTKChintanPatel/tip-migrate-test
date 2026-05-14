// LINT_TAG D4AD8E97AA03741E66F4A5FAE23CCAAF2B9FF9529A28BE5C34B47420FB0208F4
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "CM_PROCESS_REPORT")
public class CmProcessReport extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_PROCESS_REPORT_PK")
    private long cmProcessReportPk;
    @Column(name = "CM_RPT_TYPE", nullable = false, length = 20)
    private String cmRptType;
    @Column(name = "CM_RPT_TYPE_ORDER", nullable = false)
    private long cmRptTypeOrder;
    @Column(name = "SHOW_PROCESSING", nullable = false, length = 1)
    private String showProcessing;
    @Column(name = "SHOW_APPROVALS", nullable = false, length = 1)
    private String showApprovals;
    @Column(name = "SHOW_CLOSURE", nullable = false, length = 1)
    private String showClosure;
    @Column(name = "SHOW_ACTION_HIST", nullable = false, length = 1)
    private String showActionHist;
    @Column(name = "DFLT_LINES_HEADER")
    private Long dfltLinesHeader;
    @Column(name = "DFLT_LINES_BODY")
    private Long dfltLinesBody;
    @Column(name = "DFLT_LINES_FOOTER")
    private Long dfltLinesFooter;
    @Column(name = "ATTENTION", length = 30)
    private String attention;
    @Column(name = "SHOW_ATTENTION", nullable = false, length = 1)
    private String showAttention;
    @Column(name = "REPORT_TITLE", length = 60)
    private String reportTitle;
    @Column(name = "SHOW_REPORT_TITLE", nullable = false, length = 1)
    private String showReportTitle;
    @Column(name = "INTRO_MTSN")
    private Long introMtsn;
    @Column(name = "SHOW_INTRO_MTSN", nullable = false, length = 1)
    private String showIntroMtsn;
    @Column(name = "CLOSE_MTSN")
    private Long closeMtsn;
    @Column(name = "SHOW_CLOSE_MTSN", nullable = false, length = 1)
    private String showCloseMtsn;
    @Column(name = "AUTHOR", length = 40)
    private String author;
    @Column(name = "SHOW_AUTHOR", nullable = false, length = 1)
    private String showAuthor;
    @Column(name = "AUTH_TITLE", length = 60)
    private String authTitle;
    @Column(name = "SHOW_AUTH_TITLE", nullable = false, length = 1)
    private String showAuthTitle;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "SHOW_BLANK_APPROVAL", nullable = false, length = 1)
    private String showBlankApproval;
    @Column(name = "SHOW_BLANK_CLOSURE", nullable = false, length = 1)
    private String showBlankClosure;
    @Column(name = "PAGE_HEADER_MTSN")
    private Long pageHeaderMtsn;
    @Column(name = "PAGE_FOOTER_MTSN")
    private Long pageFooterMtsn;
    @Column(name = "ADD_PAGE_HEADER", nullable = false, length = 1)
    private String addPageHeader;
    @Column(name = "ADD_PAGE_FOOTER", nullable = false, length = 1)
    private String addPageFooter;

    // Non-DB Fields
    @Transient
    private String introText;
    @Transient
    private String closeText;
    @Transient
    private String pageHeaderText;
    @Transient
    private String pageFooterText;

    public long getCmProcessReportPk() {
        return cmProcessReportPk;
    }

    public void setCmProcessReportPk(long cmProcessReportPk) {
        this.cmProcessReportPk = cmProcessReportPk;
    }

    public String getCmRptType() {
        return cmRptType;
    }

    public void setCmRptType(String cmRptType) {
        this.cmRptType = cmRptType;
    }

    public long getCmRptTypeOrder() {
        return cmRptTypeOrder;
    }

    public void setCmRptTypeOrder(long cmRptTypeOrder) {
        this.cmRptTypeOrder = cmRptTypeOrder;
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