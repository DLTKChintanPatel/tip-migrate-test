// LINT_TAG 6B60C524EDA0308073A02E508FF4D2196CA02B4358773827C7F852F483124196
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 * @author Enosis
 */
public class ServerLogAttachmentResponseDTO extends AttachmentResponseDTO {
    private List<String> failedModuleList;

    public List<String> getFailedModuleList() {
        return failedModuleList;
    }

    public void setFailedModuleList(List<String> failedModuleList) {
        this.failedModuleList = failedModuleList;
    }
}
