package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "CA_CONCLUSION_POPUP_HIST")
public class CaConclusionPopupHist extends CaConclusionPopup {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_CONCLUSION_POPUP_HIST_PK")
    private long caConclusionPopupHistPk;

    public CaConclusionPopupHist() {}

    public long getCaConclusionPopupHistPk() {
        return caConclusionPopupHistPk;
    }

    public void setCaConclusionPopupHistPk(long caConclusionPopupHistPk) {
        this.caConclusionPopupHistPk = caConclusionPopupHistPk;
    }
}