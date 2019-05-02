// LINT_TAG C1FE081647E9DED4060A8A9DEDAFC559C9FC7C110076A6515797BD7068866DA7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TcmInventoryRequalification;
import lombok.Getter;
import lombok.Setter;

/**
 *
 * @author rafiul
 */
@Getter
@Setter
public class TcmRequalificationRequestDTO extends BaseRequestDTO {
    private TcmInventoryRequalification requalificationRecord;
    private String commentText;
    private boolean commentUpdated;
}
