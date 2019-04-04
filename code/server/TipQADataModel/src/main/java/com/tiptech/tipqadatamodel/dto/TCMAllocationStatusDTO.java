package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.util.UnixDateDeserializer;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;
import java.io.IOException;
import java.util.Date;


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
    @Size(max = 20, message = "desc exceeds max length of 20")
    @NotBlank(message = "desc is required")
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

    public TCMAllocationStatusDTO(TCMAllocationStatus e) {
        this.setId(e.getPk());
        this.setTitle(e.getTitle());
        this.setDescription(e.getDescription());
        this.setBusinessUnit(e.getBusinessUnit());
        this.setPreventMaterialUsage(e.isPreventMaterialUsage() ? "T" : "F");
        this.setDefaultForNewAlloc(e.isDefaultForNewAllocation() ? "T" : "F");
        this.setAuthor(e.getAuthor());
        this.setAuthoredAt(e.getAuthoredAt());
        this.setActive(e.isActive() ? "A" : "I");
    }
}
