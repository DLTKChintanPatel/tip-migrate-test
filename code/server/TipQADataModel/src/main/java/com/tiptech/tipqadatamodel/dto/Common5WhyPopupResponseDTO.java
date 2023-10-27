package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class Common5WhyPopupResponseDTO extends BaseDTO {
    private String businessUnit;
    private long module5WhyPopupPk;

    private String moduleType;
    private String letter;
    private long modulesn;
    private long letterOrd;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String RStatus;
    private long revision;
    private String whoModified;
    private Long rootCauseMtsn;
    private Long why1Mtsn;
    private Long why2Mtsn;
    private Long why3Mtsn;
    private Long why4Mtsn;
    private Long why5Mtsn;

    private String fiveWhyText1;
    private String fiveWhyText2;
    private String fiveWhyText3;
    private String fiveWhyText4;
    private String fiveWhyText5;
    private String rootCauseText;

    private boolean fiveWhyText1Revised;
    private boolean fiveWhyText2Revised;
    private boolean fiveWhyText3Revised;
    private boolean fiveWhyText4Revised;
    private boolean fiveWhyText5Revised;
    private boolean rootCauseTextRevised;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getModule5WhyPopupPk() {
        return module5WhyPopupPk;
    }

    public void setModule5WhyPopupPk(long module5WhyPopupPk) {
        this.module5WhyPopupPk = module5WhyPopupPk;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public long getModulesn() {
        return modulesn;
    }

    public void setModulesn(long modulesn) {
        this.modulesn = modulesn;
    }

    public long getLetterOrd() {
        return letterOrd;
    }

    public void setLetterOrd(long letterOrd) {
        this.letterOrd = letterOrd;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Long getRootCauseMtsn() {
        return rootCauseMtsn;
    }

    public void setRootCauseMtsn(Long rootCauseMtsn) {
        this.rootCauseMtsn = rootCauseMtsn;
    }

    public Long getWhy1Mtsn() {
        return why1Mtsn;
    }

    public void setWhy1Mtsn(Long why1Mtsn) {
        this.why1Mtsn = why1Mtsn;
    }

    public Long getWhy2Mtsn() {
        return why2Mtsn;
    }

    public void setWhy2Mtsn(Long why2Mtsn) {
        this.why2Mtsn = why2Mtsn;
    }

    public Long getWhy3Mtsn() {
        return why3Mtsn;
    }

    public void setWhy3Mtsn(Long why3Mtsn) {
        this.why3Mtsn = why3Mtsn;
    }

    public Long getWhy4Mtsn() {
        return why4Mtsn;
    }

    public void setWhy4Mtsn(Long why4Mtsn) {
        this.why4Mtsn = why4Mtsn;
    }

    public Long getWhy5Mtsn() {
        return why5Mtsn;
    }

    public void setWhy5Mtsn(Long why5Mtsn) {
        this.why5Mtsn = why5Mtsn;
    }

    public String getFiveWhyText1() {
        return fiveWhyText1;
    }

    public void setFiveWhyText1(String fiveWhyText1) {
        this.fiveWhyText1 = fiveWhyText1;
    }

    public String getFiveWhyText2() {
        return fiveWhyText2;
    }

    public void setFiveWhyText2(String fiveWhyText2) {
        this.fiveWhyText2 = fiveWhyText2;
    }

    public String getFiveWhyText3() {
        return fiveWhyText3;
    }

    public void setFiveWhyText3(String fiveWhyText3) {
        this.fiveWhyText3 = fiveWhyText3;
    }

    public String getFiveWhyText4() {
        return fiveWhyText4;
    }

    public void setFiveWhyText4(String fiveWhyText4) {
        this.fiveWhyText4 = fiveWhyText4;
    }

    public String getFiveWhyText5() {
        return fiveWhyText5;
    }

    public void setFiveWhyText5(String fiveWhyText5) {
        this.fiveWhyText5 = fiveWhyText5;
    }

    public String getRootCauseText() {
        return rootCauseText;
    }

    public void setRootCauseText(String rootCauseText) {
        this.rootCauseText = rootCauseText;
    }

    public boolean isFiveWhyText1Revised() {
        return fiveWhyText1Revised;
    }

    public void setFiveWhyText1Revised(boolean fiveWhyText1Revised) {
        this.fiveWhyText1Revised = fiveWhyText1Revised;
    }

    public boolean isFiveWhyText2Revised() {
        return fiveWhyText2Revised;
    }

    public void setFiveWhyText2Revised(boolean fiveWhyText2Revised) {
        this.fiveWhyText2Revised = fiveWhyText2Revised;
    }

    public boolean isFiveWhyText3Revised() {
        return fiveWhyText3Revised;
    }

    public void setFiveWhyText3Revised(boolean fiveWhyText3Revised) {
        this.fiveWhyText3Revised = fiveWhyText3Revised;
    }

    public boolean isFiveWhyText4Revised() {
        return fiveWhyText4Revised;
    }

    public void setFiveWhyText4Revised(boolean fiveWhyText4Revised) {
        this.fiveWhyText4Revised = fiveWhyText4Revised;
    }

    public boolean isFiveWhyText5Revised() {
        return fiveWhyText5Revised;
    }

    public void setFiveWhyText5Revised(boolean fiveWhyText5Revised) {
        this.fiveWhyText5Revised = fiveWhyText5Revised;
    }

    public boolean isRootCauseTextRevised() {
        return rootCauseTextRevised;
    }

    public void setRootCauseTextRevised(boolean rootCauseTextRevised) {
        this.rootCauseTextRevised = rootCauseTextRevised;
    }
}
