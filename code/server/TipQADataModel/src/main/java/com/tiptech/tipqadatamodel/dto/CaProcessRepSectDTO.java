// LINT_TAG 240E38AECEBAD87EADD3EFE8A4E96F26C46BCBE30DBD6137C085C78DB880CADC
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class CaProcessRepSectDTO {

    private List<LabelValuePairDTO> contents;
    private String descriptionText;
    private List<String> attachmentNames;
    private List<CustomReportFieldDTO> customData;

    public CaProcessRepSectDTO() {
    }

    public List<LabelValuePairDTO> getContents() {
        return contents;
    }

    public void setContents(List<LabelValuePairDTO> contents) {
        this.contents = contents;
    }

    public String getDescriptionText() {
        return descriptionText;
    }

    public void setDescriptionText(String descriptionText) {
        this.descriptionText = descriptionText;
    }

    public List<String> getAttachmentNames() {
        return attachmentNames;
    }

    public void setAttachmentNames(List<String> attachmentNames) {
        this.attachmentNames = attachmentNames;
    }

    public List<CustomReportFieldDTO> getCustomData() {
        return customData;
    }

    public void setCustomData(List<CustomReportFieldDTO> customData) {
        this.customData = customData;
    }

}
