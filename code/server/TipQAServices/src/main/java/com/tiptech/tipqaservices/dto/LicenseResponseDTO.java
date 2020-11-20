// LINT_TAG 7161223B7440770669CB283C6AC3C82C829E98F451BFC78930CFEDBD60511D74
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author mob
 */
public class LicenseResponseDTO extends BaseDTO {
    private long modSeats;
    private long psSeats;
    private long sfeSeats;
    private long sqmSeats;
    private String siteName;
    private String location;
    private String instanceID;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date expiration;
    private boolean ac;
    private boolean am;
    private boolean ca;
    private boolean ch;
    private boolean dm;
    private boolean gt;
    private boolean ip;
    private boolean mes;
    private boolean nc;
    private boolean ps;
    private boolean ri;
    private boolean sfe;
    private boolean tcm;
    private boolean sn;
    private boolean spc;
    private boolean spr;
    private boolean sr;
    private boolean ti;
    private boolean tm;
    private boolean apq;
    public boolean sqm;
    private boolean iDeltek;
    private boolean iGeneric;
    private boolean iInfor;
    private boolean iManu;
    private boolean iMSDAX;
    private boolean iOracle;
    private boolean iSAP;
    private String version;
    private String serialNumber;
    private boolean isNamedUser;
    private long moduleSet;
    private int overageDelayInSeconds;
    private boolean fme;
    private boolean rsk;
    public boolean viewonlylicense;
    public boolean customerlicense;
    public boolean supplierlicense;
    private long viewonlyseats;
    private long customerseats;
    private long supplierseats;


    public boolean isViewonlylicense() {
        return viewonlylicense;
    }

    public void setViewonlylicense(boolean viewonlylicense) {
        this.viewonlylicense = viewonlylicense;
    }

    public boolean isCustomerlicense() {
        return customerlicense;
    }

    public void setCustomerlicense(boolean customerlicense) {
        this.customerlicense = customerlicense;
    }

    public boolean isSupplierlicense() {
        return supplierlicense;
    }

    public void setSupplierlicense(boolean supplierlicense) {
        this.supplierlicense = supplierlicense;
    }

    public boolean isFme() {
        return fme;
    }

    public void setFme(boolean fme) {
        this.fme = fme;
    }

    public boolean isRsk() {
        return rsk;
    }

    public void setRsk(boolean rsk) {
        this.rsk = rsk;
    }

    public LicenseResponseDTO() {
        overageDelayInSeconds = 0;
    }
    
    public long getModSeats() {
        return modSeats;
    }

    public void setModSeats(long modSeats) {
        this.modSeats = modSeats;
    }

    public long getPsSeats() {
        return psSeats;
    }

    public void setPsSeats(long psSeats) {
        this.psSeats = psSeats;
    }

    public long getSfeSeats() {
        return sfeSeats;
    }

    public void setSfeSeats(long sfeSeats) {
        this.sfeSeats = sfeSeats;
    }

    public long getViewonlyseats() {
        return viewonlyseats;
    }

    public void setViewonlyseats(long viewonlyseats) {
        this.viewonlyseats = viewonlyseats;
    }

    public long getCustomerseats() {
        return customerseats;
    }

    public void setCustomerseats(long customerseats) {
        this.customerseats = customerseats;
    }

    public long getSupplierseats() {
        return supplierseats;
    }

    public void setSupplierseats(long supplierseats) {
        this.supplierseats = supplierseats;
    }

    public String getSiteName() {
        return siteName;
    }

