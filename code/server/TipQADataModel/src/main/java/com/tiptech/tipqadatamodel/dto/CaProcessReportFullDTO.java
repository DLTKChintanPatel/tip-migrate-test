// LINT_TAG 2FA1A79FECB6D4B8BC3CCD8E7EC8059A3B875C9D5D9C9D5EE777380EAD5493FA
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.List;

public class CaProcessReportFullDTO  {

    private long caProcessReportPk;
    private String caRptType;
    private long caRptTypeOrder;
    private String showDiscrepancy;
    private String showCauseCa;
    private String showApprovals;
    private String showFollowup;
    private String showClosure;
    private String showActionHist;
    private String showPartCost;
    private Long dfltLinesHeader;
    private Long dfltLinesBody;
    private Long dfltLinesFooter;
    private String reportStyle;
    private String attention;
    private String showAttention;
    private String caRptIntExt;
    private String reportTitle;
    private String showReportTitle;
    private Long introMtsn;
    private String showIntroMtsn;
    private Long closeMtsn;
    private String showCloseMtsn;
    private String author;
    private String showAuthor;
    private String authTitle;
    private String showAuthTile;
    private String businessUnit;
    private String showBlankNew;
    private String showBlankWca;
    private String showBlankWa;
    private String showBlankWfl;
    private String showBlankWcl;
    private String caHeaderFrom;
    private String caHeaderSubject;
    private String caHeaderCc;
    private String caHeaderMessage;
    private String caFooterMessage;
    private String massEmailSelection;
    private String caEnableSupEmailDest;
    private String caHeaderReplyTo;
    private Long pageHeaderMtsn;
    private Long pageFooterMtsn;
    private String addPageHeader;
    private String addPageFooter;
    private String introText;
    private boolean introTextUpdated;
    private String closeText;
    private boolean closeTextUpdated;
    private String pageHeaderText;
    private boolean pageHeaderTextUpdated;
    private String pageFooterText;
    private boolean pageFooterTextUpdated;

    @JsonIgnore
    private List<MemoTextForReportDTO> introductionContent;
    @JsonIgnore
    private List<MemoTextForReportDTO> closingContent;
   
    public long getCaProcessReportPk() {
        return this.caProcessReportPk;
    }
    
    public void setCaProcessReportPk(long caProcessReportPk) {
        this.caProcessReportPk = caProcessReportPk;
    }
    public String getCaRptType() {
        return this.caRptType;
    }
    
    public void setCaRptType(String caRptType) {
        this.caRptType = caRptType;
    }
    public long getCaRptTypeOrder() {
        return this.caRptTypeOrder;
    }
    
    public void setCaRptTypeOrder(long caRptTypeOrder) {
        this.caRptTypeOrder = caRptTypeOrder;
    }
    public String getShowDiscrepancy() {
        return this.showDiscrepancy;
    }
    
    public void setShowDiscrepancy(String showDiscrepancy) {
        this.showDiscrepancy = showDiscrepancy;
    }
    public String getShowCauseCa() {
        return this.showCauseCa;
    }
    
    public void setShowCauseCa(String showCauseCa) {
        this.showCauseCa = showCauseCa;
    }
    public String getShowApprovals() {
        return this.showApprovals;
    }
    
    public void setShowApprovals(String showApprovals) {
        this.showApprovals = showApprovals;
    }
    public String getShowFollowup() {
        return this.showFollowup;
    }
    
    public void setShowFollowup(String showFollowup) {
        this.showFollowup = showFollowup;
    }
    public String getShowClosure() {
        return this.showClosure;
    }
    
    public void setShowClosure(String showClosure) {
        this.showClosure = showClosure;
    }
    public String getShowActionHist() {
        return this.showActionHist;
    }
    
    public void setShowActionHist(String showActionHist) {
        this.showActionHist = showActionHist;
    }
    public String getShowPartCost() {
        return this.showPartCost;
    }
    
    public void setShowPartCost(String showPartCost) {
        this.showPartCost = showPartCost;
    }
    public Long getDfltLinesHeader() {
        return this.dfltLinesHeader;
    }
    
