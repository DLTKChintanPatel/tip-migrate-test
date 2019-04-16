// LINT_TAG 1B42D839AF2F4A205E52D8D2D1F0D97703FDC245714980B426424F69F36BE1FC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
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
    private List<TcmInventory> inventoryList;
    private List<RiTransact> transactList;
}
