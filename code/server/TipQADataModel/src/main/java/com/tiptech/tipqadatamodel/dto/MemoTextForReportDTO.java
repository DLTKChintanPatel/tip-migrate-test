// LINT_TAG 2024F3F238F4847EBDB0C4C5DACBBC38BF8FC0F12CDA1B38C2745BEDC9D35A6B
package com.tiptech.tipqadatamodel.dto;

import java.awt.image.BufferedImage;

public class MemoTextForReportDTO {
    private String text;
    private BufferedImage image;
    private Long customeElementId;

    public MemoTextForReportDTO() {

    }

    public MemoTextForReportDTO(BufferedImage image) {
        this.image = image;
    }

    public MemoTextForReportDTO(String text) {
        this.text = text;
    }
    public MemoTextForReportDTO(Long customElementId) {
        this.customeElementId = customElementId;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public BufferedImage getImage() {
        return image;
    }

    public void setImage(BufferedImage image) {
        this.image = image;
    }

    public Long getCustomeElementId() {
        return customeElementId;
    }

    public void setCustomeElementId(Long customeElementId) {
        this.customeElementId = customeElementId;
    }
}
