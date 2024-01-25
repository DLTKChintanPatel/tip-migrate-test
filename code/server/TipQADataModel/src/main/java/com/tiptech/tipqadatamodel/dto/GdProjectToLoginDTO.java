// LINT_TAG 4EBE6C020ECD7F4D9C446F1AEC03F4457F283020D13F86AEAF841BD0F6EE8529

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
public class GdProjectToLoginDTO {
    //GdProjectToLogin
    private long gdProjectToLoginPk;
    private String project;
    private String loginid;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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
