package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GAutoLevelExt;

public class GAutoLevelMigrationDTO {
    GAutoLevel gAutoLevel;
    GAutoLevelExt gAutoLevelExt;

    public GAutoLevel getgAutoLevel() {
        return gAutoLevel;
    }

    public void setgAutoLevel(GAutoLevel gAutoLevel) {
        this.gAutoLevel = gAutoLevel;
    }

    public GAutoLevelExt getgAutoLevelExt() {
        return gAutoLevelExt;
    }

    public void setgAutoLevelExt(GAutoLevelExt gAutoLevelExt) {
        this.gAutoLevelExt = gAutoLevelExt;
    }
}
