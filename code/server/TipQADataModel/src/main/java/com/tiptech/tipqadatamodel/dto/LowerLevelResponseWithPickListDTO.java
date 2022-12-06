// LINT_TAG 82883F7E81479712083C8F3058B3822E723AC28BD28DD2A3B226125BAE5FCDB
package com.tiptech.tipqadatamodel.dto;

public class LowerLevelResponseWithPickListDTO extends LowerLevelResponseDTO {
    private String serialNum;
    private String batchLotCode;
    private String pickListDateCode;
    private String pickListHeatCode;

    public LowerLevelResponseWithPickListDTO(Object[] queryResult ) {
        super(queryResult);
        int index = 93;
        this.serialNum = (String) queryResult[index++];
        this.batchLotCode = (String) queryResult[index++];
        this.pickListDateCode = (String) queryResult[index++];
        this.pickListHeatCode = (String) queryResult[index++];
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    @Override
    public String getBatchLotCode() {
        return batchLotCode;
    }

    @Override
    public void setBatchLotCode(String batchLotCode) {
        this.batchLotCode = batchLotCode;
    }

    @Override
    public String getPickListDateCode() {
        return pickListDateCode;
    }

    @Override
    public void setPickListDateCode(String pickListDateCode) {
        this.pickListDateCode = pickListDateCode;
    }

    @Override
    public String getPickListHeatCode() {
        return pickListHeatCode;
    }

    @Override
    public void setPickListHeatCode(String pickListHeatCode) {
        this.pickListHeatCode = pickListHeatCode;
    }
}
