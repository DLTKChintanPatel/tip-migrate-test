// LINT_TAG 168BF8C81C43E88311C6975556E4E3ED683B3A39C2FCEA4AF2E6234AA89AE8E4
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
