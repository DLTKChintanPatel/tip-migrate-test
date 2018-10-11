// LINT_TAG FA36F0CEFBE61780D751A9FBD6C20F39472284B0468427FB9FF0AA385EC7C282
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcPersonnelTitle;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class GetPersonnelTitleDTO extends BaseDTO{
    private AcPersonnelTitle acPersonnelTitle;

    public AcPersonnelTitle getAcPersonnelTitle() {
        return acPersonnelTitle;
    }

    public void setAcPersonnelTitle(AcPersonnelTitle acPersonnelTitle) {
        this.acPersonnelTitle = acPersonnelTitle;
    }
    
    
}
