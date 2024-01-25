// LINT_TAG 98B4134BFB2F2C31841F9643C0B63FC38DFAB4C9F582B534E96F0552825F7491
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
