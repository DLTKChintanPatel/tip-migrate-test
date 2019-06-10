// LINT_TAG 8DC3E16410373BEF3FBA7A8641697ECEBECF80FFD27F7AA074EE53D632E7B8EE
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
