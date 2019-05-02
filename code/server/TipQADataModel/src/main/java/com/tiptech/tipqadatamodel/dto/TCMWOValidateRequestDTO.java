package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class TCMWOValidateRequestDTO extends BaseRequestDTO {
    @JsonProperty("parent")
    private String parent;
    @JsonProperty("child")
    private String child;
}
