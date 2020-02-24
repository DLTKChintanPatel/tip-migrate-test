// LINT_TAG B4DB0D6FD99F7A10376DB352C3D875A89EE80FD58B2BCFC25B1CECCF0657C5E7

package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.annotation.JsonIgnore;
import java.sql.Blob;
import java.sql.Clob;
import java.sql.SQLException;
import javax.persistence.Basic;
import javax.persistence.Column;
import javax.persistence.FetchType;
import javax.persistence.Lob;

public class StgClauseCode extends StgMasterBase {
    private long clauseCodeId;
    private String clauseCode;
    private String clauseDesc;
    private String attachmentFileName;
    private Blob fileAttachment;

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

    public Blob getFileAttachment() {
        return fileAttachment;
    }

    public void setFileAttachment(Blob fileAttachment) {
        this.fileAttachment = fileAttachment;
    }

    
}
