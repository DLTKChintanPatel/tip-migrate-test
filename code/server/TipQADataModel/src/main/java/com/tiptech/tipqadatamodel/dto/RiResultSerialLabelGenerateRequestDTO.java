// LINT_TAG 80BB07AA94031F82F33930EFFC7BBDE3425A71C4A18CC02D34DC70522028915
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

public class RiResultSerialLabelGenerateRequestDTO extends RiResultLabelGenerateRequestDTO{
    private List<String> serialList;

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
