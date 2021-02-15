// LINT_TAG 92331E4C9D3EE3E23B2D3C9A4548E3862CCA9B3890E53EF327D3AAB0E58B0E42
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

public class RiResultLabelGenerateRequestDTO extends RiResultIndividualLabelGenerateRequestDTO {
    private List<String> serialList;
    private BigDecimal labelCnt;
    private BigDecimal unPrintedQuantity;

    public List<String> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<String> serialList) {
        this.serialList = serialList;
    }

    public BigDecimal getLabelCnt() {
        return labelCnt;
    }

    public void setLabelCnt(BigDecimal labelCnt) {
        this.labelCnt = labelCnt;
    }

    public BigDecimal getUnPrintedQuantity() {
        return unPrintedQuantity;
    }

    public void setUnPrintedQuantity(BigDecimal unPrintedQuantity) {
        this.unPrintedQuantity = unPrintedQuantity;
    }

    public List<RiResultIndividualLabelGenerateRequestDTO> convertToLabelGenerateRequestList(){
        List<RiResultIndividualLabelGenerateRequestDTO> requestList = new ArrayList<>();
        if(this.getQty().compareTo(BigDecimal.ZERO) > 0 || this.getUnPrintedQuantity().compareTo(BigDecimal.ZERO) > 0){
            for(int i=0; i<this.getLabelCnt().intValue(); i++){
                RiResultIndividualLabelGenerateRequestDTO individualLabelRequest = new RiResultIndividualLabelGenerateRequestDTO();
                copyProperties(this, individualLabelRequest);
                requestList.add(individualLabelRequest);
            }
            if(this.getUnPrintedQuantity().compareTo(BigDecimal.ZERO) > 0){
                RiResultIndividualLabelGenerateRequestDTO individualLabelRequest = new RiResultIndividualLabelGenerateRequestDTO();
                copyProperties(this, individualLabelRequest);
                individualLabelRequest.setQty(this.getUnPrintedQuantity());
                requestList.add(individualLabelRequest);
            }
        }
        else{
            for(String serial: this.serialList){
                RiResultIndividualLabelGenerateRequestDTO individualSerialLabelRequest = new RiResultIndividualLabelGenerateRequestDTO();
                copyProperties(this, individualSerialLabelRequest);
                individualSerialLabelRequest.setSerialNumber(serial);
                requestList.add(individualSerialLabelRequest);
            }
        }
        return requestList;
    }
}
