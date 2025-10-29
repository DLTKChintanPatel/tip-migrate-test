// LINT_TAG CE67E1D06F95EF1EAD04DC8569667971C0AF85E3415A93E0C93D4E98989AFFB0
package com.tiptech.tipqadatamodel.dto;

import java.awt.Image;
import java.util.List;

public class CustomReportFieldDTO {
    private long elementId;
    private String label;
    private Image image;
    private String svg;
    private String html;
    private List<String> attachments;
    private List<MemoTextForReportDTO> memoContent;

    public CustomReportFieldDTO() {}

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public Image getImage() {
        return image;
    }

    public void setImage(Image image) {
        this.image = image;
    }

    public String getSvg() {
        return svg;
    }

    public void setSvg(String svg) {
        this.svg = svg;
    }

    public List<String> getAttachments() {
        return attachments;
    }

    public void setAttachments(List<String> attachments) {
        this.attachments = attachments;
    }

    public String getHtml() {
        return html;
    }

    public void setHtml(String html) {
        this.html = html;
    }

    public List<MemoTextForReportDTO> getMemoContent() {
        return memoContent;
    }

    public void setMemoContent(List<MemoTextForReportDTO> memoContent) {
        this.memoContent = memoContent;
    }
}
