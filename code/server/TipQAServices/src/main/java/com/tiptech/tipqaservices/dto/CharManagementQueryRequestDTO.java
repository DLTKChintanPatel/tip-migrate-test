// LINT_TAG AAC1B1815B76064EECCE10D799AF0247C24959DDBF686E45E9D3A8D5ED299720
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CharManagementQueryRequestDTO extends BaseRequestDTO {
    private String drawingNo;
    private String drawingRev;
    private String partNumber;
    private String rStatas;

    public String getDrawingNo() {
        return drawingNo;
    }

    public void setDrawingNo(String drawingNo) {
        this.drawingNo = drawingNo;
    }

    public String getDrawingRev() {
        return drawingRev;
    }

    public void setDrawingRev(String drawingRev) {
        this.drawingRev = drawingRev;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getrStatas() {
        return rStatas;
    }

    public void setrStatas(String rStatas) {
        this.rStatas = rStatas;
    }
}
