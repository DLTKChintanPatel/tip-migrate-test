// LINT_TAG 68BDC34E78774C9B6021D4AFFCD61112FB82779326F5503FD8F85EBA8A9AE7B7
package com.tiptech.tipqadatamodel.dto;

public class SpcDataEntryTypeDTO extends DataSegmentTypeCommonDTO{
    private String segmentName;
	private String spcDataEntryLabel;
	private String minimum;
	private String target;
	private String maximum;
	private String sampleQty;
	private String critCodeSeq;
	private String sampleMethod;
	private String sampleSize;

    public String getSegmentName() {
        return segmentName;
    }

    public void setSegmentName(String segmentName) {
        this.segmentName = segmentName;
    }

    public String getSpcDataEntryLabel() {
        return spcDataEntryLabel;
    }

    public void setSpcDataEntryLabel(String spcDataEntryLabel) {
        this.spcDataEntryLabel = spcDataEntryLabel;
    }

    public String getMinimum() {
        return minimum;
    }

    public void setMinimum(String minimum) {
        this.minimum = minimum;
    }

    public String getTarget() {
        return target;
    }

    public void setTarget(String target) {
        this.target = target;
    }

    public String getMaximum() {
        return maximum;
    }

    public void setMaximum(String maximum) {
        this.maximum = maximum;
    }

    public String getSampleQty() {
        return sampleQty;
    }

    public void setSampleQty(String sampleQty) {
        this.sampleQty = sampleQty;
    }

    public String getCritCodeSeq() {
        return critCodeSeq;
    }

    public void setCritCodeSeq(String critCodeSeq) {
        this.critCodeSeq = critCodeSeq;
    }

    public String getSampleMethod() {
        return sampleMethod;
    }

    public void setSampleMethod(String sampleMethod) {
        this.sampleMethod = sampleMethod;
    }

    public String getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(String sampleSize) {
        this.sampleSize = sampleSize;
    }
}
