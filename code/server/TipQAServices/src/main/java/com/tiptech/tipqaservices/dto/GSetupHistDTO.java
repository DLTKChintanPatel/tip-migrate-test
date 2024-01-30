// LINT_TAG F5AEF8288F0F98D74C80B2E403374B7C0B9C184BD723CC5E5E297361C31486C6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class GSetupHistDTO extends BaseDTO{
    
    private List<GSetupDTO> gSetupHist;

    public List<GSetupDTO> getgSetupHist() {
        return gSetupHist;
    }

    public void setgSetupHist(List<GSetupDTO> gSetupHist) {
        this.gSetupHist = gSetupHist;
    }

}
