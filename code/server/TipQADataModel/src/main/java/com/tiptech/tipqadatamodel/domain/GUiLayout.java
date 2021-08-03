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

/**
 *
 * @author Dhaivat
 */
public class GUiLayout extends DomainBase{
    
    private String screenName;
    private String typeCode;
    private long typeRev;
    private String businessUnit;
    private Clob layout;

    
    public GUiLayout() {
    }

    public GUiLayout(Session session, Object[] obj) {
        int i = 0;
        this.screenName = (String) obj[i++];
        this.typeCode = (String) obj[i++];
        this.businessUnit = (String) obj[i++];
        this.layout = org.hibernate.Hibernate.getLobCreator(session).createClob((String) obj[i++]);
        this.typeRev = ((BigDecimal) obj[i]).longValue();
    }
    
    public GUiLayout(String screenName, String typeCode, long typeRev, String businessUnit, Clob layout) {
       this.screenName = screenName;
       this.typeCode = typeCode;
       this.typeRev = typeRev;
       this.businessUnit = businessUnit;
       this.layout = layout;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
    }
    
}
