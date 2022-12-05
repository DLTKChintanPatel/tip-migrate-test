// LINT_TAG DD88A3B0E6441C98461E6F1092406658257CAE14E85EBAED67F0D4DB15AC363C
package com.tiptech.tipqadatamodel.dto;

public class LowerLevelResponseWithPickListDTO extends LowerLevelResponseDTO {
    private String serialNum;
    private String lotCode;
    private String dateCode;
    private String heatCode;

    public LowerLevelResponseWithPickListDTO(Object[] queryResult ) {
        super(queryResult);
        int index = 93;
        this.serialNum = (String) queryResult[index++];
        this.lotCode = (String) queryResult[index++];
        this.dateCode = (String) queryResult[index++];
        this.heatCode = (String) queryResult[index++];
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    @Override
    public String getLotCode() {
        return lotCode;
    }

    @Override
    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    @Override
    public String getDateCode() {
        return dateCode;
    }

    @Override
    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    @Override
    public String getHeatCode() {
        return heatCode;
    }

    @Override
    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }
}
