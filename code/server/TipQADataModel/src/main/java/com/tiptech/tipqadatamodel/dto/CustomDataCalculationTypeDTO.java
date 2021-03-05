// LINT_TAG 32FBC1BB0F05FDC7665F881EE6D7166EF7FF156AB2E7F3F46EB8D8A34F36B7F5
package com.tiptech.tipqadatamodel.dto;

public class CustomDataCalculationTypeDTO extends DataSegmentTypeCommonDTO{
    private String identifier;
	private String displayOrder;
	private String finalChekbox;
	private String valueDesc;
	private String retrievalMethod;
	private String toleranceMax;
	private String deviceId;
	private String toleranceMin;
	private String formula;

    public String getIdentifier() {
        return identifier;
    }

    public void setIdentifier(String identifier) {
        this.identifier = identifier;
    }

    public String getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(String displayOrder) {
        this.displayOrder = displayOrder;
    }

    public String getFinalChekbox() {
        return finalChekbox;
    }

    public void setFinalChekbox(String finalChekbox) {
        this.finalChekbox = finalChekbox;
    }

    public String getValueDesc() {
        return valueDesc;
    }

    public void setValueDesc(String valueDesc) {
        this.valueDesc = valueDesc;
    }

    public String getRetrievalMethod() {
        return retrievalMethod;
    }

    public void setRetrievalMethod(String retrievalMethod) {
        this.retrievalMethod = retrievalMethod;
    }

    public String getToleranceMax() {
        return toleranceMax;
    }

    public void setToleranceMax(String toleranceMax) {
        this.toleranceMax = toleranceMax;
    }

    public String getDeviceId() {
        return deviceId;
    }

    public void setDeviceId(String deviceId) {
        this.deviceId = deviceId;
    }

    public String getToleranceMin() {
        return toleranceMin;
    }

    public void setToleranceMin(String toleranceMin) {
        this.toleranceMin = toleranceMin;
    }

    public String getFormula() {
        return formula;
    }

    public void setFormula(String formula) {
        this.formula = formula;
    }
}
