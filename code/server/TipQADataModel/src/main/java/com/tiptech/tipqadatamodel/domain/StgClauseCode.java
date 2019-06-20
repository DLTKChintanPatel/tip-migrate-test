// LINT_TAG 9D7DB68E4001A513B3553AE641EBB5997E5799504FCA24A5313D76076467613D

package com.tiptech.tipqadatamodel.domain;


import java.sql.Blob;

public class StgClauseCode extends StgMasterBase {
    private long clauseCodeId;
    private String clauseCode;
    private String clauseDesc;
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
