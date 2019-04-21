// LINT_TAG BC39CCA1F423C24BF344B8FB8A555413ED9194DAD4C5CA7FE0FE81C18788E8CF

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
public class GdProjectToLoginDTO {
    //GdProjectToLogin
    private long gdProjectToLoginPk;
    private String project;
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

    public GdProjectToLoginDTO() {
    }
    
    public GdProjectToLoginDTO(Object[] element){
        int i = 0;
        this.gdProjectToLoginPk = ((Number)element[i++]).longValue();
        this.project = (String)element[i++];
        this.loginid = (String)element[i++];
        this.businessUnit = (String)element[i++];
        this.origBusinessUnit = (String)element[i++];
        this.whoModified = (String)element[i++];
        this.dateModified = (Date)element[i++];
        this.firstname = (String)element[i++];
        this.lastname = (String)element[i];
    }
}
