// LINT_TAG F33C38A9F26484D59C519F395931D32ACD0B47512EF8BBCEB375E30132E63A77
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
