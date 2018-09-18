/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class ConditionalFormatListResultDTO extends BaseDTO {

    private List<ConditionalFormat> list;

    public ConditionalFormatListResultDTO() {
    }

    public List<ConditionalFormat> getList() {
        return list;
    }

    public void setList(List<ConditionalFormat> list) {
        this.list = list;
    }

}
