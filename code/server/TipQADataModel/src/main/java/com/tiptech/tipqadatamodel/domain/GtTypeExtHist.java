// LINT_TAG 7A60DABC8F00FD4E916A371A8FAAA19F2A580B99C4C38DE86CF918F0D20B3EA4

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 *
 * @author cbp
 */
public class GtTypeExtHist {
    private long gtTypeHistPk;
    private String businessUnit;
    private String gtype;
    private String notiTempltWarnUser;
    private String notiTempltEscalation;
    private long typeRev;
    private String gtPrgNotifTemplt;
    @JsonIgnore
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
