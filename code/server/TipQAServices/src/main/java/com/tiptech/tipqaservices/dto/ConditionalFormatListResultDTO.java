// LINT_TAG 9352383E0C32E762456075BD1F0938E5E70B646243535E8CC2F30CC715BB5970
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
