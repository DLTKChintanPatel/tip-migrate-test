// LINT_TAG AAC863310434A3F73044543C5403A1EDA5A0D5B0209C04AD3041FC938DBCC9C9
package com.tiptech.tipqadatamodel.dto;

import java.awt.image.BufferedImage;

public class MemoTextForReportDTO {
    private String text;
    private String htmlTable;
    private BufferedImage image;
    private Long customElementId;

    public MemoTextForReportDTO() {

    }

    public MemoTextForReportDTO(BufferedImage image) {
        this.image = image;
    }

    public MemoTextForReportDTO(String text) {
        this.text = text;
    }
    public MemoTextForReportDTO(Long customElementId) {
        this.customElementId = customElementId;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public String getHtmlTable() {
        return htmlTable;
    }

    public void setHtmlTable(String htmlTable) {
        this.htmlTable = htmlTable;
    }

    public BufferedImage getImage() {
        return image;
    }

    public void setImage(BufferedImage image) {
        this.image = image;
    }

    public Long getCustomElementId() {
        return customElementId;
    }

    public void setCustomElementId(Long customElementId) {
        this.customElementId = customElementId;
    }
}
