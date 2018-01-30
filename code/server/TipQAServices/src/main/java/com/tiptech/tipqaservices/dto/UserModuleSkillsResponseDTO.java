/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Paul
 */
public class UserModuleSkillsResponseDTO extends BaseDTO {
    
    List<String> skills;
    
    public UserModuleSkillsResponseDTO() {
        skills = new ArrayList<>();
    }
    
    public UserModuleSkillsResponseDTO(List<String> skills) {
        this.skills = skills;
    }

    public List<String> getSkills() {
        return skills;
    }

    public void setSkills(List<String> skills) {
        this.skills = skills;
    }
    
}
