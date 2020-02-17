// LINT_TAG 2D53E51866815DDF838965C3361ABD870D7E23D6F64125CC203A2B1F95336FC0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RiSkipLotRequestDTO extends RequestDTO {
    private Long risn;
    private String businessUnit;
    private String lotResultText;
    private Long attachmentGrp;
    private boolean labelPrint;
    private List<RiTransact> transactList;
    private Boolean userAcceptedAllWarnings;
    
    public RiSkipLotRequestDTO() {}

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLotResultText() {
        return lotResultText;
    }

    public void setLotResultText(String lotResultText) {
        this.lotResultText = lotResultText;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public boolean isLabelPrint() {
        return labelPrint;
    }

    public void setLabelPrint(boolean labelPrint) {
        this.labelPrint = labelPrint;
    }

    public List<RiTransact> getTransactList() {
        return transactList;
    }

    public void setTransactList(List<RiTransact> transactList) {
        this.transactList = transactList;
    }

    public Boolean getUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(Boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }
    
    
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        if(risn == null || risn == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(risn);
        }
        return message;
    }
}
