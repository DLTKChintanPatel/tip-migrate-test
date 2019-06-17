// LINT_TAG 95FE2FF02F765051A1BACA810F3D99E55715E62CD759A4554B71399A902EEE78
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.util.UnixDateDeserializer;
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

    @JsonProperty(value = "title")
    @Size(max = 20, message = "title exceeds max length of 20")
    @NotBlank(message = "title is required")
    private String title;

    @JsonProperty(value = "desc")
    @Size(max = 20, message = "desc exceeds max length of 20")
    @NotBlank(message = "desc is required")
    private String description;

    @JsonProperty(value = "businessUnit")
    @NotBlank(message = "businessUnit is required")
    private String businessUnit;

    private String status;

    @JsonProperty(value = "revisedBy")
    private String author;

    @JsonProperty(value = "revisedAt")
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date authoredAt;

    private String preventCheckIn;
    private String preventCheckOut;
    private String preReleaseState;
    private String defaultForNew;
    private String inActive;
    @JsonProperty(value = "rStatus")
    @NotBlank(message = "rStatus is required")
    private String active;
    private String dfltOpnCntnrTransVal;

    public TCMInventoryStatusDTO(TCMInventoryStatus e) {
        setId(e.getPk());
        setTitle(e.getTitle());
        setDescription(e.getDescription());
        setBusinessUnit(e.getBusinessUnit());
        setStatus(e.getStatus());
        setAuthor(e.getAuthor());
        setAuthoredAt(e.getAuthoredAt());
        setPreventCheckIn(e.getPreventCheckIn());
        setPreventCheckOut(e.getPreventCheckOut());
        setPreReleaseState(e.getPreReleaseState());
        setDefaultForNew(e.getDefaultForNew());
        setInActive(e.getInActive());
        setActive(e.getActive());
        setDfltOpnCntnrTransVal(e.getDfltOpnCntnrTransVal());
    }
}
