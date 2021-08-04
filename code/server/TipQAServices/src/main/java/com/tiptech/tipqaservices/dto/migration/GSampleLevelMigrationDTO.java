package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSampleLevelsExt;

public class GSampleLevelMigrationDTO {
    GSampleLevels gSampleLevel;
    GSampleLevelsExt gSampleLevelExt;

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
}
