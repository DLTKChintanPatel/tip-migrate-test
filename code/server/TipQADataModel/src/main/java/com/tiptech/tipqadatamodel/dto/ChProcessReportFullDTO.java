// LINT_TAG A48DA28371D8E68E4BB7153CF076CA55399419C0F873F09F9473CAF62E60DD5A
package com.tiptech.tipqadatamodel.dto;


import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.List;

public class ChProcessReportFullDTO {
    private long chProcessReportPk;
    private String chRptType;
    private String businessUnit;
    private long chRptTypeOrder;
    private Long dfltLinesHeader;
    private Long dfltLinesBody;
    private Long dfltLinesFooter;
    private String reportStyle;
    private String chRptIntExt;
    private String attention;
    private String showAttention;
    private String reportTitle;
    private String showReportTitle;
    private Long introductionMtsn;
    private String showIntroduction;
    private Long closingMtsn;
    private String showClosing;
    private String author;
    private String showAuthor;
    private String authorTitle;
    private String showAuthorTitle;
    private String showIdentification;
    private String showProduct;
    private String showComplaint;
    private String showEvaluation;
    private String showApprovals;
    private String showCauseCa;
    private String showClosure;
    private String showActionHist;
    private String showBlankProduct;
    private String showBlankComplaint;
    private String showBlankEvaluation;
    private String showBlankApproval;
    private String showBlankCauseCa;
    private String showBlankClosure;
    private Long pageHeaderMtsn;
    private Long pageFooterMtsn;
    private String addPageHeader;
    private String addPageFooter;
    private String introductionText;
    private boolean introductionTextUpdated;
    private String closingText;
    private boolean closingTextUpdated;
    private String pageHeaderText;
    private boolean pageHeaderTextUpdated;
    private String pageFooterText;
    private boolean pageFooterTextUpdated;

    @JsonIgnore
    private List<MemoTextForReportDTO> introductionContent;
    @JsonIgnore
    private List<MemoTextForReportDTO> closingContent;

    public void setChProcessReportPk(long chProcessReportPk) {
        this.chProcessReportPk = chProcessReportPk;
    }

