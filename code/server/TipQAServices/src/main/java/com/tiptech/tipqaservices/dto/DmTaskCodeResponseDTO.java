// LINT_TAG 701C17342170D0004A8DF3B24AD66D75EC8D2D3EECC2F0B570E51D4AE500B733
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Ryali
 */
public class DmTaskCodeResponseDTO extends BaseDTO {
    
     private List<GTaskCode> dmTaskCodeList;

    public DmTaskCodeResponseDTO() {
    }

    public List<GTaskCode> getDmTaskCodeList() {
        return dmTaskCodeList;
    }

    public void setDmTaskCodeList(List<GTaskCode> dmTaskCodeList) {
        this.dmTaskCodeList = dmTaskCodeList;
    }

    
}
