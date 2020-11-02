// LINT_TAG 801D40BD683A56DF6B783D5BE52B172729D359A23BC2B10F3FF469F3690A0D58

package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class SFELowerLevelTransactMaterialGridDataResponseDTO extends BaseDTO {
    List<SnTransactMaterialGridDataDTO> snTransactMaterialGridDataList;
    List<GLotTransactMaterialGridDataDTO> gLotTransactMaterialGridDataList;
    List<WoPickListTransactMaterialGridDataDTO> woPickListTransactMaterialGridDataList;
    
    public SFELowerLevelTransactMaterialGridDataResponseDTO() {
    }

    public List<SnTransactMaterialGridDataDTO> getSnTransactMaterialGridDataList() {
        return snTransactMaterialGridDataList;
    }

    public void setSnTransactMaterialGridDataList(List<SnTransactMaterialGridDataDTO> snTransactMaterialGridDataList) {
        this.snTransactMaterialGridDataList = snTransactMaterialGridDataList;
    }

    public List<GLotTransactMaterialGridDataDTO> getgLotTransactMaterialGridDataList() {
        return gLotTransactMaterialGridDataList;
    }

    public void setgLotTransactMaterialGridDataList(List<GLotTransactMaterialGridDataDTO> gLotTransactMaterialGridDataList) {
        this.gLotTransactMaterialGridDataList = gLotTransactMaterialGridDataList;
    }

    public List<WoPickListTransactMaterialGridDataDTO> getWoPickListTransactMaterialGridDataList() {
        return woPickListTransactMaterialGridDataList;
    }

    public void setWoPickListTransactMaterialGridDataList(List<WoPickListTransactMaterialGridDataDTO> woPickListTransactMaterialGridDataList) {
        this.woPickListTransactMaterialGridDataList = woPickListTransactMaterialGridDataList;
    }
}
