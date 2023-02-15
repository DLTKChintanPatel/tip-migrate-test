// LINT_TAG 3CDA8C99167BC09B455CB82FEA8A3853168EF4DB9085989B841AAF7804573EA2
package com.tiptech.tipqadatamodel.dto;


import java.util.List;

public class OperationNotesSubDTO {

    private String operationNotes;
    private List<String> attachmentFileNameList;

    public OperationNotesSubDTO() {
    }

    public String getOperationNotes() {
        return operationNotes;
    }

    public void setOperationNotes(String operationNotes) {
        this.operationNotes = operationNotes;
    }

    public List<String> getAttachmentFileNameList() {
        return attachmentFileNameList;
    }

    public void setAttachmentFileNameList(List<String> attachmentFileNameList) {
        this.attachmentFileNameList = attachmentFileNameList;
    }
}
