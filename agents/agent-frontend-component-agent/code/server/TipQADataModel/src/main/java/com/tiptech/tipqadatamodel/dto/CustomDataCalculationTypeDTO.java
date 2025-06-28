// LINT_TAG C13E5B4FD0D45FCF88BE8F65D395F914FB95AA31239915504633A51AFDDD2136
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
	private String measure;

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

    public String getMeasure() {
        return measure;
    }

    public void setMeasure(String measure) {
        this.measure = measure;
    }
}
