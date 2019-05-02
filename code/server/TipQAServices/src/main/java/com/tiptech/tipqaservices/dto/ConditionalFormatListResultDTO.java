// LINT_TAG 463FEAAC7DC165F87F6D33B2E681986D08C27D83C7BE90478EEB411B8103E716
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ConditionalFormatEmailRecipientDTO;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Paul
 */
public class ConditionalFormatListResultDTO extends BaseDTO {

    private List<ConditionalFormat> list;

    private Map<String, List<ConditionalFormatEmailRecipientDTO>> recipientList;

    public ConditionalFormatListResultDTO() {
    }

    public List<ConditionalFormat> getList() {
        return list;
    }

    public void setList(List<ConditionalFormat> list) {
        this.list = list;
    }

    public Map<String, List<ConditionalFormatEmailRecipientDTO>>
            getRecipientList() {
        return recipientList;
    }

    public void setRecipientList(
            Map<String, List<ConditionalFormatEmailRecipientDTO>> recipientList) {
        this.recipientList = recipientList;
    }

}
