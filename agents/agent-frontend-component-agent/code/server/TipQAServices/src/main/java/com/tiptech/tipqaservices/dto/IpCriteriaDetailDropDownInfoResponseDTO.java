// LINT_TAG 5D84F6185A8DC81FF76B15D4FC61936BBFAB29C4DBFC70C6DFC2B79A9E5C4278
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GAutoLevel;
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
public class IpCriteriaDetailDropDownInfoResponseDTO extends BaseDTO{
    private List<GInspSkillLevel> skillLevelList;
    private List<GClassCode> classCodeList;
    private List<GDefectLocation> defectLocationList;
    private List<GSampleLevels> inspectionLevelList;
    private List<GSamplePlans> methodList;
    private List<GAutoLevel> autoInspectionList;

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

    public List<GAutoLevel> getAutoInspectionList() {
        return autoInspectionList;
    }

    public void setAutoInspectionList(List<GAutoLevel> autoInspectionList) {
        this.autoInspectionList = autoInspectionList;
    }    
    
}
