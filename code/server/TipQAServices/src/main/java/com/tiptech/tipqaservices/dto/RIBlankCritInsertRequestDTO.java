// LINT_TAG 4F6991DD85154EDC50E8E4E4F55E5005EA05B55CE61817366E566BE6FCFD348E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RIBlankCritInsertRequestDTO extends RequestDTO {

    private String businessUnit;
    private Long risn;
    private Long addAfter;
    private String blankCritDesc;
    private String blankInstText;
    private long instAttachmentGrp;

    public RIBlankCritInsertRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public Long getAddAfter() {
        return addAfter;
    }

    public void setAddAfter(Long addAfter) {
        this.addAfter = addAfter;
    }

    public String getBlankCritDesc() {
        return blankCritDesc;
    }

    public void setBlankCritDesc(String blankCritDesc) {
        this.blankCritDesc = blankCritDesc;
    }

    public String getBlankInstText() {
        return blankInstText;
    }

    public void setBlankInstText(String blankInstText) {
        this.blankInstText = blankInstText;
    }

    public long getInstAttachmentGrp() {
        return instAttachmentGrp;
    }

    public void setInstAttachmentGrp(long instAttachmentGrp) {
        this.instAttachmentGrp = instAttachmentGrp;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getRisn() == null || getRisn() == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(getRisn());
        }
        return message;
    }

    @Override
    public String toString() {
        return "RIBlankCritInsertRequestDTO{" + "businessUnit=" + businessUnit + ", risn=" + risn + ", addAfter=" + addAfter + ", blankCritDesc=" + blankCritDesc + ", blankInstText=" + blankInstText + ", instAttachmentGrp=" + instAttachmentGrp + '}';
    }
    
}
