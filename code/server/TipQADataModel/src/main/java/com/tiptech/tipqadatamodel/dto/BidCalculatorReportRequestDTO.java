package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

public class BidCalculatorReportRequestDTO {

    private List<BidCalculatorDTO> bidCalculatorList;
    private String partNumber;
    private String commodityCode;

    public List<BidCalculatorDTO> getBidCalculatorList() {
        return bidCalculatorList;
    }

    public void setBidCalculatorList(List<BidCalculatorDTO> bidCalculatorList) {
        this.bidCalculatorList = bidCalculatorList;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }
}
