// LINT_TAG 6CAF9C3E4941C0DFB3131BDC3A4B2E70EC45C53692DB71B23E4E2F37D4F5239
package com.tiptech.tipqadatamodel.dto;

public class CheckboxAndSectionHeaderTypeDTO extends DataSegmentTypeCommonDTO{
    private String checkboxLabel;
	private String sectionHeaderLabel;
	private boolean checkboxCheckedBool;
	private boolean checkboxTypeSegBool;
	private boolean sectionHeaderTypeSegBool;

    public String getCheckboxLabel() {
        return checkboxLabel;
    }

    public void setCheckboxLabel(String checkboxLabel) {
        this.checkboxLabel = checkboxLabel;
    }

    public String getSectionHeaderLabel() {
        return sectionHeaderLabel;
    }

    public void setSectionHeaderLabel(String sectionHeaderLabel) {
        this.sectionHeaderLabel = sectionHeaderLabel;
    }

    public boolean isCheckboxCheckedBool() {
        return checkboxCheckedBool;
    }

    public void setCheckboxCheckedBool(boolean checkboxCheckedBool) {
        this.checkboxCheckedBool = checkboxCheckedBool;
    }

    public boolean isCheckboxTypeSegBool() {
        return checkboxTypeSegBool;
    }

    public void setCheckboxTypeSegBool(boolean checkboxTypeSegBool) {
        this.checkboxTypeSegBool = checkboxTypeSegBool;
    }

    public boolean isSectionHeaderTypeSegBool() {
        return sectionHeaderTypeSegBool;
    }

    public void setSectionHeaderTypeSegBool(boolean sectionHeaderTypeSegBool) {
        this.sectionHeaderTypeSegBool = sectionHeaderTypeSegBool;
    }
}
