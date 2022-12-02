// LINT_TAG 62411F3C375775575C95C9FBC11EECF73491B561129B81219FACC2A806ADE865
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class DataSegmentTypeReportDTO {
    private List<LabelValuePairDTO> fieldLabelAndValueList;
	private List<TextBoxAndAttachmentTypeDTO> textboxValueAndAttachmentList;
	private List<CheckboxAndSectionHeaderTypeDTO> checkboxAndSectionHeaderList;
	private List<SpcDataEntryTypeDTO> spcDataEntryList;
	private List<RadioSelectTypeDTO> radioSelectList;
	private List<TimeDurationTypeDTO> timeDurationList;
	private List<CustomDataCalculationTypeDTO> customDataCalList;
	private List<TimeLapseEventTypeDTO> timeLapseEventList;

    public List<LabelValuePairDTO> getFieldLabelAndValueList() {
        return fieldLabelAndValueList;
    }

    public void setFieldLabelAndValueList(List<LabelValuePairDTO> fieldLabelAndValueList) {
        this.fieldLabelAndValueList = fieldLabelAndValueList;
    }

    public List<TextBoxAndAttachmentTypeDTO> getTextboxValueAndAttachmentList() {
        return textboxValueAndAttachmentList;
    }

    public void setTextboxValueAndAttachmentList(List<TextBoxAndAttachmentTypeDTO> textboxValueAndAttachmentList) {
        this.textboxValueAndAttachmentList = textboxValueAndAttachmentList;
    }

    public List<CheckboxAndSectionHeaderTypeDTO> getCheckboxAndSectionHeaderList() {
        return checkboxAndSectionHeaderList;
    }

    public void setCheckboxAndSectionHeaderList(List<CheckboxAndSectionHeaderTypeDTO> checkboxAndSectionHeaderList) {
        this.checkboxAndSectionHeaderList = checkboxAndSectionHeaderList;
    }

    public List<SpcDataEntryTypeDTO> getSpcDataEntryList() {
        return spcDataEntryList;
    }

    public void setSpcDataEntryList(List<SpcDataEntryTypeDTO> spcDataEntryList) {
        this.spcDataEntryList = spcDataEntryList;
    }

    public List<RadioSelectTypeDTO> getRadioSelectList() {
        return radioSelectList;
    }

    public void setRadioSelectList(List<RadioSelectTypeDTO> radioSelectList) {
        this.radioSelectList = radioSelectList;
    }

    public List<TimeDurationTypeDTO> getTimeDurationList() {
        return timeDurationList;
    }

    public void setTimeDurationList(List<TimeDurationTypeDTO> timeDurationList) {
        this.timeDurationList = timeDurationList;
    }

    public List<CustomDataCalculationTypeDTO> getCustomDataCalList() {
        return customDataCalList;
    }

    public void setCustomDataCalList(List<CustomDataCalculationTypeDTO> customDataCalList) {
        this.customDataCalList = customDataCalList;
    }

    public List<TimeLapseEventTypeDTO> getTimeLapseEventList() {
        return timeLapseEventList;
    }

    public void setTimeLapseEventList(List<TimeLapseEventTypeDTO> timeLapseEventList) {
        this.timeLapseEventList = timeLapseEventList;
    }

    @Override
    public String toString() {
        return "DataSegmentTypeReportDTO{" +
                "fieldLabelAndValueList=" + fieldLabelAndValueList +
                ", textboxValueAndAttachmentList=" + textboxValueAndAttachmentList +
                ", checkboxAndSectionHeaderList=" + checkboxAndSectionHeaderList +
                ", spcDataEntryList=" + spcDataEntryList +
                ", radioSelectList=" + radioSelectList +
                ", timeDurationList=" + timeDurationList +
                ", customDataCalList=" + customDataCalList +
                ", timeLapseEventList=" + timeLapseEventList +
                '}';
    }
}
