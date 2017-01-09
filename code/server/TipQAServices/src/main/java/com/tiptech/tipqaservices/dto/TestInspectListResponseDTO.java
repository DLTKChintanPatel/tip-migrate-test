//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TestInspectDTO;
import java.util.List;

public class TestInspectListResponseDTO extends BaseDTO{

    private Boolean partIsOnHold;
    private Boolean userHasSkillLevel;
    private String partNumber;
    private String partDescription;
    private List<TestInspectDTO> testInspectList;

    
    public TestInspectListResponseDTO(Boolean partIsOnHold, Boolean userHasSkillLevel, String partNumber, String partDescription, List<TestInspectDTO> testInspectList){
        this.partIsOnHold = partIsOnHold;
        this.userHasSkillLevel = userHasSkillLevel;
        this.partNumber = partNumber;
        this.partDescription = partDescription;
        this.testInspectList = testInspectList;
    }

    public TestInspectListResponseDTO() {
        
    }
    
    public Boolean getPartIsOnHold() {
        return partIsOnHold;
    }

    public void setPartIsOnHold(Boolean partIsOnHold) {
        this.partIsOnHold = partIsOnHold;
    }

    public Boolean getUserHasSkillLevel() {
        return userHasSkillLevel;
    }

    public void setUserHasSkillLevel(Boolean userHasSkillLevel) {
        this.userHasSkillLevel = userHasSkillLevel;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public List<TestInspectDTO> getTestInspectList() {
        return testInspectList;
    }

    public void setTestInspectList(List<TestInspectDTO> testInspectList) {
        this.testInspectList = testInspectList;
    }
    
}
