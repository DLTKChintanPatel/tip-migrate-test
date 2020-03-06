// LINT_TAG 77DC9B335EA84E66332763B76BE0D42E9FB0821794C097D9467BE401C786DF8A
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
