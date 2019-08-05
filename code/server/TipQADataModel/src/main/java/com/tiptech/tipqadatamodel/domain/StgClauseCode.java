// LINT_TAG 809195C507722FA17C7496975028DD5CD628F19E44C5654E0FFCCF79147AE99F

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
