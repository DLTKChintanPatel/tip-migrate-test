// LINT_TAG 946643EDA4CE2C1F01072CF2993B3683EB6C5441702C2A4728630968E338DC4D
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
    private String collectOperationCode;
    private String collectStepOrder;
    private String collectSubStepOrder;
    private String collectSegmentName;
    private String completionDate;
    private String batchNumber;
    private String endTime;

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

    public String getCollectOperationCode() {
        return collectOperationCode;
    }

    public void setCollectOperationCode(String collectOperationCode) {
        this.collectOperationCode = collectOperationCode;
    }

    public String getCollectStepOrder() {
        return collectStepOrder;
    }

    public void setCollectStepOrder(String collectStepOrder) {
        this.collectStepOrder = collectStepOrder;
    }

    public String getCollectSubStepOrder() {
        return collectSubStepOrder;
    }

    public void setCollectSubStepOrder(String collectSubStepOrder) {
        this.collectSubStepOrder = collectSubStepOrder;
    }

    public String getCollectSegmentName() {
        return collectSegmentName;
    }

    public void setCollectSegmentName(String collectSegmentName) {
        this.collectSegmentName = collectSegmentName;
    }

    public String getCompletionDate() {
        return completionDate;
    }

    public void setCompletionDate(String completionDate) {
        this.completionDate = completionDate;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
    }
}
