// LINT_TAG D64C3DE258BBB495E3994D2E18087137F3195726A0C6DFC78C65A336DE5A1DA9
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

    public String getBatchLotCode() {
        return batchLotCode;
    }

    public void setBatchLotCode(String batchLotCode) {
        this.batchLotCode = batchLotCode;
    }

    public String getPickListDateCode() {
        return pickListDateCode;
    }

    public void setPickListDateCode(String pickListDateCode) {
        this.pickListDateCode = pickListDateCode;
    }

    public String getPickListHeatCode() {
        return pickListHeatCode;
    }

    public void setPickListHeatCode(String pickListHeatCode) {
        this.pickListHeatCode = pickListHeatCode;
    }
}
