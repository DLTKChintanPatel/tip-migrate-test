// LINT_TAG EED10DD034E64C3318CB945B7C0D01D424C60783F558E865119F2D16B1A17ADA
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