    public void setSiteName(String siteName) {
        this.siteName = siteName;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getInstanceID() {
        return instanceID;
    }

    public void setInstanceID(String instanceID) {
        this.instanceID = instanceID;
    }

    public Date getExpiration() {
        return expiration;
    }

    public void setExpiration(Date expiration) {
        this.expiration = expiration;
    }

    public boolean isAc() {
        return ac;
    }

    public void setAc(boolean ac) {
        this.ac = ac;
    }

    public boolean isAm() {
        return am;
    }

    public void setAm(boolean am) {
        this.am = am;
    }

    public boolean isCa() {
        return ca;
    }

    public void setCa(boolean ca) {
        this.ca = ca;
    }

    public boolean isCh() {
        return ch;
    }

    public void setCh(boolean ch) {
        this.ch = ch;
    }

    public boolean isDm() {
        return dm;
    }

    public void setDm(boolean dm) {
        this.dm = dm;
    }

    public boolean isGt() {
        return gt;
    }

    public void setGt(boolean gt) {
        this.gt = gt;
    }

    public boolean isIp() {
        return ip;
    }

    public void setIp(boolean ip) {
        this.ip = ip;
    }

    public boolean isMes() {
        return mes;
    }

    public void setMes(boolean mes) {
        this.mes = mes;
    }

    public boolean isNc() {
        return nc;
    }

    public void setNc(boolean nc) {
        this.nc = nc;
    }

    public boolean isPs() {
        return ps;
    }

    public void setPs(boolean ps) {
        this.ps = ps;
    }

    public boolean isRi() {
        return ri;
    }

    public void setRi(boolean ri) {
        this.ri = ri;
    }

    public boolean isSfe() {
        return sfe;
    }

    public void setSfe(boolean sfe) {
        this.sfe = sfe;
    }
    
    public boolean isTcm() {
        return tcm;
    }

    public void setTcm(boolean tcm) {
        this.tcm = tcm;
    }

    public boolean isSn() {
        return sn;
    }

    public void setSn(boolean sn) {
        this.sn = sn;
    }

    public boolean isSpc() {
        return spc;
    }

    public void setSpc(boolean spc) {
        this.spc = spc;
    }

    public boolean isSpr() {
        return spr;
    }

    public void setSpr(boolean spr) {
        this.spr = spr;
    }

    public boolean isSr() {
        return sr;
    }

    public void setSr(boolean sr) {
        this.sr = sr;
    }

    public boolean isTi() {
        return ti;
    }

    public void setTi(boolean ti) {
        this.ti = ti;
    }

    public boolean isTm() {
        return tm;
    }

    public void setTm(boolean tm) {
        this.tm = tm;
    }

    public boolean isiDeltek() {
        return iDeltek;
    }

    public void setiDeltek(boolean iDeltek) {
        this.iDeltek = iDeltek;
    }

    public boolean isiGeneric() {
        return iGeneric;
    }

    public void setiGeneric(boolean iGeneric) {
        this.iGeneric = iGeneric;
    }

    public boolean isiInfor() {
        return iInfor;
    }

    public void setiInfor(boolean iInfor) {
        this.iInfor = iInfor;
    }

    public boolean isiManu() {
        return iManu;
    }

    public void setiManu(boolean iManu) {
        this.iManu = iManu;
    }

    public boolean isiMSDAX() {
        return iMSDAX;
    }

    public void setiMSDAX(boolean iMSDAX) {
        this.iMSDAX = iMSDAX;
    }

    public boolean isiOracle() {
        return iOracle;
    }

    public void setiOracle(boolean iOracle) {
        this.iOracle = iOracle;
    }

    public boolean isiSAP() {
        return iSAP;
    }

    public void setiSAP(boolean iSAP) {
        this.iSAP = iSAP;
    }

    public String getVersion() {
        return version;
    }

    public void setVersion(String version) {
        this.version = version;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public boolean isNamedUser() {
        return isNamedUser;
    }

    public void setIsNamedUser(boolean isNamedUser) {
        this.isNamedUser = isNamedUser;
    }

    public long getModuleSet() {
        return moduleSet;
    }

    public void setModuleSet(long moduleSet) {
        this.moduleSet = moduleSet;
    }
    
    public int getOverageDelayInSeconds() {
        return overageDelayInSeconds;
    }

    public void setOverageDelayInSeconds(int overageDelayInSeconds) {
        this.overageDelayInSeconds = overageDelayInSeconds;
    }

    public boolean isSqm() {
        return sqm;
    }

    public void setSqm(boolean sqm) {
        this.sqm = sqm;
    }

    public long getSqmSeats() {
        return sqmSeats;
    }

    public void setSqmSeats(long sqmSeats) {
        this.sqmSeats = sqmSeats;
    }

    public boolean isApq() {
        return apq;
    }

    public void setApq(boolean apq) {
        this.apq = apq;
    }

}
