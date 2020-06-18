// LINT_TAG 4438D4C4010B1E4A36BDAA39B37E3C1ECFF709E265C906E685151A913E76031C
package com.tiptech.tipqaservices.dto;

import java.awt.Image;
import java.util.List;

public class CustomReportFieldDTO {
    private long elementId;
    private String label;
    private Image image;
    private String svg;
    private List<String> attachments;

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
}
