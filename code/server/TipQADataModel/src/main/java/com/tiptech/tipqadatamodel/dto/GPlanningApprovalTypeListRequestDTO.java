// LINT_TAG 14272ECD786C5A11D4E53D6A341D63031A9D28F0D531B01D390F96A857FF1262
package com.tiptech.tipqadatamodel.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GPlanningApprovalTypeListRequestDTO extends BaseRequestDTO {
    private String approvalType;
    private String description;
    private String approvalGroup;
    private boolean active;
}
