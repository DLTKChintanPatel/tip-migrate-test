// LINT_TAG A8F3633A05F08598B8190B3F3BDB541DC6AB50D4A2E90977974A1AA5D9B642FA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChClosure;
import java.util.List;


public class ChClosureListDTO extends ChBaseDTO {
    
    private List<ChClosure> chClosures;

    public List<ChClosure> getChClosures() {
        return chClosures;
    }

    public void setChClosures(List<ChClosure> chClosures) {
        this.chClosures = chClosures;
    }

}