    public void setDfltLinesHeader(Long dfltLinesHeader) {
        this.dfltLinesHeader = dfltLinesHeader;
    }
    public Long getDfltLinesBody() {
        return this.dfltLinesBody;
    }
    
    public void setDfltLinesBody(Long dfltLinesBody) {
        this.dfltLinesBody = dfltLinesBody;
    }
    public Long getDfltLinesFooter() {
        return this.dfltLinesFooter;
    }
    
    public void setDfltLinesFooter(Long dfltLinesFooter) {
        this.dfltLinesFooter = dfltLinesFooter;
    }
    public String getReportStyle() {
        return this.reportStyle;
    }
    
    public void setReportStyle(String reportStyle) {
        this.reportStyle = reportStyle;
    }
    public String getAttention() {
        return this.attention;
    }
    
    public void setAttention(String attention) {
        this.attention = attention;
    }
    public String getShowAttention() {
        return this.showAttention;
    }
    
    public void setShowAttention(String showAttention) {
        this.showAttention = showAttention;
    }
    public String getCaRptIntExt() {
        return this.caRptIntExt;
    }
    
    public void setCaRptIntExt(String caRptIntExt) {
        this.caRptIntExt = caRptIntExt;
    }
    public String getReportTitle() {
        return this.reportTitle;
    }
    
    public void setReportTitle(String reportTitle) {
        this.reportTitle = reportTitle;
    }
    public String getShowReportTitle() {
        return this.showReportTitle;
    }
    
    public void setShowReportTitle(String showReportTitle) {
        this.showReportTitle = showReportTitle;
    }
    public Long getIntroMtsn() {
        return this.introMtsn;
    }
    
    public void setIntroMtsn(Long introMtsn) {
        this.introMtsn = introMtsn;
    }
    public String getShowIntroMtsn() {
        return this.showIntroMtsn;
    }
    
    public void setShowIntroMtsn(String showIntroMtsn) {
        this.showIntroMtsn = showIntroMtsn;
    }
    public Long getCloseMtsn() {
        return this.closeMtsn;
    }
    
    public void setCloseMtsn(Long closeMtsn) {
        this.closeMtsn = closeMtsn;
    }
    public String getShowCloseMtsn() {
        return this.showCloseMtsn;
    }
    
    public void setShowCloseMtsn(String showCloseMtsn) {
        this.showCloseMtsn = showCloseMtsn;
    }
    public String getAuthor() {
        return this.author;
    }
    
    public void setAuthor(String author) {
        this.author = author;
    }
    public String getShowAuthor() {
        return this.showAuthor;
    }
    
    public void setShowAuthor(String showAuthor) {
        this.showAuthor = showAuthor;
    }
    public String getAuthTitle() {
        return this.authTitle;
    }
    
    public void setAuthTitle(String authTitle) {
        this.authTitle = authTitle;
    }
    public String getShowAuthTile() {
        return this.showAuthTile;
    }
    
