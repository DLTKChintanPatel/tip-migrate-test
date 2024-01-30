// LINT_TAG 5D458E2866665A2C991A7355C0810671BEAA7FA3F9ED0FFBC82C0B9CA9F7F1E7
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

public class CaLetterDTO {

    private long caLetterPk;
    private String configName;
    private String addressLine1;
    private String addressLine2;
    private String addressLine3;
    private String attention;
    private String salutation;
    private String subjectLine;
    private String compClose;
    private String allowSign;
    private String author;
    private String authTitle;
    private Long introMtsn;
    private Long closeMtsn;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date revisionDate;
    private String actionOrResponse;
    private String businessUnit;
    private String introText;
    private boolean introTextUpdated;
    private String closeText;
    private boolean closeTextUpdated;
   
    public long getCaLetterPk() {
        return this.caLetterPk;
    }
    
    public void setCaLetterPk(long caLetterPk) {
        this.caLetterPk = caLetterPk;
    }
    public String getConfigName() {
        return this.configName;
    }
    
    public void setConfigName(String configName) {
        this.configName = configName;
    }
    public String getAddressLine1() {
        return this.addressLine1;
    }
    
    public void setAddressLine1(String addressLine1) {
        this.addressLine1 = addressLine1;
    }
    public String getAddressLine2() {
        return this.addressLine2;
    }
    
    public void setAddressLine2(String addressLine2) {
        this.addressLine2 = addressLine2;
    }
    public String getAddressLine3() {
        return this.addressLine3;
    }
    
    public void setAddressLine3(String addressLine3) {
        this.addressLine3 = addressLine3;
    }
    public String getAttention() {
        return this.attention;
    }
    
    public void setAttention(String attention) {
        this.attention = attention;
    }
    public String getSalutation() {
        return this.salutation;
    }
    
    public void setSalutation(String salutation) {
        this.salutation = salutation;
    }
    public String getSubjectLine() {
        return this.subjectLine;
    }
    
    public void setSubjectLine(String subjectLine) {
        this.subjectLine = subjectLine;
    }
    public String getCompClose() {
        return this.compClose;
    }
    
    public void setCompClose(String compClose) {
        this.compClose = compClose;
    }
    public String getAllowSign() {
        return this.allowSign;
    }
    
    public void setAllowSign(String allowSign) {
        this.allowSign = allowSign;
    }
    public String getAuthor() {
        return this.author;
    }
    
    public void setAuthor(String author) {
        this.author = author;
    }
    public String getAuthTitle() {
        return this.authTitle;
    }
    
    public void setAuthTitle(String authTitle) {
        this.authTitle = authTitle;
    }
    public Long getIntroMtsn() {
        return this.introMtsn;
    }
    
    public void setIntroMtsn(Long introMtsn) {
        this.introMtsn = introMtsn;
    }
    public Long getCloseMtsn() {
        return this.closeMtsn;
    }
    
    public void setCloseMtsn(Long closeMtsn) {
        this.closeMtsn = closeMtsn;
    }
    public String getRevisedBy() {
        return this.revisedBy;
    }
    
    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }
    public Date getRevisionDate() {
        return this.revisionDate;
    }
    
    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }
    public String getActionOrResponse() {
        return this.actionOrResponse;
    }
    
    public void setActionOrResponse(String actionOrResponse) {
        this.actionOrResponse = actionOrResponse;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    @Override
    public String toString() {
        return "CaLetterDTO{" + "caLetterPk=" + caLetterPk + ", configName=" + configName + ", addressLine1=" + addressLine1 + ", addressLine2=" + addressLine2 + ", addressLine3=" + addressLine3 + ", attention=" + attention + ", salutation=" + salutation + ", subjectLine=" + subjectLine + ", compClose=" + compClose + ", allowSign=" + allowSign + ", author=" + author + ", authTitle=" + authTitle + ", introMtsn=" + introMtsn + ", closeMtsn=" + closeMtsn + ", revisedBy=" + revisedBy + ", revisionDate=" + revisionDate + ", actionOrResponse=" + actionOrResponse + ", businessUnit=" + businessUnit + ", introText=" + introText + ", introTextUpdated=" + introTextUpdated + ", closeText=" + closeText + ", closeTextUpdated=" + closeTextUpdated + '}';
    }
    
    
}


