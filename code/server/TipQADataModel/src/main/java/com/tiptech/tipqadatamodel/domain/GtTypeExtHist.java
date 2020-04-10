// LINT_TAG A2ED98E7EC8C53AB6E3B3683CC8E0791ACF808F3B8CE59EA506B642AB5DF68E7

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
    private String notiTempltProgram;
    @JsonIgnore
    private GtTypeHist gtTypeHist;

    public String getNotiTempltProgram() {
        return notiTempltProgram;
    }

    public void setNotiTempltProgram(String notiTempltProgram) {
        this.notiTempltProgram = notiTempltProgram;
    }

    public GtTypeExtHist() {
        this.notiTempltWarnUser = "Default CA Escalation Template";
        this.notiTempltEscalation = "Default CA Escalation Template";
        this.notiTempltProgram = "Default GT Program Notification Template";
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
