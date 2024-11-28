package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

public class WhyPopUpDTO {
    private String letter;

    private Long revision;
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
    private List<MemoTextForReportDTO> whyMemoText1;
    private List<MemoTextForReportDTO> whyMemoText2;
    private List<MemoTextForReportDTO> whyMemoText3;
    private List<MemoTextForReportDTO> whyMemoText4;
    private List<MemoTextForReportDTO> whyMemoText5;
    private List<MemoTextForReportDTO> rootCauseMemoText;


    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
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



    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public List<MemoTextForReportDTO> getWhyMemoText1() {
        return whyMemoText1;
    }

    public void setWhyMemoText1(List<MemoTextForReportDTO> whyMemoText1) {
        this.whyMemoText1 = whyMemoText1;
    }

    public List<MemoTextForReportDTO> getWhyMemoText2() {
        return whyMemoText2;
    }

    public void setWhyMemoText2(List<MemoTextForReportDTO> whyMemoText2) {
        this.whyMemoText2 = whyMemoText2;
    }

    public List<MemoTextForReportDTO> getWhyMemoText3() {
        return whyMemoText3;
    }

    public void setWhyMemoText3(List<MemoTextForReportDTO> whyMemoText3) {
        this.whyMemoText3 = whyMemoText3;
    }

    public List<MemoTextForReportDTO> getWhyMemoText4() {
        return whyMemoText4;
    }

    public void setWhyMemoText4(List<MemoTextForReportDTO> whyMemoText4) {
        this.whyMemoText4 = whyMemoText4;
    }

    public List<MemoTextForReportDTO> getWhyMemoText5() {
        return whyMemoText5;
    }

    public void setWhyMemoText5(List<MemoTextForReportDTO> whyMemoText5) {
        this.whyMemoText5 = whyMemoText5;
    }

    public List<MemoTextForReportDTO> getRootCauseCauseText() {
        return rootCauseMemoText;
    }

    public void setRootCauseMemoText(List<MemoTextForReportDTO> rootCauseMemoText) {
        this.rootCauseMemoText = rootCauseMemoText;
    }
}
