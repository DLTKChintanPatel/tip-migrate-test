// LINT_TAG 226B5E515BDAC07F819B966D24707A032F78EDD6026FC0F4AA2CD09CEE6D2326
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GPlanningApprovalType;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class GPlanningApprovalTypeListResponseDTO extends BaseDTO{
    private List<GPlanningApprovalType> approvalList;
}
