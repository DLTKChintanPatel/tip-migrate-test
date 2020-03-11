// LINT_TAG 3D349AE06137E1E8588D32B902E1D479F8A6A5E64082121B440721FE64F833F7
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
