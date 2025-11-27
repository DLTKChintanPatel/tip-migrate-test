// LINT_TAG 6C6DA560C8079BAF23375933A4F5409C25F16880907DCC515C64CDC3FB164A3D
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class TextBoxAndAttachmentTypeDTO extends DataSegmentTypeCommonDTO{
    private String textBoxValue;
	private String textBoxLabel;
	private List<MemoTextForReportDTO> memoTextContent;
	private List<String> fileNames;
	private boolean showAttachmentsBool;

    public String getTextBoxValue() {
        return textBoxValue;
    }

    public void setTextBoxValue(String textBoxValue) {
        this.textBoxValue = textBoxValue;
    }

    public String getTextBoxLabel() {
        return textBoxLabel;
    }

    public void setTextBoxLabel(String textBoxLabel) {
        this.textBoxLabel = textBoxLabel;
    }

    public List<String> getFileNames() {
        return fileNames;
    }

    public void setFileNames(List<String> fileNames) {
        this.fileNames = fileNames;
    }

    public boolean isShowAttachmentsBool() {
        return showAttachmentsBool;
    }

    public void setShowAttachmentsBool(boolean showAttachmentsBool) {
        this.showAttachmentsBool = showAttachmentsBool;
    }

    public List<MemoTextForReportDTO> getMemoTextContent() {
        return memoTextContent;
    }

    public void setMemoTextContent(List<MemoTextForReportDTO> memoTextContent) {
        this.memoTextContent = memoTextContent;
    }
}
