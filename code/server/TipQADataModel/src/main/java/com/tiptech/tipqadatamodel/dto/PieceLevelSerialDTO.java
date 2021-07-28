// LINT_TAG CA47E897310EE8024A99586F439D778E40F486D40C4E77513214033079F7CC7D
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class PieceLevelSerialDTO {
    private String serialNumber;
    private List<PieceLevelSerialDataSegmentDTO> pieceLevelSerialDataSegmentDTOList;

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public List<PieceLevelSerialDataSegmentDTO> getPieceLevelSerialDataSegmentDTOList() {
        return pieceLevelSerialDataSegmentDTOList;
    }

    public void setPieceLevelSerialDataSegmentDTOList(List<PieceLevelSerialDataSegmentDTO> pieceLevelSerialDataSegmentDTOList) {
        this.pieceLevelSerialDataSegmentDTOList = pieceLevelSerialDataSegmentDTOList;
    }
}
