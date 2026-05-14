// LINT_TAG 7A60DABC8F00FD4E916A371A8FAAA19F2A580B99C4C38DE86CF918F0D20B3EA4

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author cbp
 */
@Entity
@Table(name = "GT_TYPE_EXT_HIST")
public class GtTypeExtHist {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "GT_TYPE_HIST_PK")
    private long gtTypeHistPk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "GTYPE", nullable = false, length = 4)
    private String gtype;
    @Column(name = "NOTI_TEMPLT_WARN_USER", length = 100)
    private String notiTempltWarnUser;
    @Column(name = "NOTI_TEMPLT_ESCALATION", length = 100)
    private String notiTempltEscalation;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "GT_PRG_NOTIF_TEMPLT", length = 100)
    private String gtPrgNotifTemplt;
    @JsonIgnore
    @Transient
    private GtTypeHist gtTypeHist;

    public String getGtPrgNotifTemplt() {
        return gtPrgNotifTemplt;
    }

    public void setGtPrgNotifTemplt(String gtPrgNotifTemplt) {
        this.gtPrgNotifTemplt = gtPrgNotifTemplt;
    }

    public GtTypeExtHist() {
        this.notiTempltWarnUser = "Default CA Escalation Template";
        this.notiTempltEscalation = "Default CA Escalation Template";
        this.gtPrgNotifTemplt = "Default GT Program Notification Template";
    }

    public long getGtTypeHistPk() {
        return gtTypeHistPk;
    }

    public void setGtTypeHistPk(long gtTypeHistPk) {
        this.gtTypeHistPk = gtTypeHistPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getNotiTempltWarnUser() {
        return notiTempltWarnUser;
    }

    public void setNotiTempltWarnUser(String notiTempltWarnUser) {
        this.notiTempltWarnUser = notiTempltWarnUser;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTempltEscalation) {
        this.notiTempltEscalation = notiTempltEscalation;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public GtTypeHist getGtTypeHist() {
        return gtTypeHist;
    }

    public void setGtTypeHist(GtTypeHist gtTypeHist) {
        this.gtTypeHist = gtTypeHist;
    }
}