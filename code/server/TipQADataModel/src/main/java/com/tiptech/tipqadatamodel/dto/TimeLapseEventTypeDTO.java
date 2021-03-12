// LINT_TAG 4F4D5E6A3D0EB5DCD252F81FCD098086D78E4DB21DB5FE20D41CE7174A61D1F9
package com.tiptech.tipqadatamodel.dto;

public class TimeLapseEventTypeDTO extends DataSegmentTypeCommonDTO {
    private String stepOrder;
	private String operationCodeEvaluated;
	private String operationCodeCollectionPk;
	private String maxDuration;
	private String minDuration;
	private String warnMinutes;
	private String warnPriorToFailure;
	private String segmentName;
	private String segmentType;
	private String timeLapseEventLabel;
	private String subStepOrder;
	private boolean showFrameBool;

    public String getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(String stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getOperationCodeEvaluated() {
        return operationCodeEvaluated;
    }

    public void setOperationCodeEvaluated(String operationCodeEvaluated) {
        this.operationCodeEvaluated = operationCodeEvaluated;
    }

    public String getOperationCodeCollectionPk() {
        return operationCodeCollectionPk;
    }

    public void setOperationCodeCollectionPk(String operationCodeCollectionPk) {
        this.operationCodeCollectionPk = operationCodeCollectionPk;
    }

    public String getMaxDuration() {
        return maxDuration;
    }

    public void setMaxDuration(String maxDuration) {
        this.maxDuration = maxDuration;
    }

    public String getMinDuration() {
        return minDuration;
    }

    public void setMinDuration(String minDuration) {
        this.minDuration = minDuration;
    }

    public String getWarnMinutes() {
        return warnMinutes;
    }

    public void setWarnMinutes(String warnMinutes) {
        this.warnMinutes = warnMinutes;
    }

    public String getWarnPriorToFailure() {
        return warnPriorToFailure;
    }

    public void setWarnPriorToFailure(String warnPriorToFailure) {
        this.warnPriorToFailure = warnPriorToFailure;
    }

    public String getSegmentName() {
        return segmentName;
    }

    public void setSegmentName(String segmentName) {
        this.segmentName = segmentName;
    }

    public String getSegmentType() {
        return segmentType;
    }

    public void setSegmentType(String segmentType) {
        this.segmentType = segmentType;
    }

    public String getTimeLapseEventLabel() {
        return timeLapseEventLabel;
    }

    public void setTimeLapseEventLabel(String timeLapseEventLabel) {
        this.timeLapseEventLabel = timeLapseEventLabel;
    }

    public String getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(String subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public boolean isShowFrameBool() {
        return showFrameBool;
    }

    public void setShowFrameBool(boolean showFrameBool) {
        this.showFrameBool = showFrameBool;
    }
}
