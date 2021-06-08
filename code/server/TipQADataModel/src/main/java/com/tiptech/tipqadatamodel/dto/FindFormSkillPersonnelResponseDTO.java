// LINT_TAG 8CAE2F64DEA9AA9E258DA861A08546223304CEAE166DFFB0133D79000B55246B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author selva
 */
public class FindFormSkillPersonnelResponseDTO extends BaseDTO {
    private List<SkillPersonnelDataDTO> skillPersonnelList;

    public List<SkillPersonnelDataDTO> getSkillPersonnelList() {
        return skillPersonnelList;
    }

    public void setSkillPersonnelList(List<SkillPersonnelDataDTO> skillPersonnelList) {
        this.skillPersonnelList = skillPersonnelList;
    }
}