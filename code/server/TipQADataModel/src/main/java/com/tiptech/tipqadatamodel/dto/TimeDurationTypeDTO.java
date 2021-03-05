// LINT_TAG FA824B06152E1755CD6AD40C4653FCC5B51B44FB1F0247038DB3EB1E62E57C2C
package com.tiptech.tipqadatamodel.dto;

public class TimeDurationTypeDTO extends DataSegmentTypeCommonDTO{
    private String startTime;
	private String timeDurationLabel;
	private String endTime;
	private String elapsedTime;
	private String duration;
	private String minDuration;
	private String maxDuration;

    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public String getTimeDurationLabel() {
        return timeDurationLabel;
    }

    public void setTimeDurationLabel(String timeDurationLabel) {
        this.timeDurationLabel = timeDurationLabel;
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
    }

    public String getElapsedTime() {
        return elapsedTime;
    }

    public void setElapsedTime(String elapsedTime) {
        this.elapsedTime = elapsedTime;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public String getMinDuration() {
        return minDuration;
    }

    public void setMinDuration(String minDuration) {
        this.minDuration = minDuration;
    }

    public String getMaxDuration() {
        return maxDuration;
    }

    public void setMaxDuration(String maxDuration) {
        this.maxDuration = maxDuration;
    }
}
