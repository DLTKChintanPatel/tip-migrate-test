// LINT_TAG 1E7C26A6F3083F0B38A18CD4281E42D02C300069434A1E74758B40627E0660A0
package com.tiptech.tipqadatamodel.dto;

public class DmCreateAttachmentWithoutContentDTO extends BaseDTO {
    private String filename;
    private String businessUnit;
    private String documentStoredAs;
    private String docAuthor;
    private String owner;
    private String autoFillTitle;
    private String autoSaveDoc;
    private String autoProcessFromWe;
    private String autoReleaseDoc;
    private Long dmrsn;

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

    public Long getDmrsn() {
        return dmrsn;
    }

    public void setDmrsn(Long dmrsn) {
        this.dmrsn = dmrsn;
    }
}
