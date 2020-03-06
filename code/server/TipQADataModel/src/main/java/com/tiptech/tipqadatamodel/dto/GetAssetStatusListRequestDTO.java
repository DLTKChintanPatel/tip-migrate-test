// LINT_TAG 478EE053DAC2D7167FC053613CAEE894D367340C88FDF7F531D9B6B4ACB69536
package com.tiptech.tipqadatamodel.dto;

public class GetAssetStatusListRequestDTO extends BaseRequestDTO {
    private boolean isToolRecording = false;

    public boolean isToolRecording() {
        return isToolRecording;
    }

    public void setToolRecording(boolean toolRecording) {
        isToolRecording = toolRecording;
    }
}
