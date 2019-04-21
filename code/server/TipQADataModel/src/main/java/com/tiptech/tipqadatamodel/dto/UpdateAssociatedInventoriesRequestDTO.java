// LINT_TAG 1FB8A123CE9F6A126E962A63D9F4E7615B9316E9C7A7F8D071FED367DD386666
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
