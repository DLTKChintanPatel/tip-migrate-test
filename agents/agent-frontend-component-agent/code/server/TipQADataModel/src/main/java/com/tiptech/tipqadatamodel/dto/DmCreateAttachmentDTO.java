// LINT_TAG 9E9282AFE81F12D8D394B26442687F98D1CA81A742F1108A6777FA85165A6CC3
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

    public DmCreateAttachmentDTO() {
    }

    public DmCreateAttachmentDTO(String filename, String businessUnit, String documentStoredAs, byte[] document) {
        this.filename = filename;
        this.businessUnit = businessUnit;
        this.documentStoredAs = documentStoredAs;
        this.document = document;
    }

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