    public void setShowAuthTile(String showAuthTile) {
        this.showAuthTile = showAuthTile;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getShowBlankNew() {
        return this.showBlankNew;
    }
    
    public void setShowBlankNew(String showBlankNew) {
        this.showBlankNew = showBlankNew;
    }
    public String getShowBlankWca() {
        return this.showBlankWca;
    }
    
    public void setShowBlankWca(String showBlankWca) {
        this.showBlankWca = showBlankWca;
    }
    public String getShowBlankWa() {
        return this.showBlankWa;
    }
    
    public void setShowBlankWa(String showBlankWa) {
        this.showBlankWa = showBlankWa;
    }
    public String getShowBlankWfl() {
        return this.showBlankWfl;
    }
    
    public void setShowBlankWfl(String showBlankWfl) {
        this.showBlankWfl = showBlankWfl;
    }
    public String getShowBlankWcl() {
        return this.showBlankWcl;
    }
    
    public void setShowBlankWcl(String showBlankWcl) {
        this.showBlankWcl = showBlankWcl;
    }
    public String getCaHeaderFrom() {
        return this.caHeaderFrom;
    }
    
    public void setCaHeaderFrom(String caHeaderFrom) {
        this.caHeaderFrom = caHeaderFrom;
    }
    public String getCaHeaderSubject() {
        return this.caHeaderSubject;
    }
    
    public void setCaHeaderSubject(String caHeaderSubject) {
        this.caHeaderSubject = caHeaderSubject;
    }
    public String getCaHeaderCc() {
        return this.caHeaderCc;
    }
    
    public void setCaHeaderCc(String caHeaderCc) {
        this.caHeaderCc = caHeaderCc;
    }
    public String getCaHeaderMessage() {
        return this.caHeaderMessage;
    }
    
    public void setCaHeaderMessage(String caHeaderMessage) {
        this.caHeaderMessage = caHeaderMessage;
    }
    public String getCaFooterMessage() {
        return this.caFooterMessage;
    }
    
    public void setCaFooterMessage(String caFooterMessage) {
        this.caFooterMessage = caFooterMessage;
    }
    public String getMassEmailSelection() {
        return this.massEmailSelection;
    }
    
    public void setMassEmailSelection(String massEmailSelection) {
        this.massEmailSelection = massEmailSelection;
    }
    public String getCaEnableSupEmailDest() {
        return this.caEnableSupEmailDest;
    }
    
    public void setCaEnableSupEmailDest(String caEnableSupEmailDest) {
        this.caEnableSupEmailDest = caEnableSupEmailDest;
    }
    public String getCaHeaderReplyTo() {
        return this.caHeaderReplyTo;
    }
    
    public void setCaHeaderReplyTo(String caHeaderReplyTo) {
        this.caHeaderReplyTo = caHeaderReplyTo;
    }
    public Long getPageHeaderMtsn() {
        return this.pageHeaderMtsn;
    }
    
    public void setPageHeaderMtsn(Long pageHeaderMtsn) {
        this.pageHeaderMtsn = pageHeaderMtsn;
    }
    public Long getPageFooterMtsn() {
        return this.pageFooterMtsn;
    }
    
    public void setPageFooterMtsn(Long pageFooterMtsn) {
        this.pageFooterMtsn = pageFooterMtsn;
    }
    public String getAddPageHeader() {
        return this.addPageHeader;
    }
    
    public void setAddPageHeader(String addPageHeader) {
        this.addPageHeader = addPageHeader;
    }
    public String getAddPageFooter() {
        return this.addPageFooter;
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

    public boolean isIntroTextUpdated() {
        return introTextUpdated;
    }

    public void setIntroTextUpdated(boolean introTextUpdated) {
        this.introTextUpdated = introTextUpdated;
    }

    public String getCloseText() {
        return closeText;
    }

    public void setCloseText(String closeText) {
        this.closeText = closeText;
    }

    public boolean isCloseTextUpdated() {
        return closeTextUpdated;
    }

    public void setCloseTextUpdated(boolean closeTextUpdated) {
        this.closeTextUpdated = closeTextUpdated;
    }

    public String getPageHeaderText() {
        return pageHeaderText;
    }

    public void setPageHeaderText(String pageHeaderText) {
        this.pageHeaderText = pageHeaderText;
    }

    public boolean isPageHeaderTextUpdated() {
        return pageHeaderTextUpdated;
    }

    public void setPageHeaderTextUpdated(boolean pageHeaderTextUpdated) {
        this.pageHeaderTextUpdated = pageHeaderTextUpdated;
    }

    public String getPageFooterText() {
        return pageFooterText;
    }

    public void setPageFooterText(String pageFooterText) {
        this.pageFooterText = pageFooterText;
    }

    public boolean isPageFooterTextUpdated() {
        return pageFooterTextUpdated;
    }

    public void setPageFooterTextUpddated(boolean pageFooterTextUpdated) {
        this.pageFooterTextUpdated = pageFooterTextUpdated;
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
