// LINT_TAG E3F6EA502BA6A4FAFEE482F18753D35172C1F97A6ED7AA169D8CED7985CE86A4
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 *
 * @author Ashfaqul
 */

public class CaTypeExtHist {
    private long caTypeHistPk;
    private String businessUnit;
    private String typeCode;
    private String useEmailForCa;
    private String notiTempltWarnUser;
    private String notiTempltReassigned;
    private String notiTempltEscalation;
    private long typeRev;
    @JsonIgnore
    private CaTypeHist caTypeHist;

    public CaTypeExtHist() {
        this.notiTempltWarnUser = "Default CA Escalation Template";
        this.notiTempltEscalation = "Default CA Escalation Template";
        this.notiTempltReassigned = "Default CA Notification Template";
    }

    public long getCaTypeHistPk() {
        return caTypeHistPk;
    }

    public void setCaTypeHistPk(long caTypeHistPk) {
        this.caTypeHistPk = caTypeHistPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getUseEmailForCa() {
        return useEmailForCa;
    }

    public void setUseEmailForCa(String useEmailForCa) {
        this.useEmailForCa = useEmailForCa;
    }

    public String getNotiTempltWarnUser() {
        return notiTempltWarnUser;
    }

    public void setNotiTempltWarnUser(String notiTempltWarnUser) {
        this.notiTempltWarnUser = notiTempltWarnUser;
    }

    public String getNotiTempltReassigned() {
        return notiTempltReassigned;
    }

    public void setNotiTempltReassigned(String notiTempltReassigned) {
        this.notiTempltReassigned = notiTempltReassigned;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTempltEscalation) {
        this.notiTempltEscalation = notiTempltEscalation;
    }

    public CaTypeHist getCaTypeHist() {
        return caTypeHist;
    }

    public void setCaTypeHist(CaTypeHist caTypeHist) {
        this.caTypeHist = caTypeHist;
    }
}