    public void setChRptType(String chRptType) {
        this.chRptType = chRptType;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setChRptTypeOrder(long chRptTypeOrder) {
        this.chRptTypeOrder = chRptTypeOrder;
    }

    public void setDfltLinesHeader(Long dfltLinesHeader) {
        this.dfltLinesHeader = dfltLinesHeader;
    }

    public void setDfltLinesBody(Long dfltLinesBody) {
        this.dfltLinesBody = dfltLinesBody;
    }

    public void setDfltLinesFooter(Long dfltLinesFooter) {
        this.dfltLinesFooter = dfltLinesFooter;
    }

    public void setReportStyle(String reportStyle) {
        this.reportStyle = reportStyle;
    }

    public void setChRptIntExt(String chRptIntExt) {
        this.chRptIntExt = chRptIntExt;
    }

    public void setAttention(String attention) {
        this.attention = attention;
    }

    public void setShowAttention(String showAttention) {
        this.showAttention = showAttention;
    }

    public void setReportTitle(String reportTitle) {
        this.reportTitle = reportTitle;
    }

    public void setShowReportTitle(String showReportTitle) {
        this.showReportTitle = showReportTitle;
    }

    public void setIntroductionMtsn(Long introductionMtsn) {
        this.introductionMtsn = introductionMtsn;
    }

    public void setShowIntroduction(String showIntroduction) {
        this.showIntroduction = showIntroduction;
    }

    public void setClosingMtsn(Long closingMtsn) {
        this.closingMtsn = closingMtsn;
    }

    public void setShowClosing(String showClosing) {
        this.showClosing = showClosing;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public void setShowAuthor(String showAuthor) {
        this.showAuthor = showAuthor;
    }

    public void setAuthorTitle(String authorTitle) {
        this.authorTitle = authorTitle;
    }

    public void setShowAuthorTitle(String showAuthorTitle) {
        this.showAuthorTitle = showAuthorTitle;
    }

    public void setShowIdentification(String showIdentification) {
        this.showIdentification = showIdentification;
    }

    public void setShowProduct(String showProduct) {
        this.showProduct = showProduct;
    }

    public void setShowComplaint(String showComplaint) {
        this.showComplaint = showComplaint;
    }

    public void setShowEvaluation(String showEvaluation) {
        this.showEvaluation = showEvaluation;
    }

    public void setShowApprovals(String showApprovals) {
        this.showApprovals = showApprovals;
    }

    public void setShowCauseCa(String showCauseCa) {
        this.showCauseCa = showCauseCa;
    }

    public void setShowClosure(String showClosure) {
        this.showClosure = showClosure;
    }

    public void setShowActionHist(String showActionHist) {
        this.showActionHist = showActionHist;
    }

    public void setShowBlankProduct(String showBlankProduct) {
        this.showBlankProduct = showBlankProduct;
    }

    public void setShowBlankComplaint(String showBlankComplaint) {
        this.showBlankComplaint = showBlankComplaint;
    }

    public void setShowBlankEvaluation(String showBlankEvaluation) {
        this.showBlankEvaluation = showBlankEvaluation;
    }

    public void setShowBlankApproval(String showBlankApproval) {
        this.showBlankApproval = showBlankApproval;
    }

    public void setShowBlankCauseCa(String showBlankCauseCa) {
        this.showBlankCauseCa = showBlankCauseCa;
    }

    public void setShowBlankClosure(String showBlankClosure) {
        this.showBlankClosure = showBlankClosure;
    }

    public void setPageHeaderMtsn(Long pageHeaderMtsn) {
        this.pageHeaderMtsn = pageHeaderMtsn;
    }

    public void setPageFooterMtsn(Long pageFooterMtsn) {
        this.pageFooterMtsn = pageFooterMtsn;
    }

    public void setAddPageHeader(String addPageHeader) {
        this.addPageHeader = addPageHeader;
    }

    public void setAddPageFooter(String addPageFooter) {
        this.addPageFooter = addPageFooter;
    }

    public void setIntroductionText(String introductionText) {
        this.introductionText = introductionText;
    }

    public void setIntroductionTextUpdated(boolean introductionTextUpdated) {
        this.introductionTextUpdated = introductionTextUpdated;
    }

    public void setClosingText(String closingText) {
        this.closingText = closingText;
    }

    public void setClosingTextUpdated(boolean closingTextUpdated) {
        this.closingTextUpdated = closingTextUpdated;
    }

    public void setPageHeaderText(String pageHeaderText) {
        this.pageHeaderText = pageHeaderText;
    }

    public void setPageHeaderTextUpdated(boolean pageHeaderTextUpdated) {
        this.pageHeaderTextUpdated = pageHeaderTextUpdated;
    }

    public void setPageFooterText(String pageFooterText) {
        this.pageFooterText = pageFooterText;
    }

    public void setPageFooterTextUpdated(boolean pageFooterTextUpdated) {
        this.pageFooterTextUpdated = pageFooterTextUpdated;
    }

    public long getChProcessReportPk() {
        return chProcessReportPk;
    }

    public String getChRptType() {
        return chRptType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public long getChRptTypeOrder() {
        return chRptTypeOrder;
    }

    public Long getDfltLinesHeader() {
        return dfltLinesHeader;
    }

    public Long getDfltLinesBody() {
        return dfltLinesBody;
    }

    public Long getDfltLinesFooter() {
        return dfltLinesFooter;
    }

    public String getReportStyle() {
        return reportStyle;
    }

    public String getChRptIntExt() {
        return chRptIntExt;
    }

    public String getAttention() {
        return attention;
    }

    public String getShowAttention() {
        return showAttention;
    }

    public String getReportTitle() {
        return reportTitle;
    }

    public String getShowReportTitle() {
        return showReportTitle;
    }

    public Long getIntroductionMtsn() {
        return introductionMtsn;
    }

    public String getShowIntroduction() {
        return showIntroduction;
    }

    public Long getClosingMtsn() {
        return closingMtsn;
    }

    public String getShowClosing() {
        return showClosing;
    }

    public String getAuthor() {
        return author;
    }

    public String getShowAuthor() {
        return showAuthor;
    }

    public String getAuthorTitle() {
        return authorTitle;
    }

    public String getShowAuthorTitle() {
        return showAuthorTitle;
    }

    public String getShowIdentification() {
        return showIdentification;
    }

    public String getShowProduct() {
        return showProduct;
    }

    public String getShowComplaint() {
        return showComplaint;
    }

    public String getShowEvaluation() {
        return showEvaluation;
    }

    public String getShowApprovals() {
        return showApprovals;
    }

    public String getShowCauseCa() {
        return showCauseCa;
    }

    public String getShowClosure() {
        return showClosure;
    }

    public String getShowActionHist() {
        return showActionHist;
    }

    public String getShowBlankProduct() {
        return showBlankProduct;
    }

    public String getShowBlankComplaint() {
        return showBlankComplaint;
    }

    public String getShowBlankEvaluation() {
        return showBlankEvaluation;
    }

    public String getShowBlankApproval() {
        return showBlankApproval;
    }

    public String getShowBlankCauseCa() {
        return showBlankCauseCa;
    }

    public String getShowBlankClosure() {
        return showBlankClosure;
    }

    public Long getPageHeaderMtsn() {
        return pageHeaderMtsn;
    }

    public Long getPageFooterMtsn() {
        return pageFooterMtsn;
    }

    public String getAddPageHeader() {
        return addPageHeader;
    }

    public String getAddPageFooter() {
        return addPageFooter;
    }

    public String getIntroductionText() {
        return introductionText;
    }

    public boolean isIntroductionTextUpdated() {
        return introductionTextUpdated;
    }

    public String getClosingText() {
        return closingText;
    }

    public boolean isClosingTextUpdated() {
        return closingTextUpdated;
    }

    public String getPageHeaderText() {
        return pageHeaderText;
    }

    public boolean isPageHeaderTextUpdated() {
        return pageHeaderTextUpdated;
    }

    public String getPageFooterText() {
        return pageFooterText;
    }

    public boolean isPageFooterTextUpdated() {
        return pageFooterTextUpdated;
    }

    public List<MemoTextForReportDTO> getIntroductionContent() {
        return introductionContent;
    }

    public void setIntroductionContent(List<MemoTextForReportDTO> introductionContent) {
        this.introductionContent = introductionContent;
    }

    public List<MemoTextForReportDTO> getClosingContent() {
        return closingContent;
    }

    public void setClosingContent(List<MemoTextForReportDTO> closingContent) {
        this.closingContent = closingContent;
    }
}
