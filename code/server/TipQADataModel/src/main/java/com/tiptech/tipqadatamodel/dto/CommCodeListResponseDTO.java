/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import java.util.List;

/**
 *
 * @author jmc
 */
public class CommCodeListResponseDTO {
    	private List<GCommCode> commCodeList;
        private String message;

    public CommCodeListResponseDTO() {
    }

    public List<GCommCode> getCommCodeList() {
        return commCodeList;
    }

    public void setCommCodeList(List<GCommCode> commCodeList) {
        this.commCodeList = commCodeList;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
        
        

}
