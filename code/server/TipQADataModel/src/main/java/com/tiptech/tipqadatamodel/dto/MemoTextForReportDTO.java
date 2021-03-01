// LINT_TAG 79828D8049D01B9441ADF5B1C32879D1829E15E1D9EFE74C81934175283C43F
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
