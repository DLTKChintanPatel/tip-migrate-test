package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "NC_CONCLUSION_POPUP_HIST")
public class NcConclusionPopupHist extends NcConclusionPopup {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_CONCLUSION_POPUP_HIST_PK")
    private long ncConclusionPopupHistPk;

    public NcConclusionPopupHist() {}

    public NcConclusionPopupHist(long ncConclusionPopupPk, long ncsn, String businessUnit, String ncLetter, long lineNumber,
                                 long ncLetterOrd, String whoModified, Date dateModified, long commentsMtsn,
                                 long attachmentGrp, long revision, String methodCode, String resultCode, String conclusionCode,
                                 String remedialActionCode, long ncConclusionPopupHistPk) {
        super(ncConclusionPopupPk, ncsn, businessUnit, ncLetter, lineNumber, ncLetterOrd, whoModified, dateModified,
                commentsMtsn, attachmentGrp, revision, methodCode, resultCode, conclusionCode, remedialActionCode);
        this.ncConclusionPopupHistPk = ncConclusionPopupHistPk;
    }

    public long getNcConclusionPopupHistPk() {
        return ncConclusionPopupHistPk;
    }

    public void setNcConclusionPopupHistPk(long ncConclusionPopupHistPk) {
        this.ncConclusionPopupHistPk = ncConclusionPopupHistPk;
    }
}