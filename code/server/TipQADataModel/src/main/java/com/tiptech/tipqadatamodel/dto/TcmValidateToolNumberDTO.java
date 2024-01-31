// LINT_TAG 36722AAC10801B426D4D67EAE0999A78CDDADC70A347516FC7E765A888B704DD

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import java.util.Date;


public class TcmValidateToolNumberDTO extends BaseDTO{
    private String toolNum;
    private String businessUnit;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date calDueDate;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date pmDueDate;

    public TcmValidateToolNumberDTO() {
    }

    public TcmValidateToolNumberDTO(Object element[]) {
        int i = 0;
        this.toolNum = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.calDueDate = (Date)element[i++];
        this.pmDueDate = (Date)element[i++];
    }
    
    

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public Date getPmDueDate() {
        return pmDueDate;
    }

    public void setPmDueDate(Date pmDueDate) {
        this.pmDueDate = pmDueDate;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
