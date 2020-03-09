// LINT_TAG 6B95D1CCD15352BA8E713272CA89965D5F493E8C3C1519847E4366D12214724A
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
