// LINT_TAG 5607763220EFC70B282E7E725C84B437EE5119CE628D15C8C752A3232C1FD00B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;


public class DateResponseDTO extends BaseDTO{
    
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextDateInRange;

    public Date getNextDateInRange() {
        return nextDateInRange;
    }

    public void setNextDateInRange(Date nextDateInRange) {
        this.nextDateInRange = nextDateInRange;
    }

    @Override
    public String toString() {
        return "DateResponseDTO{" + "nextDateInRange=" + nextDateInRange + '}';
    }
    

}
