// LINT_TAG 7FE8E5F1C088E820E352D6E76DC54B0BB7F26A725937B515391E0B8E91C3BFB3
package com.tiptech.tipqadatamodel.dto;

import java.awt.image.BufferedImage;
import java.util.List;

public class SpecificInstructionEditorDTO {

    private String text;
    private String htmlTable;
    private BufferedImage image;
    private List<MemoTextForReportDTO> memoTextContent;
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

    public List<MemoTextForReportDTO> getMemoTextContent() {
        return memoTextContent;
    }

    public void setMemoTextContent(List<MemoTextForReportDTO> memoTextContent) {
        this.memoTextContent = memoTextContent;
    }

    @Override
    public String toString() {
        return "SpecificInstructionEditorDTO{" +
                "text='" + text + '\'' +
                ", htmlTable='" + htmlTable + '\'' +
                ", image=" + image +
                ", dataSegmentTypesDTO=" + dataSegmentTypesDTO +
                '}';
    }
}
