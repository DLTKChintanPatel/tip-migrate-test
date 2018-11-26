// LINT_TAG 129B677B975A7BA6D5599910AB5CC49B3C87C68FB7E3F987D63936EF1C5FEDDB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Ryali
 */
public class GEscalationDocumentToKeyword extends DomainBase {


     private long dmDocumentToKeywordPk;
     private long dmsn;
     private String keyword;
     private String businessUnit;

    public GEscalationDocumentToKeyword() {
    }

    public GEscalationDocumentToKeyword(long dmDocumentToKeywordPk, long dmsn, String keyword, String businessUnit) {
       this.dmDocumentToKeywordPk = dmDocumentToKeywordPk;
       this.dmsn = dmsn;
       this.keyword = keyword;
       this.businessUnit = businessUnit;
    }
   
    public long getDmDocumentToKeywordPk() {
        return this.dmDocumentToKeywordPk;
    }
    
    public void setDmDocumentToKeywordPk(long dmDocumentToKeywordPk) {
        this.dmDocumentToKeywordPk = dmDocumentToKeywordPk;
    }
    public long getDmsn() {
        return this.dmsn;
    }
    
    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }
    public String getKeyword() {
        return this.keyword;
    }
    
    public void setKeyword(String keyword) {
        this.keyword = keyword;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
