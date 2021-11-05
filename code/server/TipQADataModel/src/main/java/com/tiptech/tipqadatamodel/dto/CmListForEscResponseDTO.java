// LINT_TAG 59E8858AB0031544A27C171BF155319F8F96C6E37967892D1915AB92957BA87E
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmRecord;

import java.util.List;

public class CmListForEscResponseDTO extends BaseDTO{
    private List<CmRecord> cmList;

    public List<CmRecord> getCmList() {
        return cmList;
    }

    public void setCmList(List<CmRecord> cmList) {
        this.cmList = cmList;
    }
}
