// LINT_TAG 41DB5C09AB7A53D4B9971BBFD24115D5FE18A6D5898CE0922D604138D773B5EE
package com.tiptech.tipqadatamodel.dto;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

public class LoggedInUserHistObjDTO {
    private String date;
    private Long peak;
    private Long avg;

    public LoggedInUserHistObjDTO() {
    }

    public LoggedInUserHistObjDTO(String date, Long peak, Long avg) {
        this.date = date;
        this.peak = peak;
        this.avg = avg;
    }

    public LoggedInUserHistObjDTO(Object[] obj) {
        if(obj[0] != null){
            this.peak = Long.parseLong(((Number) obj[0]).toString());
        }
        if(obj[1] != null){
            this.avg = Long.parseLong(((Number) obj[1]).toString());
        }
        if(obj[2] != null){
            DateFormat dateFormat = new SimpleDateFormat("MM-dd-yyyy");
            Date date = (Date) obj[2];
            this.date = dateFormat.format(date);
        }
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public Long getPeak() {
        return peak;
    }

    public void setPeak(Long peak) {
        this.peak = peak;
    }

    public Long getAvg() {
        return avg;
    }

    public void setAvg(Long avg) {
        this.avg = avg;
    }
}
