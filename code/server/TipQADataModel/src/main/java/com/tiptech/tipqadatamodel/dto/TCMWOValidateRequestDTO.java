// LINT_TAG 45E0B79FB9EDC9D5A91AB6C56CCC2195624DDE6EAE1CB16F8FEB87CCC82BC0BA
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
