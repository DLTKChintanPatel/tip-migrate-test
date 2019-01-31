// LINT_TAG 5E1D26DC1F71B03AEF933C8670ABFD7EFEA3B3962CDE385CEFE49BAF8DC45C71
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class BaseWarningListRepsonseDTO extends BaseDTO{
    private List<String> warningList;

    public List<String> getWarningList() {
        return warningList;
    }

    public void setWarningList(List<String> warningList) {
        this.warningList = warningList;
    }
    
    
}
