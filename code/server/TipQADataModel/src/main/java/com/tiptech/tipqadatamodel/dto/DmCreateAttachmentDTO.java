// LINT_TAG B7FE681C143CC278EB3D829A2EAB8FB685F9E188DF0717F4842156864ACB094B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class DmCreateAttachmentDTO {
    private String filename;
    private String businessUnit;
    private String documentStoredAs;
    private String docAuthor;
    private String owner;
    private String autoFillTitle;
    private String autoSaveDoc;
    private String autoProcessFromWe;
    private String autoReleaseDoc;
    private byte[] document;

    public byte[] getDocument() {
        return document;
    }

    public void setDocument(byte[] document) {
        this.document = document;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDocumentStoredAs() {
        return documentStoredAs;
    }

    public void setDocumentStoredAs(String documentStoredAs) {
        this.documentStoredAs = documentStoredAs;
    }

    public String getDocAuthor() {
        return docAuthor;
    }

    public void setDocAuthor(String docAuthor) {
        this.docAuthor = docAuthor;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getAutoFillTitle() {
        return autoFillTitle;
    }

    public void setAutoFillTitle(String autoFillTitle) {
        this.autoFillTitle = autoFillTitle;
    }

    public String getAutoSaveDoc() {
        return autoSaveDoc;
    }

    public void setAutoSaveDoc(String autoSaveDoc) {
        this.autoSaveDoc = autoSaveDoc;
    }

    public String getAutoProcessFromWe() {
        return autoProcessFromWe;
    }

    public void setAutoProcessFromWe(String autoProcessFromWe) {
        this.autoProcessFromWe = autoProcessFromWe;
    }

    public String getAutoReleaseDoc() {
        return autoReleaseDoc;
    }

    public void setAutoReleaseDoc(String autoReleaseDoc) {
        this.autoReleaseDoc = autoReleaseDoc;
    }
}
