// LINT_TAG DF8EDA391FBFF3F0AE48CC5BE2C5F7C453D939559D16F317770C58DC577B3496
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import static java.util.Objects.isNull;

/**
 *
 * @author jmc
 */
public class DmDocumentSaveRequestDTO {

    private Long dmrsn;
    private Long dmsn;
    private String filename;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date dateModified;
    private byte[] document;
    private String businessUnit;
    private String supplier;
    private String siteCode;
    private String docRev;
    private String dmStatus;
    private String docAuthor;
    private String owner;
    private String dmCategory;
    private String deptNumber;
    private String dmTypeCode;
    private String poNumber;
    private Long poLine;
    private Long releaseNum;
    private String receiverNum;
    private String docTitle;
    private String documentIdentifier;
    private String documentRevision;
    private String dmReferenceDoc;

    public DmDocumentSaveRequestDTO () {
    }

    public long getDmrsn () {
        return dmrsn;
    }

    public void setDmrsn ( long dmrsn ) {
        this.dmrsn = dmrsn;
    }

    public long getDmsn () {
        return dmsn;
    }

    public void setDmsn ( long dmsn ) {
        this.dmsn = dmsn;
    }

    public String getFilename () {
        return filename;
    }

    public void setFilename ( String filename ) {
        this.filename = filename;
    }

    public Date getDateModified () {
        return dateModified;
    }

    public void setDateModified ( Date dateModified ) {
        this.dateModified = dateModified;
    }

    public byte[] getDocument () {
        return document;
    }

    public void setDocument ( byte[] document ) {
        this.document = document;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public String getSupplier () {
        return supplier;
    }

    public void setSupplier ( String supplier ) {
        this.supplier = supplier;
    }

    public String getSiteCode () {
        return siteCode;
    }

    public void setSiteCode ( String siteCode ) {
        this.siteCode = siteCode;
    }

    public String getDocRev () {
        return docRev;
    }

    public void setDocRev ( String docRev ) {
        this.docRev = docRev;
    }

    public String getDmStatus () {
        return dmStatus;
    }

    public void setDmStatus ( String dmStatus ) {
        this.dmStatus = dmStatus;
    }

    public String getDocAuthor () {
        return docAuthor;
    }

    public void setDocAuthor ( String docAuthor ) {
        this.docAuthor = docAuthor;
    }

    public String getOwner () {
        return owner;
    }

    public void setOwner ( String owner ) {
        this.owner = owner;
    }

    public String getDmCategory () {
        return dmCategory;
    }

    public void setDmCategory ( String dmCategory ) {
        this.dmCategory = dmCategory;
    }

    public String getDeptNumber () {
        return deptNumber;
    }

    public void setDeptNumber ( String deptNumber ) {
        this.deptNumber = deptNumber;
    }

    public String getDmTypeCode () {
        return dmTypeCode;
    }

    public void setDmTypeCode ( String dmTypeCode ) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getPoNumber () {
        return poNumber;
    }

    public void setPoNumber ( String poNumber ) {
        this.poNumber = poNumber;
    }

    public Long getPoLine () {
        return poLine;
    }

    public void setPoLine ( Long poLine ) {
        this.poLine = poLine;
    }

    public Long getReleaseNum () {
        return releaseNum;
    }

    public void setReleaseNum ( Long releaseNum ) {
        this.releaseNum = releaseNum;
    }

    public String getReceiverNum () {
        return receiverNum;
    }

    public void setReceiverNum ( String receiverNum ) {
        this.receiverNum = receiverNum;
    }

    public String getDocTitle () {
        return docTitle;
    }

    public void setDocTitle ( String docTitle ) {
        this.docTitle = docTitle;
    }

    public String getDocumentIdentifier () {
        return documentIdentifier;
    }

    public void setDocumentIdentifier ( String documentIdentifier ) {
        this.documentIdentifier = documentIdentifier;
    }

    public String getDocumentRevision () {
        return documentRevision;
    }

    public void setDocumentRevision ( String documentRevision ) {
        this.documentRevision = documentRevision;
    }

    public String getDmReferenceDoc () {
        return dmReferenceDoc;
    }

    public void setDmReferenceDoc ( String dmReferenceDoc ) {
        this.dmReferenceDoc = dmReferenceDoc;
    }

    public boolean validate () throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if ( this.getBusinessUnit() == null || this.getSiteCode() == null || this.getSupplier() == null || isNull( this.getDmsn() ) || this.getDmsn() == 0 ) {
            String message = "DM Document Save request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSite Code : " + getSiteCode()
                    + ":\nSupplier : " + getSupplier();
            throw new IllegalArgumentException( message );
        }
        result = true;

        return result;
    }

}
