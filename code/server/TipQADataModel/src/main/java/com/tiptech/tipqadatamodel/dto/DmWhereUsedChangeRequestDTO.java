package com.tiptech.tipqadatamodel.dto;

public class DmWhereUsedChangeRequestDTO extends BaseRequestDTO {
    private String moduleType;
    private String seqSuppNum;
    private String prevSeqSuppNum;
    private String partAssetNum;

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getSeqSuppNum() {
        return seqSuppNum;
    }

    public void setSeqSuppNum(String seqSuppNum) {
        this.seqSuppNum = seqSuppNum;
    }

    public String getPrevSeqSuppNum() {
        return prevSeqSuppNum;
    }

    public void setPrevSeqSuppNum(String prevSeqSuppNum) {
        this.prevSeqSuppNum = prevSeqSuppNum;
    }

    public String getPartAssetNum() {
        return partAssetNum;
    }

    public void setPartAssetNum(String partAssetNum) {
        this.partAssetNum = partAssetNum;
    }
}
