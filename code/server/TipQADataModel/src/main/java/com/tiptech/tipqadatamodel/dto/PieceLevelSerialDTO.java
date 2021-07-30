// LINT_TAG 78B06FFA62DC641BC4F7B2ED5DDF6BF2A29A6BEFBE4F0A10C5E7830A2E9B2E19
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
}
