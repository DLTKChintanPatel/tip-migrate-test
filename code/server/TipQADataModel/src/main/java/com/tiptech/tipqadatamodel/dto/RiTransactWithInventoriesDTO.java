// LINT_TAG C668432F54C4CB8CDA1DFD9F956EF8EAD9BC78D908AEF2B4A32E242DAE5E7603
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

/**
 *
 * @author rafiul
 */
@Getter
@Setter
public class RiTransactWithInventoriesDTO extends BaseDTO{
    private RiTransact transact;
    private List<String> inventoryList;
}
