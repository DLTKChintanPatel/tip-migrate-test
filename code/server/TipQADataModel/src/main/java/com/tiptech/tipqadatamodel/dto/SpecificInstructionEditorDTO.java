// LINT_TAG 72C599E5F88E06D100F90C74B6DAFEEBDB2713816BE8AF42472AB6D8990847BC
package com.tiptech.tipqadatamodel.dto;

import java.awt.image.BufferedImage;
import java.util.List;

public class SpecificInstructionEditorDTO {

    private String text;
    private String htmlTable;
    private BufferedImage image;
    private List<DataSegmentTypeReportDTO> dataSegmentTypesDTO;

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

    public String getHtmlTable() {
        return htmlTable;
    }

    public void setHtmlTable(String htmlTable) {
        this.htmlTable = htmlTable;
    }

    public List<DataSegmentTypeReportDTO> getDataSegmentTypesDTO() {
        return dataSegmentTypesDTO;
    }

    public void setDataSegmentTypesDTO(List<DataSegmentTypeReportDTO> dataSegmentTypesDTO) {
        this.dataSegmentTypesDTO = dataSegmentTypesDTO;
    }
}
