package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class SiSerialDTO extends BaseDTO{
   
    private String serialNum;
    private String mrpStatus;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateTransact;
    private Long riTransactSn;
    private Long riNcsn;
    private String aTraceCode;

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public Date getDateTransact() {
        return dateTransact;
    }

    public void setDateTransact(Date dateTransact) {
        this.dateTransact = dateTransact;
    }

    public Long getRiTransactSn() {
        return riTransactSn;
    }

    public void setRiTransactSn(Long riTransactSn) {
        this.riTransactSn = riTransactSn;
    }

    public Long getRiNcsn() {
        return riNcsn;
    }

    public void setRiNcsn(Long riNcsn) {
        this.riNcsn = riNcsn;
    }

    public String getaTraceCode() {
        return aTraceCode;
    }

    public void setaTraceCode(String aTraceCode) {
        this.aTraceCode = aTraceCode;
    }


    
}
