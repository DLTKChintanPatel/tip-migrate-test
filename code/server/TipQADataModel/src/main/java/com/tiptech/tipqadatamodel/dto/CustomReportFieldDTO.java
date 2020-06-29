// LINT_TAG DA645003BC8819E2D13C1F4DFCFF3E1615B59A33F887CEFAF6D0584689B5A019
package com.tiptech.tipqadatamodel.dto;
package com.tiptech.tipqaservices.dto;

import java.awt.Image;
import java.util.List;

public class CustomReportFieldDTO {
    private long elementId;
    private String label;
    private Image image;
    private String svg;
    private String html;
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

    public String getHtml() {
        return html;
    }

    public void setHtml(String html) {
        this.html = html;
    }
}
