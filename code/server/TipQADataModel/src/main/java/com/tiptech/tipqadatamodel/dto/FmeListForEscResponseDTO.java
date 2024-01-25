// LINT_TAG 70A83C901853493ADB797E769C0E81BAC29B7F7FF07B54ACE85AD1FAE4AE032
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeRecord;

import java.util.List;
public class FmeListForEscResponseDTO extends BaseDTO{
    private List<FmeRecord> fmeList;

    public List<FmeRecord> getFmeList() {
        return fmeList;
    }

    public void setFmeList(List<FmeRecord> fmeList) {
        this.fmeList = fmeList;
    }
}
