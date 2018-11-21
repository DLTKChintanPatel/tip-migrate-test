// LINT_TAG C4F88E1F6652BECBA0403651B1A2339972B32355509D403DE44F9249A2380463
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiCriteriaDetailDropDownInfoResponseDTO extends BaseDTO{
    private List<GInspSkillLevel> skillLevelList;
    private List<GClassCode> classCodeList;
    private List<GDefectLocation> defectLocationList;
    private List<GSampleLevels> inspectionLevelList;
    private List<GSamplePlans> methodList;

    public List<GInspSkillLevel> getSkillLevelList() {
        return skillLevelList;
    }

    public void setSkillLevelList(List<GInspSkillLevel> skillLevelList) {
        this.skillLevelList = skillLevelList;
    }

    public List<GClassCode> getClassCodeList() {
        return classCodeList;
    }

    public void setClassCodeList(List<GClassCode> classCodeList) {
        this.classCodeList = classCodeList;
    }

    public List<GDefectLocation> getDefectLocationList() {
        return defectLocationList;
    }

    public void setDefectLocationList(List<GDefectLocation> defectLocationList) {
        this.defectLocationList = defectLocationList;
    }

    public List<GSampleLevels> getInspectionLevelList() {
        return inspectionLevelList;
    }

    public void setInspectionLevelList(List<GSampleLevels> inspectionLevelList) {
        this.inspectionLevelList = inspectionLevelList;
    }

    public List<GSamplePlans> getMethodList() {
        return methodList;
    }

    public void setMethodList(List<GSamplePlans> methodList) {
        this.methodList = methodList;
    }
    
    
}
