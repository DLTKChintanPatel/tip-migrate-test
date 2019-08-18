// LINT_TAG DC388FA789A4EA2B64DAF6FDE790C962D5B072184B14817D06C84A1245FEA757
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.math.BigDecimal;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class AuditResultAddRequestDTO extends RequestDTO {

    private long amsn;
    private String blankCritDesc;
    private long blankInstMtsn;
    private String blankInstructions;
    private long critSn;
    private String critCode;
    private Long critCodeOrder;
    private Long critGroupOrder;
    private long critRev;
    private String critType;
    private String passFailCode;
    private BigDecimal score;
    private String operationStatus;
    private String caRequired;
    private String caNumber;
    private long instAttachmentGrp;
    private long resultAttachmentGrp;
    private String businessUnit;
    private String origBusinessUnit;
    private long amCommCritPk;

    public AuditResultAddRequestDTO() {
    }

    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public String getBlankCritDesc() {
        return blankCritDesc;
    }

    public long getBlankInstMtsn() {
        return blankInstMtsn;
    }

    public void setBlankInstMtsn(long blankInstMtsn) {
        this.blankInstMtsn = blankInstMtsn;
    }

    public void setBlankCritDesc(String blankCritDesc) {
        this.blankCritDesc = blankCritDesc;
    }

    public String getBlankInstructions() {
        return blankInstructions;
    }

    public void setBlankInstructions(String blankInstructions) {
        this.blankInstructions = blankInstructions;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public Long getCritGroupOrder() {
        return critGroupOrder;
    }

    public void setCritGroupOrder(Long critGroupOrder) {
        this.critGroupOrder = critGroupOrder;
    }

    public long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public String getPassFailCode() {
        return passFailCode;
    }

    public void setPassFailCode(String passFailCode) {
        this.passFailCode = passFailCode;
    }

    public BigDecimal getScore() {
        return score;
    }

    public void setScore(BigDecimal score) {
        this.score = score;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getCaRequired() {
        return caRequired;
    }

    public void setCaRequired(String caRequired) {
        this.caRequired = caRequired;
    }

    public String getCaNumber() {
        return caNumber;
    }

    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }

    public long getInstAttachmentGrp() {
        return instAttachmentGrp;
    }

    public void setInstAttachmentGrp(long instAttachmentGrp) {
        this.instAttachmentGrp = instAttachmentGrp;
    }

    public long getResultAttachmentGrp() {
        return resultAttachmentGrp;
    }

    public void setResultAttachmentGrp(long resultAttachmentGrp) {
        this.resultAttachmentGrp = resultAttachmentGrp;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public long getAmCommCritPk() {
        return amCommCritPk;
    }

    public void setAmCommCritPk(long amCommCritPk) {
        this.amCommCritPk = amCommCritPk;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getAmsn() < 1) {
            message = addMessage(message, "\nAMSN : ");
            message.append(getAmsn());
        }
        return message;
    }
}
