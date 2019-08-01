// LINT_TAG B4DB0D6FD99F7A10376DB352C3D875A89EE80FD58B2BCFC25B1CECCF0657C5E7

package com.tiptech.tipqadatamodel.domain;


import java.sql.Blob;
import java.sql.Clob;

public class StgClauseCode extends StgMasterBase {
    private long clauseCodeId;
    private String clauseCode;
    private String clauseDesc;
    private Clob clauseText;
    private String attachmentFileName;
    private Blob fileAttachment;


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

    public Clob getClauseText() {
        return clauseText;
    }

    public void setClauseText(Clob clauseText) {
        this.clauseText = clauseText;
    }

    public String getAttachmentFileName() {
      return attachmentFileName;
    }

    public void setAttachmentFileName(String attachmentFileName) {
      this.attachmentFileName = attachmentFileName;
    }

    public Blob getFileAttachment() {
        return fileAttachment;
    }

    public void setFileAttachment(Blob fileAttachment) {
        this.fileAttachment = fileAttachment;
    }
}
