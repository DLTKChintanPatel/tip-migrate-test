// LINT_TAG 763ACD30518EDE840C1F924F976C2AE8DE2B06519310E06F608BE5D998DA8CB6
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class NcTraceableHistoryRequestDTO extends BaseRequestDTO {
    private String partNumber;
    private List<String> sn;
    private List<String> lotCode;
    private List<String> dateCode;
    private List<String> heatCode;
    private List<String> traceCode;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public List<String> getSn() {
        return sn;
    }

    public void setSn(List<String> sn) {
        this.sn = sn;
    }

    public List<String> getLotCode() {
        return lotCode;
    }

    public void setLotCode(List<String> lotCode) {
        this.lotCode = lotCode;
    }

    public List<String> getDateCode() {
        return dateCode;
    }

    public void setDateCode(List<String> dateCode) {
        this.dateCode = dateCode;
    }

    public List<String> getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(List<String> heatCode) {
        this.heatCode = heatCode;
    }

    public List<String> getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(List<String> traceCode) {
        this.traceCode = traceCode;
    }
}
