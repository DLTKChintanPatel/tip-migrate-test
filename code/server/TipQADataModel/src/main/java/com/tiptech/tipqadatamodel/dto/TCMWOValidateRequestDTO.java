// LINT_TAG D065D2E44DB032A3541E35FFA4D0D2582BA80415A7E4247F813CBE7B1E7E7B90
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
