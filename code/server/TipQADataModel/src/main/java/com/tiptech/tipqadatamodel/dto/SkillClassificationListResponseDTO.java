// LINT_TAG 8959A27508338D5C06EC473C5136719B65FD2D124CDD9FADDAC0EC21BA0391C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GInspSkillClass;
import java.util.List;

/**
 *
 * @author rs
 */
public class SkillClassificationListResponseDTO extends BaseDTO {
    private List<GInspSkillClass> skillClassificationList;

    public List<GInspSkillClass> getSkillClassificationList() {
        return skillClassificationList;
    }

    public void setSkillClassificationList(List<GInspSkillClass> skillClassificationList) {
        this.skillClassificationList = skillClassificationList;
    }
}
