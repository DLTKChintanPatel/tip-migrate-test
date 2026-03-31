package com.tiptech.dela.batch;

import java.util.Date;

/**
 * DTO representing a DMS document for batch processing
 *
 * Task 2536144: One-time sync of DMS documents to Vector DB
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
 */
public class DmsDocument {
    private long dmsn;
    private String businessUnit;
    private String docRev;
    private String filename;
    private String docPath;
    private String docTitle;
    private String dmStatus;
    private String deptNumber;
    private String dmCategory;
    private String dmTypeCode;
    private String docAuthor;
    private String owner;
    private Date dateModified;
    private Date dateReleased;
    private String documentStoredAs;
    private long fileSizeBytes;
    private Date revisionDate;
    // JMW-0001.05: project code for project number access control filtering
    private String project;
    // JMW-0002: comma-separated Part Numbers associated with this document via G_DM_ITEM_MASTER_REL (nullable)
    private String partNumbers;
    // JMW-0005: DOC_SUPERSEDED flag — 'Y' if the document is superseded, null/other otherwise
    private String superseded;
    // JMW-0004: DM_DOCUMENT.PROGRAM_CODE — nullable; null means no program code assigned to this doc
    private String programCode;

    // Getters and setters
    public long getDmsn() { return dmsn; }
    public void setDmsn(long dmsn) { this.dmsn = dmsn; }

    public String getBusinessUnit() { return businessUnit; }
    public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }

    public String getDocRev() { return docRev; }
    public void setDocRev(String docRev) { this.docRev = docRev; }

    public String getFilename() { return filename; }
    public void setFilename(String filename) { this.filename = filename; }

    public String getDocPath() { return docPath; }
    public void setDocPath(String docPath) { this.docPath = docPath; }

    public String getDocTitle() { return docTitle; }
    public void setDocTitle(String docTitle) { this.docTitle = docTitle; }

    public String getDmStatus() { return dmStatus; }
    public void setDmStatus(String dmStatus) { this.dmStatus = dmStatus; }

    public String getDeptNumber() { return deptNumber; }
    public void setDeptNumber(String deptNumber) { this.deptNumber = deptNumber; }

    public String getDmCategory() { return dmCategory; }
    public void setDmCategory(String dmCategory) { this.dmCategory = dmCategory; }

    public String getDmTypeCode() { return dmTypeCode; }
    public void setDmTypeCode(String dmTypeCode) { this.dmTypeCode = dmTypeCode; }

    public String getDocAuthor() { return docAuthor; }
    public void setDocAuthor(String docAuthor) { this.docAuthor = docAuthor; }

    public String getOwner() { return owner; }
    public void setOwner(String owner) { this.owner = owner; }

    public Date getDateModified() { return dateModified; }
    public void setDateModified(Date dateModified) { this.dateModified = dateModified; }

    public Date getDateReleased() { return dateReleased; }
    public void setDateReleased(Date dateReleased) { this.dateReleased = dateReleased; }

    public Date getRevisionDate() { return revisionDate; }
    public void setRevisionDate(Date revisionDate) { this.revisionDate = revisionDate; }

    public String getDocumentStoredAs() { return documentStoredAs; }
    public void setDocumentStoredAs(String documentStoredAs) { this.documentStoredAs = documentStoredAs; }

    public long getFileSizeBytes() { return fileSizeBytes; }
    public void setFileSizeBytes(long fileSizeBytes) { this.fileSizeBytes = fileSizeBytes; }

    public String getProject() { return project; }
    public void setProject(String project) { this.project = project; }

    public String getPartNumbers() { return partNumbers; }
    public void setPartNumbers(String partNumbers) { this.partNumbers = partNumbers; }

    public String getSuperseded() { return superseded; }
    public void setSuperseded(String superseded) { this.superseded = superseded; }

    public String getProgramCode() { return programCode; }
    public void setProgramCode(String programCode) { this.programCode = programCode; }
}
