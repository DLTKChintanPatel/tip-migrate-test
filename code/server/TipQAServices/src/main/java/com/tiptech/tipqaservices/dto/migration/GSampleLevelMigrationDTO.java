// LINT_TAG 15C832AD12FBE71E8288AF8CE4BB1A27C6A3D2F8D4D894677AE0CB78D5C5F8ED
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSampleLevelsExt;

import java.util.List;

public class GSampleLevelMigrationDTO {
    GSampleLevels gSampleLevel;
    GSampleLevelsExt gSampleLevelExt;
    List<GSampleLetterMigrationDTO> gSampleLetterDTOList;

    public GSampleLevels getgSampleLevel() {
        return gSampleLevel;
    }

    public void setgSampleLevel(GSampleLevels gSampleLevel) {
        this.gSampleLevel = gSampleLevel;
    }

    public GSampleLevelsExt getgSampleLevelExt() {
        return gSampleLevelExt;
    }

    public void setgSampleLevelExt(GSampleLevelsExt gSampleLevelExt) {
        this.gSampleLevelExt = gSampleLevelExt;
    }

    public List<GSampleLetterMigrationDTO> getgSampleLetterDTOList() {
        return gSampleLetterDTOList;
    }

    public void setgSampleLetterDTOList(List<GSampleLetterMigrationDTO> gSampleLetterDTOList) {
        this.gSampleLetterDTOList = gSampleLetterDTOList;
    }
}