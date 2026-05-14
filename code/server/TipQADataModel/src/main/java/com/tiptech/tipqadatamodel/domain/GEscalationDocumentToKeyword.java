// LINT_TAG 84AA4EF46554D30B7ED98447C2E219390F3217DBEF8A79B5E8231166465DAD98
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Ryali
 */
@Entity
@Table(name = "DM_DOCUMENT_TO_KEYWORD")
public class GEscalationDocumentToKeyword extends DomainBase {


     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "DM_DOCUMENT_TO_KEYWORD_PK")
     private long dmDocumentToKeywordPk;
     @Column(name = "DMSN", nullable = false)
     private long dmsn;
     @Column(name = "KEYWORD", nullable = false, length = 30)
     private String keyword;
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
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