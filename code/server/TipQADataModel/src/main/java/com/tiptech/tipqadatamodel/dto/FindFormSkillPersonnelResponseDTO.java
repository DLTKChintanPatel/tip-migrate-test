// LINT_TAG 8DA50C7DC031FC15ED3D585206ED03C8B6400B88863A11D96C3AB926A65608F1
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