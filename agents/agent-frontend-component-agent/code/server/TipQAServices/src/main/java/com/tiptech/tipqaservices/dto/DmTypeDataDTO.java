// LINT_TAG 6FB3DF87265B82CD5CC0E157886B88BD21984EE381935CB6B9C1E8B7F8E54455
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.domain.DmProcessReportExt;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;

import java.util.List;


public class DmTypeDataDTO extends DmType {

    private List<DmTypeToAprovals> dmTypeToAprovals;
    private List<DmTypeToCatRel> dmTypeToCatRels;

    public List<DmTypeToAprovals> getDmTypeToAprovals() {
        return dmTypeToAprovals;
    }

    public void setDmTypeToAprovals(List<DmTypeToAprovals> dmTypeToAprovals) {
        this.dmTypeToAprovals = dmTypeToAprovals;
    }

    public List<DmTypeToCatRel> getDmTypeToCatRels() {
        return dmTypeToCatRels;
    }

    public void setDmTypeToCatRels(List<DmTypeToCatRel> dmTypeToCatRels) {
        this.dmTypeToCatRels = dmTypeToCatRels;
    }
}
