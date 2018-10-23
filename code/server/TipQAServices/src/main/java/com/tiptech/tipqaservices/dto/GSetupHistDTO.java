// LINT_TAG 64D3BC6907F8E7CA0486EAECD193EBED099D31D83D074B4BD7CDA10986EEC5F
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
