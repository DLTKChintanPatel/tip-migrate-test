package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;
import java.util.Date;

@Getter
@Setter
@NoArgsConstructor
public class TCMInventoryStatusDTO {
    @JsonProperty("id")
    private Long id;

    @JsonProperty("desc")
    @Size(max = 20, message = "desc exceeds max length of 20")
    @NotBlank(message = "desc is required")
    private String description;

    @JsonProperty("businessUnit")
    @NotBlank(message = "businessUnit is required")
    private String businessUnit;

    private String inventoryStatus;

    @JsonProperty(value = "revisedBy")
    private String author;

    @JsonProperty(value = "revisedAt")
    private Date authoredAt;

    private String preventCheckIn;
    private String preventCheckOut;
    private String active;

    public TCMInventoryStatusDTO(TCMInventoryStatus e) {
        setId(e.getPk());
        setDescription(e.getDescription());
        setBusinessUnit(e.getBusinessUnit());
        setInventoryStatus(e.getInventoryStatus());
        setAuthor(e.getAuthor());
        setAuthoredAt(e.getAuthoredAt());
        setPreventCheckIn(e.isPreventCheckIn() ? "T" : "F");
        setPreventCheckOut(e.isPreventCheckOut() ? "T" : "F");
        setActive(e.isActive() ? "T" : "F");
    }
}
