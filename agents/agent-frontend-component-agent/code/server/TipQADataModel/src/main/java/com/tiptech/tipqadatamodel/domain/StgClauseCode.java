// LINT_TAG 51C89B27462DAD327683E03B7E24036042C81D624D2DAFAA91A48E69E9A03980

package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.annotation.JsonIgnore;
import java.sql.Blob;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Arrays;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import javax.sql.rowset.serial.SerialBlob;

public class StgClauseCode extends StgMasterBase {
    private long clauseCodeId;
    private String clauseCode;
    private String clauseDesc;
    private String attachmentFileName;


    private byte[] fileAttachment;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "FILE_ATTACHMENT", columnDefinition = "BLOB", nullable = true)
    private Blob fileAttachmentBlob;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CLAUSE_TEXT", columnDefinition = "CLOB", nullable = true)
    private Clob clauseTextClob;

    // Non-DB field
    private String clauseText;
    
    public long getClauseCodeId() {
      return clauseCodeId;
    }

    public void setClauseCodeId(long clauseCodeId) {
      this.clauseCodeId = clauseCodeId;
    }

    public String getClauseCode() {
      return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
      this.clauseCode = clauseCode;
    }

    public String getClauseDesc() {
      return clauseDesc;
    }

    public void setClauseDesc(String clauseDesc) {
      this.clauseDesc = clauseDesc;
    }

    public String getAttachmentFileName() {
      return attachmentFileName;
    }

    public void setAttachmentFileName(String attachmentFileName) {
      this.attachmentFileName = attachmentFileName;
    }

    public Clob getClauseTextClob() {
        return clauseTextClob;
    }

    public void setClauseTextClob(Clob clauseTextClob) throws SQLException {
        this.clauseTextClob = clauseTextClob;
        this.clauseText = clobToString(clauseTextClob);
    }

    public String getClauseText() {
        return clauseText;
    }

    public void setClauseText(String clauseText) throws SQLException {
        this.clauseText = clauseText;
        this.clauseTextClob = stringToClob(clauseText);
    }

    public byte[] getFileAttachment() {
        return fileAttachment;
    }

    public void setFileAttachment(byte[] fileAttachment) throws SQLException {
        if (fileAttachment != null) {
            this.fileAttachment = fileAttachment;
            this.fileAttachmentBlob = new SerialBlob(fileAttachment);
        }
    }

    public Blob getFileAttachmentBlob() {
        return fileAttachmentBlob;
    }

    public void setFileAttachmentBlob(Blob fileAttachmentBlob) throws SQLException {
        if (fileAttachmentBlob == null || fileAttachmentBlob.length() == 0) {
            this.fileAttachmentBlob = null;
        } else {
            this.fileAttachment = fileAttachmentBlob.getBytes(1, (int) fileAttachmentBlob.length());
            this.fileAttachmentBlob = fileAttachmentBlob;
        }
    }

    @Override
    public String toString() {
        return "StgClauseCode{" +
                "clauseCodeId=" + clauseCodeId +
                ", clauseCode='" + clauseCode + '\'' +
                ", clauseDesc='" + clauseDesc + '\'' +
                ", attachmentFileName='" + attachmentFileName + '\'' +
                ", fileAttachment=" + Arrays.toString(fileAttachment) +
                ", fileAttachmentBlob=" + fileAttachmentBlob +
                ", clauseTextClob=" + clauseTextClob +
                ", clauseText='" + clauseText + '\'' +
                '}';
    }
}

