// LINT_TAG 755575BB2734A038A90A42AFCECAFA218FB09D340B4B8A62C1324C7D2F5231F2
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;
import java.util.Date;

public class GanttChartDataDTO {
    private BigDecimal id;
    private BigDecimal parentId;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date start;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date end;
    private String task;
    private String subTask;
    private BigDecimal percentage;
    private String label;
    private String color;

    public BigDecimal getId() {
        return id;
    }

    public void setId(BigDecimal id) {
        this.id = id;
    }

    public BigDecimal getParentId() {
        return parentId;
    }

    public void setParentId(BigDecimal parentId) {
        this.parentId = parentId;
    }

    public Date getStart() {
        return start;
    }

    public void setStart(Date start) {
        this.start = start;
    }

    public Date getEnd() {
        return end;
    }

    public void setEnd(Date end) {
        this.end = end;
    }

    public String getTask() {
        return task;
    }

    public void setTask(String task) {
        this.task = task;
    }

    public String getSubTask() {
        return subTask;
    }

    public void setSubTask(String subTask) {
        this.subTask = subTask;
    }

    public BigDecimal getPercentage() {
        return percentage;
    }

    public void setPercentage(BigDecimal percentage) {
        this.percentage = percentage;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public void handleNullValeusInTaskData() {
        Date minDate = null;
        if(this.getStart() != null) {
            if(minDate == null ) {
                minDate = this.getStart();
            } else if(minDate.compareTo(this.getStart()) > 0) {
                minDate = this.getStart();
            }
        }
        if(minDate == null) {
            minDate = new Date();
        }
        if(this.getStart() == null || this.getEnd() == null) {
            this.setStart(minDate);
            this.setEnd(minDate);
        }
        if(this.getPercentage() == null) {
            this.setPercentage(BigDecimal.ZERO);
        }
        if(StringHelper.isNullorEmpty(this.getTask())) {
            this.setTask("");
        }
        if (StringHelper.isNullorEmpty(this.getSubTask())) {
            this.setSubTask("");
        }
    }
}
