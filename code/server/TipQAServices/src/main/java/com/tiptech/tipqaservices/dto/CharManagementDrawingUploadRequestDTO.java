// LINT_TAG 6FAE835292F939526332D1B8EF3B2AF271547164DF74AB5B3D752F7B0A539E49
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCharManagementDrawing;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CharManagementDrawingUploadRequestDTO extends BaseRequestDTO {
    GCharManagementDrawing drawing;

    public GCharManagementDrawing getDrawing() {
        return drawing;
    }

    public void setDrawing(GCharManagementDrawing drawing) {
        this.drawing = drawing;
    }
}
