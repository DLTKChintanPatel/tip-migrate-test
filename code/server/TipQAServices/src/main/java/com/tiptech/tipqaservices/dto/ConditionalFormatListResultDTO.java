// LINT_TAG D6935EBF4DBA7D8168CA3E2A9D921AD489620D973302279F7784F7813CA9A030
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.ConditionalFormatEmailRecipient;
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
