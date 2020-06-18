// LINT_TAG 71945D2168C5901342A2E8E7D4D31B3D09DAC13DD734B481D285149C27592A0F
package com.tiptech.tipqadatamodel.dto;

public class UiElemRecDTO {
    private Long gUiElementsPk;
    private String label;
    private String elementType;
    private Long elementId;
    private Long revision;
    private String screenName;
    private String isRequired;
    private Long moduleRev;
    private String type;
    private Long typeRev;
    private String typeDesc;
    private CustomResultsDTO data;

    public UiElemRecDTO() {
    }

    public Long getgUiElementsPk() {
        return gUiElementsPk;
    }

    public void setgUiElementsPk(Long gUiElementsPk) {
        this.gUiElementsPk = gUiElementsPk;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public String getElementType() {
        return elementType;
    }

    public void setElementType(String elementType) {
        this.elementType = elementType;
    }

    public Long getElementId() {
        return elementId;
    }

    public void setElementId(Long elementId) {
        this.elementId = elementId;
    }

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }

    public Long getModuleRev() {
        return moduleRev;
    }

    public void setModuleRev(Long moduleRev) {
        this.moduleRev = moduleRev;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(Long typeRev) {
        this.typeRev = typeRev;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }

    public CustomResultsDTO getData() {
        return data;
    }

    public void setData(CustomResultsDTO data) {
        this.data = data;
    }
}
