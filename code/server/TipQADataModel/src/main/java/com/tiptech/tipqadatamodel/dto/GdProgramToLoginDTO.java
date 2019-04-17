// LINT_TAG 39066F148981A0D096DB9A36665D2D10C51217529FC0539B7B7B2EA309CD307D
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GdProgramToLoginDTO {
    //GdProgramToLogin
    private long gdProgramToLoginPk;
    private String programCode;
    private String loginid;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String businessUnit;
    private String origBusinessUnit;
    
    //AcIds
     private String firstname;
     private String lastname;
     
     public GdProgramToLoginDTO() {
         
     }
     
     public GdProgramToLoginDTO(Object[] element) {
        int i = 0;
        this.gdProgramToLoginPk = ((Number)element[i]).longValue();
        this.programCode = (String)element[i];
        this.loginid = (String)element[i];
        this.dateModified = (Date)element[i];
        this.whoModified = (String)element[i];
        this.businessUnit = (String)element[i];
        this.origBusinessUnit = (String)element[i];
        this.firstname = (String)element[i];
        this.lastname = (String)element[i];
     }
}
