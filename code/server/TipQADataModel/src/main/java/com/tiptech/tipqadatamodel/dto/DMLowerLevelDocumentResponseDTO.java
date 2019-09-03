// LINT_TAG 9ACC906D3D95F4FA05F24767EE0C1220C0D8BDDCD4A01E158EF4ECE5C91E5360
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class DMLowerLevelDocumentResponseDTO {
    
    //DMChildDocs
    private long dmChildDocsPk;
    private long dmsn;
    private long childDmsn;
    private String docRev;
    private String childDocRev;
    private String businessUnit;
    private Date dateModified;
    private String whoModified;
    private String reasonModified;
    private long childUseGroup;
    private String ownedByParent;
    
    //DM Released
    private long dmReleasedPk;
    private long dmrsn;
    private String filename;
    private Date dateReleased;
    private String docSuperseded;
    private String revSupersedesPreRev;
    private String factoryCode;
    private String location;
    private String dmReferenceDoc;
    private String documentRevision;
    private String docRevIndex;
    private String documentIdentifier;
    private Long ncsn;
    private String documentStoredAs;
    
    //DMType
    private String alwViewObsDoc;
    private String alwViewExpReviewDateDoc;
    private String alwViewSupersededDoc;
    
    //DMDocumentHist
    private String dmStatus;
    private String filenameSecondary;
    private long dmrsnSecondary;
    private String docTitle;
    private Date docReviewDate;
    
    //GSecToDmType
    private String dmTypeCode;
    
    //AcIdSecgrpRel
    private String securityGroup;
    
    public DMLowerLevelDocumentResponseDTO(Object[] queryResult) {
         
        this.dmsn = ((BigDecimal)queryResult[0]).longValue();
        this.childDmsn = ((BigDecimal)queryResult[1]).longValue();
        this.docRev = (String) queryResult[2];
        this.childDocRev = (String) queryResult[3];
        this.businessUnit = (String) queryResult[4];
        this.dateModified = (Date) queryResult[5];
        this.whoModified = (String) queryResult[6];
        this.reasonModified = (String) queryResult[7];
        this.childUseGroup = ((BigDecimal)queryResult[8]).longValue();
        this.ownedByParent  = (String) queryResult[9];
        this.dmrsn = (BigDecimal)queryResult[10] == null ? 0 : ((BigDecimal)queryResult[10]).longValue();
        this.dateReleased = (Date) queryResult[11];
        this.docSuperseded = (String) queryResult[12];
        this.revSupersedesPreRev = (String) queryResult[13];
        this.factoryCode = (String) queryResult[14];
        this.location = (String) queryResult[15];
        this.dmReferenceDoc = (String) queryResult[16];
        this.documentRevision = (String) queryResult[17];
        this.docRevIndex = (String) queryResult[18];
        this.documentIdentifier = (String) queryResult[19];
        this.ncsn = (BigDecimal)queryResult[20] == null ? 0 : ((BigDecimal)queryResult[20]).longValue();
        this.documentStoredAs = (String) queryResult[21];
        this.alwViewObsDoc = (String) queryResult[22];
        this.alwViewSupersededDoc = (String) queryResult[23];
        this.alwViewExpReviewDateDoc = (String) queryResult[24];
        this.dmStatus = (String) queryResult[25];
        this.filenameSecondary = (String) queryResult[26];
        this.dmrsnSecondary = ((BigDecimal)queryResult[27]).longValue();
        this.docTitle = (String) queryResult[28];
        this.filename = (String) queryResult[29];
        this.docReviewDate = (Date) queryResult[30];
        
    }
   
    public long getDmChildDocsPk() {
        return dmChildDocsPk;
    }

    public void setDmChildDocsPk(long dmChildDocsPk) {
        this.dmChildDocsPk = dmChildDocsPk;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public long getChildDmsn() {
        return childDmsn;
    }

    public void setChildDmsn(long childDmsn) {
        this.childDmsn = childDmsn;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getChildDocRev() {
        return childDocRev;
    }

    public void setChildDocRev(String childDocRev) {
        this.childDocRev = childDocRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getReasonModified() {
        return reasonModified;
    }

    public void setReasonModified(String reasonModified) {
        this.reasonModified = reasonModified;
    }

    public long getChildUseGroup() {
        return childUseGroup;
    }

    public void setChildUseGroup(long childUseGroup) {
        this.childUseGroup = childUseGroup;
    }

    public String getOwnedByParent() {
        return ownedByParent;
    }

    public void setOwnedByParent(String ownedByParent) {
        this.ownedByParent = ownedByParent;
    }

    public long getDmReleasedPk() {
        return dmReleasedPk;
    }

    public void setDmReleasedPk(long dmReleasedPk) {
        this.dmReleasedPk = dmReleasedPk;
    }

    public long getDmrsn() {
        return dmrsn;
    }

    public void setDmrsn(long dmrsn) {
        this.dmrsn = dmrsn;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public Date getDateReleased() {
        return dateReleased;
    }

    public void setDateReleased(Date dateReleased) {
        this.dateReleased = dateReleased;
    }

    public String getDocSuperseded() {
        return docSuperseded;
    }

    public void setDocSuperseded(String docSuperseded) {
        this.docSuperseded = docSuperseded;
    }

    public String getRevSupersedesPreRev() {
        return revSupersedesPreRev;
    }

    public void setRevSupersedesPreRev(String revSupersedesPreRev) {
        this.revSupersedesPreRev = revSupersedesPreRev;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getDmReferenceDoc() {
        return dmReferenceDoc;
    }

    public void setDmReferenceDoc(String dmReferenceDoc) {
        this.dmReferenceDoc = dmReferenceDoc;
    }

    public String getDocumentRevision() {
        return documentRevision;
    }

    public void setDocumentRevision(String documentRevision) {
        this.documentRevision = documentRevision;
    }

    public String getDocRevIndex() {
        return docRevIndex;
    }

    public void setDocRevIndex(String docRevIndex) {
        this.docRevIndex = docRevIndex;
    }

    public String getDocumentIdentifier() {
        return documentIdentifier;
    }

    public void setDocumentIdentifier(String documentIdentifier) {
        this.documentIdentifier = documentIdentifier;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getDocumentStoredAs() {
        return documentStoredAs;
    }

    public void setDocumentStoredAs(String documentStoredAs) {
        this.documentStoredAs = documentStoredAs;
    }

    public String getAlwViewObsDoc() {
        return alwViewObsDoc;
    }

    public void setAlwViewObsDoc(String alwViewObsDoc) {
        this.alwViewObsDoc = alwViewObsDoc;
    }

    public String getAlwViewExpReviewDateDoc() {
        return alwViewExpReviewDateDoc;
    }

    public void setAlwViewExpReviewDateDoc(String alwViewExpReviewDateDoc) {
        this.alwViewExpReviewDateDoc = alwViewExpReviewDateDoc;
    }

    public String getAlwViewSupersededDoc() {
        return alwViewSupersededDoc;
    }

    public void setAlwViewSupersededDoc(String alwViewSupersededDoc) {
        this.alwViewSupersededDoc = alwViewSupersededDoc;
    }

    public String getDmStatus() {
        return dmStatus;
    }

    public void setDmStatus(String dmStatus) {
        this.dmStatus = dmStatus;
    }

    public String getFilenameSecondary() {
        return filenameSecondary;
    }

    public void setFilenameSecondary(String filenameSecondary) {
        this.filenameSecondary = filenameSecondary;
    }

    public long getDmrsnSecondary() {
        return dmrsnSecondary;
    }

    public void setDmrsnSecondary(long dmrsnSecondary) {
        this.dmrsnSecondary = dmrsnSecondary;
    }

    public String getDocTitle() {
        return docTitle;
    }

    public void setDocTitle(String docTitle) {
        this.docTitle = docTitle;
    }

    public Date getDocReviewDate() {
        return docReviewDate;
    }

    public void setDocReviewDate(Date docReviewDate) {
        this.docReviewDate = docReviewDate;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }
    
    
    
}
