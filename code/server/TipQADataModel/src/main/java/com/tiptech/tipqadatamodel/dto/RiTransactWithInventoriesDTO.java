// LINT_TAG E7C605419D1220959148150AD3F5942BB5B7E6ABFE34A4C099551C391D0166B3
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
