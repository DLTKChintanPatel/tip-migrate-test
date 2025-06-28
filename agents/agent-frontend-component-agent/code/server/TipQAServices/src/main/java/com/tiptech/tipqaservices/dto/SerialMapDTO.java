// LINT_TAG CA33A609D882B0BB9C79394FD73311523B0FC74DB6929FE0E124DD3351B6CF15
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;

/**
 *
 * @author Paul
 */
public class SerialMapDTO extends BaseDTO {

    private Map<String, Boolean> serialList;

    public SerialMapDTO () {
    }

    public Map<String, Boolean> getSerialList() {
        return serialList;
    }

    public void setSerialList(Map<String, Boolean> serialList) {
        this.serialList = serialList;
    }

}
