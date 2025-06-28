// LINT_TAG 480F4CDF05DEA03BE154C0CCF6ED26110C67DF506F4D7C70775E603664027CA7
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class PieceLevelSerialDTO {
    private String serialNumber;
    private Long pieceSequence;
    private List<PieceLevelSerialDataSegmentDTO> pieceLevelSerialDataSegmentDTOList;

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public Long getPieceSequence() {
        return pieceSequence;
    }

    public void setPieceSequence(Long pieceSequence) {
        this.pieceSequence = pieceSequence;
    }

    public List<PieceLevelSerialDataSegmentDTO> getPieceLevelSerialDataSegmentDTOList() {
        return pieceLevelSerialDataSegmentDTOList;
    }

    public void setPieceLevelSerialDataSegmentDTOList(List<PieceLevelSerialDataSegmentDTO> pieceLevelSerialDataSegmentDTOList) {
        this.pieceLevelSerialDataSegmentDTOList = pieceLevelSerialDataSegmentDTOList;
    }

    @Override
    public String toString() {
        return "PieceLevelSerialDTO{" +
                "serialNumber='" + serialNumber + '\'' +
                ", pieceSequence=" + pieceSequence +
                ", pieceLevelSerialDataSegmentDTOList=" + pieceLevelSerialDataSegmentDTOList +
                '}';
    }
}
