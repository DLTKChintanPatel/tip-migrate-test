// LINT_TAG A29E5C65C9B73D61F904EA9266812A891DB427F721D41E3200EFA90A4AFEA079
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
