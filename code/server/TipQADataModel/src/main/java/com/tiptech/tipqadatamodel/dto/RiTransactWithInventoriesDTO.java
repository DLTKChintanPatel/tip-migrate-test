// LINT_TAG E08876E51F69F715DB5E5069B8B28FDF4CE2B7FA9CA2C3DF7D79DC58455F0550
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
