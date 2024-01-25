// LINT_TAG 7ACFFF53A4114BC94FDE0D14B74A6FB77FF4FD47B6FFC35413613E270836CF05
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

public class RiResultSerialLabelGenerateRequestDTO extends RiResultLabelGenerateRequestDTO{
    private List<String> serialList;
    private String pdfType;

    public String getPdfType() {
        return pdfType;
    }

    public void setPdfType(String pdfType) {
        this.pdfType = pdfType;
    }

    public List<String> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<String> serialList) {
        this.serialList = serialList;
    }

    public List<RiResultLabelGenerateRequestDTO> convertToLabelGenerateRequestList(){
        List<RiResultLabelGenerateRequestDTO> requestList = new ArrayList<>();
        if(this.serialList == null || this.serialList.size() <=0){
            RiResultLabelGenerateRequestDTO requestForSerialLabel = new RiResultLabelGenerateRequestDTO();
            copyProperties(this, requestForSerialLabel);
            requestList.add(requestForSerialLabel);
        }
        else{
            for(String serial: this.serialList){
                RiResultLabelGenerateRequestDTO requestForSerialLabel = new RiResultLabelGenerateRequestDTO();
                copyProperties(this, requestForSerialLabel);
                requestForSerialLabel.setSerialNumber(serial);
                requestList.add(requestForSerialLabel);
            }
        }
        return requestList;
    }
}
