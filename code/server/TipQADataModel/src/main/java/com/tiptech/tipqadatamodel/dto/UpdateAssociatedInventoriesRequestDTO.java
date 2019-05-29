// LINT_TAG 57996806E182AEBAF016F3D17356F81CC93981AB0DCF53CB781AB5215F793685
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
