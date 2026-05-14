// LINT_TAG 38ED1B995CEFF2C47D17D49D8E65C031EEB51D98B5482B51493E6910D6C2E48F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import org.hibernate.Session;

import java.math.BigDecimal;
import java.sql.Clob;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Dhaivat
 */
@Entity
@Table(name = "G_UI_LAYOUT")
public class GUiLayout extends DomainBase{

    @EmbeddedId
    private GUiLayoutId gUiLayoutId;
    @Transient
    private String screenName;
    @Transient
    private String typeCode;
    @Transient
    private long typeRev;
    @Transient
    private String businessUnit;
    @Lob
    @Column(name = "LAYOUT", nullable = false)
    private Clob layout;

    
    public GUiLayout() {
        this.gUiLayoutId = new GUiLayoutId();
    }

    public GUiLayout(Session session, Object[] obj) {
        if(this.gUiLayoutId == null){
            this.gUiLayoutId = new GUiLayoutId();
        }
        int i = 0;
        this.screenName = (String) obj[i++];
        this.typeCode = (String) obj[i++];
        this.businessUnit = (String) obj[i++];
        if(obj[i] instanceof java.sql.Clob) {
            Clob clob = (Clob) obj[i++];
            this.layout = clob;
        }else {
            this.layout = session.getLobHelper().createClob((String) obj[i++]);
        }
        this.typeRev = ((BigDecimal) obj[i]).longValue();
        this.gUiLayoutId.setScreenName(this.screenName);
        this.gUiLayoutId.setTypeRev(this.typeRev);
        this.gUiLayoutId.setTypeCode(this.typeCode);
        this.gUiLayoutId.setBusinessUnit(this.businessUnit);
    }
    
    public GUiLayout(String screenName, String typeCode, long typeRev, String businessUnit, Clob layout) {
       this.screenName = screenName;
       this.typeCode = typeCode;
       this.typeRev = typeRev;
       this.businessUnit = businessUnit;
       this.layout = layout;
       this.gUiLayoutId = new GUiLayoutId();
       this.gUiLayoutId.setScreenName(screenName);
       this.gUiLayoutId.setTypeRev(typeRev);
       this.gUiLayoutId.setTypeCode(typeCode);
       this.gUiLayoutId.setBusinessUnit(businessUnit);
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
        this.gUiLayoutId.setScreenName(screenName);
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
        this.gUiLayoutId.setTypeCode(typeCode);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.gUiLayoutId.setBusinessUnit(businessUnit);
    }

    public Clob getLayout() {
        return layout;
    }

    public void setLayout(Clob layout) {
        this.layout = layout;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
        this.gUiLayoutId.setTypeRev(typeRev);
    }

    public GUiLayoutId getgUiLayoutId() {
        return gUiLayoutId;
    }

    public void setgUiLayoutId(GUiLayoutId gUiLayoutId) {
        this.gUiLayoutId = gUiLayoutId;
        this.screenName = gUiLayoutId.getScreenName();
        this.typeCode = gUiLayoutId.getTypeCode();
        this.typeRev = gUiLayoutId.getTypeRev();
        this.businessUnit = gUiLayoutId.getBusinessUnit();
    }
}