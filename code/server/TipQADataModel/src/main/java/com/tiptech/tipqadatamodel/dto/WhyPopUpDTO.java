package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class WhyPopUpDTO {
    private String popUpTitle;
    private long revision;
    private String whoModified;
    private String whyText1;
    private String whyText2;
    private String whyText3;
    private String whyText4;
    private String whyText5;
    private String rootCauseText;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;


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

    public String getWhyText1() {
        return whyText1;
    }

    public void setWhyText1(String whyText1) {
        this.whyText1 = whyText1;
    }

    public String getWhyText2() {
        return whyText2;
    }

    public void setWhyText2(String whyText2) {
        this.whyText2 = whyText2;
    }

    public String getWhyText3() {
        return whyText3;
    }

    public void setWhyText3(String whyText3) {
        this.whyText3 = whyText3;
    }

    public String getWhyText4() {
        return whyText4;
    }

    public void setWhyText4(String whyText4) {
        this.whyText4 = whyText4;
    }

    public String getWhyText5() {
        return whyText5;
    }

    public void setWhyText5(String whyText5) {
        this.whyText5 = whyText5;
    }

    public String getRootCauseText() {
        return rootCauseText;
    }

    public void setRootCauseText(String rootCauseText) {
        this.rootCauseText = rootCauseText;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getPopUpTitle() {
        return popUpTitle;
    }

    public void setPopUpTitle(String popUpTitle) {
        this.popUpTitle = popUpTitle;
    }
}
