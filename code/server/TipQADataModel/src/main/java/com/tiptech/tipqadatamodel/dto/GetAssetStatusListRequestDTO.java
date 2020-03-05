// LINT_TAG 315D60A846BD64AEA597ACD4FDD6683DF55A5D53C162108D6A08FE83AF059808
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
