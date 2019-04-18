// LINT_TAG 89081A5D3354F58C5E8468779C84CC2EC3E8502604416F2DF2121E852FC1A120
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;
import lombok.Getter;
import lombok.Setter;

/**
 *
 * @author rafiul
 */
@Getter
@Setter
public class UpdateAssociatedInventoriesRequestDTO extends BaseRequestDTO{
    private List<RiTransactWithInventoriesDTO> transactList;
    private String certNum;
    private String inspectedBy;
}
