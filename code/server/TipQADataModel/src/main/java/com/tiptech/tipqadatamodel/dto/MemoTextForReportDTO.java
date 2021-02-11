// LINT_TAG 4401C87EB6DD4D83117F7D51B525ED345DACDBAC8BAF3F563AAECE140025E5C0
package com.tiptech.tipqadatamodel.dto;

import java.awt.image.BufferedImage;

public class MemoTextForReportDTO {
    private String text;
    private BufferedImage image;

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
}
