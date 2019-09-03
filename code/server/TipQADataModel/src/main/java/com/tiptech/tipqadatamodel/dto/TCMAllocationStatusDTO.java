// LINT_TAG 41E02368FF184E7A54AAF8D91FA28F222853500C45F825064E46C50312D5232B
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.util.UnixDateDeserializer;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;
import java.util.Date;
//import jdk.nashorn.internal.objects.annotations.Getter;
//import jdk.nashorn.internal.objects.annotations.Setter;


@Getter
@Setter
@NoArgsConstructor
public class TCMAllocationStatusDTO {
    private long id;

    @JsonProperty(value = "allocStatus")
    @Size(max = 20, message = "allocStatus exceeds max length of 20")
    @NotBlank(message = "allocStatus is required")
    private String title;

    @JsonProperty(value = "desc")
    @Size(max = 80, message = "desc exceeds max length of 80")
    private String description;

    @NotBlank(message = "businessUnit is required")
    private String businessUnit;

    private String preventMaterialUsage;

    private String defaultForNewAlloc;

    @JsonProperty(value = "revisedBy")
    private String author;

    @JsonProperty(value = "revisedAt")
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date authoredAt;

    @JsonProperty(value = "rStatus")
    @NotBlank(message = "rStatus is required")
    private String active;
    
    private String hostTransactionTypeId;
    private String transactionType;

    public TCMAllocationStatusDTO(TCMAllocationStatus e) {
        this.setId(e.getPk());
        this.setTitle(e.getTitle());
        this.setDescription(e.getDescription());
        this.setBusinessUnit(e.getBusinessUnit());
        this.setPreventMaterialUsage(e.getPreventMaterialUsage());
        this.setDefaultForNewAlloc(e.getDefaultForNewAllocation());
        this.setAuthor(e.getAuthor());
        this.setAuthoredAt(e.getAuthoredAt());
        this.setActive(e.getActive());
        this.setHostTransactionTypeId(e.getHostTransactionTypeId());
        this.setTransactionType(e.getTransactionType());
    }
}
