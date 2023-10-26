package com.tiptech.tipqadatamodel.dto;

public class Get5WhyPopupRequestDTO extends BaseRequestDTO {
    private String letter;
    private long modulesn;
    private String moduleName;

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public long getModulesn() {
        return modulesn;
    }

    public void setModulesn(long modulesn) {
        this.modulesn = modulesn;
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }
}
