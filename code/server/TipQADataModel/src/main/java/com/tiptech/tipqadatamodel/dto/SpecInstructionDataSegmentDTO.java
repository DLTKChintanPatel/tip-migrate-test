// LINT_TAG D4CD1C8F5BCEE3BEFE7D6EE9C3BF09362C28CAB7E596C561F3B20C021FB23BE0
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;

import java.util.List;

public class SpecInstructionDataSegmentDTO {
    private List<SnSpecInstructions> specInstructionList;

    private boolean hasDataSegment;

    public List<SnSpecInstructions> getSpecInstructionList() {
        return specInstructionList;
    }

    public void setSpecInstructionList(List<SnSpecInstructions> specInstructionList) {
        this.specInstructionList = specInstructionList;
    }

    public boolean isHasDataSegment() {
        return hasDataSegment;
    }

    public void setHasDataSegment(boolean hasDataSegment) {
        this.hasDataSegment = hasDataSegment;
    }
}
