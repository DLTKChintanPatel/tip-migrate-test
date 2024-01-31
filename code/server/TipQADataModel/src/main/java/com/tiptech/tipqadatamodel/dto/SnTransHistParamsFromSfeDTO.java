// LINT_TAG CC814B53FDAA5995C2A8388A19085416DE45C47E0577E08A856A66F838A45F03
package com.tiptech.tipqadatamodel.dto;

public class SnTransHistParamsFromSfeDTO {
    private String batchNumber;
    private long groupNoteMtsn;
    private long groupNoteAttachGrp;
    private Long mfgPercentageCmplt;

    public SnTransHistParamsFromSfeDTO(String batchNumber, long groupNoteMtsn, long groupNoteAttachGrp) {
        this.batchNumber = batchNumber;
        this.groupNoteMtsn = groupNoteMtsn;
        this.groupNoteAttachGrp = groupNoteAttachGrp;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public long getGroupNoteMtsn() {
        return groupNoteMtsn;
    }

    public void setGroupNoteMtsn(long groupNoteMtsn) {
        this.groupNoteMtsn = groupNoteMtsn;
    }

    public long getGroupNoteAttachGrp() {
        return groupNoteAttachGrp;
    }

    public void setGroupNoteAttachGrp(long groupNoteAttachGrp) {
        this.groupNoteAttachGrp = groupNoteAttachGrp;
    }

    public Long getMfgPercentageCmplt() {
        return mfgPercentageCmplt;
    }

    public void setMfgPercentageCmplt(Long mfgPercentageCmplt) {
        this.mfgPercentageCmplt = mfgPercentageCmplt;
    }
}
